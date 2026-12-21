#!/usr/bin/env python3
"""Synthesize the music bed and SFX, mix with the recorded voice, master to -16 LUFS.
Outputs (video-production/audio/):
  voice48_promo.wav, voice48_walkthrough.wav   (decoded 48 kHz stereo voice, placed at t=leadIn)
  master_promo.wav, master_walkthrough.wav, master_title.wav, master_output.wav  (48 kHz stereo 24-bit)
"""
import json, os, re, subprocess, sys, math
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000

def run(cmd):
    r = subprocess.run(cmd, capture_output=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr.decode('utf8', 'replace')[-2000:]); raise SystemExit(1)
    return r

def read_wav_f32(path):
    r = run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'])
    return np.frombuffer(r.stdout, dtype=np.float32).reshape(-1, 2).astype(np.float64)

def write_wav24(path, x):
    x = np.clip(x, -1.0, 1.0)
    i = np.round(x * 8388607.0).astype(np.int32)
    b = np.empty((len(i), 2, 3), dtype=np.uint8)
    for c in range(2):
        v = i[:, c]
        b[:, c, 0] = v & 0xff
        b[:, c, 1] = (v >> 8) & 0xff
        b[:, c, 2] = (v >> 16) & 0xff
    data = b.tobytes()
    import wave
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR)
        w.writeframes(data)

def rms_db(x):
    return 20 * math.log10(max(1e-9, float(np.sqrt(np.mean(x ** 2)))))

# ---------------- music synthesis ----------------
def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12.0)

CHORDS = {
    'Dmaj9': [50, 57, 61, 64, 66],   # D A C# E F#
    'Bm7':   [47, 54, 57, 62, 66],   # B F# A D F#
    'Gmaj7': [43, 50, 54, 59, 62],   # G D F# B D
    'Aadd9': [45, 52, 57, 59, 64],   # A E A B E
    'D':     [50, 57, 62, 66],
    'A/C#':  [49, 52, 57, 61, 64],
}

def synth_music(duration, bpm, prog, pluck_gain=1.0, seed=7, drums='soft'):
    rng = np.random.default_rng(seed)
    n = int(round(duration * SR))
    out = np.zeros((n, 2), dtype=np.float64)
    beat = 60.0 / bpm
    bar = 4 * beat
    nbars = int(math.ceil(duration / bar)) + 1
    t_all = np.arange(n) / SR

    def add(sig, start, gain=1.0, pan=0.0):
        s = int(round(start * SR))
        if s >= n or s + len(sig) <= 0: return
        a = max(0, s); b = min(n, s + len(sig))
        seg = sig[a - s:b - s]
        if seg.ndim == 1:
            out[a:b, 0] += seg * gain * (1 - max(0, pan)); out[a:b, 1] += seg * gain * (1 + min(0, pan))
        else:
            out[a:b] += seg * gain

    for bi in range(nbars):
        t0 = bi * bar
        name = prog[bi % len(prog)]
        notes = CHORDS[name]
        # pad: soft additive with slow attack, overlapping release
        plen = bar + 0.9
        pn = int(plen * SR); tt = np.arange(pn) / SR
        env = np.minimum(1, tt / 0.7) * np.minimum(1, np.maximum(0, (plen - tt) / 0.9))
        env = env ** 1.4
        padL = np.zeros(pn); padR = np.zeros(pn)
        for ni, note in enumerate(notes[1:]):
            f = midi(note)
            for det, side in [(-0.0022, 0), (0.0022, 1)]:
                ph = rng.uniform(0, 2 * math.pi)
                s = np.zeros(pn)
                for h, amp in [(1, 1.0), (2, 0.32), (3, 0.14), (4, 0.06)]:
                    s += amp * np.sin(2 * math.pi * f * (1 + det) * h * tt + ph * h)
                lfo = 1 + 0.12 * np.sin(2 * math.pi * (0.11 + 0.03 * ni) * tt + ni)
                s *= env * lfo * (0.085 if ni == 0 else 0.06)
                if side == 0: padL += s
                else: padR += s
        add(np.stack([padL, padR], axis=1), t0, 1.0)
        # bass: root, soft attack, two hits per bar (beats 1 and 3)
        root = midi(notes[0] - 12)
        for bb in (0.0, 2.0):
            bl = min(beat * 1.8, 1.6); bn = int(bl * SR); bt = np.arange(bn) / SR
            benv = np.minimum(1, bt / 0.02) * np.exp(-bt / 0.55) * np.minimum(1, np.maximum(0, (bl - bt) / 0.15))
            bs = (np.sin(2 * math.pi * root * bt) + 0.22 * np.sin(2 * math.pi * 2 * root * bt)) * benv * 0.16
            add(bs, t0 + bb * beat, 1.0)
        # pluck arpeggio: 16th-note pattern with rests and octave lift
        pattern = [1, 0, 2, 1, 3, 0, 2, 0, 1, 2, 0, 3, 2, 0, 1, 0]
        arp_notes = notes[1:] + [notes[2] + 12, notes[3] + 12]
        sixteenth = beat / 4
        for si, pi in enumerate(pattern):
            if pi == 0 or rng.random() < 0.12: continue
            note = arp_notes[(pi + bi) % len(arp_notes)]
            f = midi(note)
            pl = 0.7; pn2 = int(pl * SR); pt = np.arange(pn2) / SR
            penv = np.minimum(1, pt / 0.004) * np.exp(-pt / 0.16)
            ps = (np.sin(2 * math.pi * f * pt) + 0.35 * np.sin(2 * math.pi * 2 * f * pt) + 0.12 * np.sin(2 * math.pi * 3 * f * pt)) * penv
            pan = (-0.25, 0.25, -0.1, 0.15)[si % 4]
            accent = 1.0 if si % 4 == 0 else 0.72
            add(ps, t0 + si * sixteenth + rng.uniform(-0.004, 0.004), 0.052 * pluck_gain * accent, pan)
        # drums: kick + clap + hats, brand-forward for the promo, soft pulse for the walkthrough
        if drums:
            for b in range(4):
                if drums == 'full' or b in (0, 2):
                    kd = 0.34; kn = int(kd * SR); kt = np.arange(kn) / SR
                    kf = 46 + 120 * np.exp(-kt / 0.028)
                    kph = 2 * math.pi * np.cumsum(kf) / SR
                    kenv = np.exp(-kt / 0.13) * np.minimum(1, kt / 0.002)
                    ks = np.sin(kph) * kenv * (0.30 if drums == 'full' else 0.15)
                    add(ks, t0 + b * beat, 1.0)
                if drums == 'full' and b in (1, 3):
                    cl = 0.18; cn = int(cl * SR); ct = np.arange(cn) / SR
                    nz = rng.normal(0, 1, cn)
                    sn = (np.sin(2 * math.pi * 205 * ct) * 0.35 + nz * 0.65) * np.exp(-ct / 0.042) * np.minimum(1, ct / 0.002)
                    add(sn, t0 + b * beat, 0.085)
            hh = 0.05; hn = int(hh * SR); ht = np.arange(hn) / SR
            for e in range(8 if drums == 'full' else 4):
                hz = rng.normal(0, 1, hn)
                hs = np.diff(hz, prepend=0.0) * np.exp(-ht / 0.011)
                acc = 1.0 if e % 2 == 1 else 0.55
                add(hs, t0 + e * (beat / 2 if drums == 'full' else beat), (0.048 if drums == 'full' else 0.020) * acc, 0.18 if e % 2 else -0.18)
        # end drums
    # gentle fades
    fade_in = int(0.9 * SR); fade_out = int(1.6 * SR)
    out[:fade_in] *= (np.linspace(0, 1, fade_in) ** 1.5)[:, None]
    out[-fade_out:] *= (np.linspace(1, 0, fade_out) ** 1.5)[:, None]
    # soft high rolloff (one-pole lowpass) to keep the bed warm
    a = 0.18
    for c in range(2):
        y = out[:, c]; acc = np.empty_like(y); s = 0.0
        # vectorized one-pole via lfilter if scipy present
        try:
            from scipy.signal import lfilter
            acc = lfilter([a], [1, -(1 - a)], y)
        except Exception:
            acc = y
        out[:, c] = acc
    return out

# ---------------- SFX synthesis ----------------
def make_sfx(kind, gain=1.0, sr=SR):
    rng = np.random.default_rng({'swell': 11, 'chime': 12, 'ping': 13, 'tick': 14, 'tap': 15, 'whoosh': 16, 'rise': 17, 'impact': 18, 'riser': 19, 'pop': 20}.get(kind, 1))
    if kind == 'chime':
        d = 1.5; t = np.arange(int(d * sr)) / sr
        s = np.zeros_like(t)
        for f, a, tau in [(midi(86), 0.6, 0.5), (midi(93), 0.42, 0.42), (midi(98), 0.22, 0.3)]:
            s += a * np.sin(2 * math.pi * f * t) * np.exp(-t / tau)
        s *= np.minimum(1, t / 0.004); s *= gain * 0.5
    elif kind == 'ping':
        d = 0.9; t = np.arange(int(d * sr)) / sr
        s = (np.sin(2 * math.pi * midi(93) * t) + 0.4 * np.sin(2 * math.pi * midi(100) * t)) * np.exp(-t / 0.22)
        s *= np.minimum(1, t / 0.003); s *= gain * 0.45
    elif kind == 'tick':
        d = 0.09; t = np.arange(int(d * sr)) / sr
        s = np.sin(2 * math.pi * 1850 * t) * np.exp(-t / 0.012) + 0.4 * np.sin(2 * math.pi * 2900 * t) * np.exp(-t / 0.008)
        s *= gain * 0.5
    elif kind == 'tap':
        d = 0.14; t = np.arange(int(d * sr)) / sr
        s = (np.sin(2 * math.pi * 420 * t) * 0.8 + np.sin(2 * math.pi * 840 * t) * 0.35) * np.exp(-t / 0.028) + rng.normal(0, 0.12, len(t)) * np.exp(-t / 0.008)
        s *= gain * 0.6
    elif kind == 'whoosh':
        d = 0.55; n = int(d * sr); t = np.arange(n) / sr
        noise = rng.normal(0, 1, n)
        # sweep bandpass via simple state-variable filter
        fc = 600 + 3200 * np.sin(math.pi * np.clip(t / d, 0, 1)) ** 1.2
        y = np.zeros(n); low = 0.0; band = 0.0
        q = 0.45
        for i in range(n):
            f = 2 * math.sin(math.pi * fc[i] / sr)
            low += f * band
            high = noise[i] - low - q * band
            band += f * high
            y[i] = band
        env = np.sin(math.pi * np.clip(t / d, 0, 1)) ** 1.6
        s = y * env; s = s / (np.max(np.abs(s)) + 1e-9) * gain * 0.36
    elif kind == 'rise':
        d = 0.65; n = int(d * sr); t = np.arange(n) / sr
        f0, f1 = 392.0, 784.0
        f = f0 * (f1 / f0) ** (t / d)
        ph = 2 * math.pi * np.cumsum(f) / sr
        env = np.minimum(1, t / 0.05) * np.exp(-t / 0.35)
        s = (np.sin(ph) + 0.3 * np.sin(2 * ph)) * env * gain * 0.32
    elif kind == 'impact':
        d = 1.7; t = np.arange(int(d * sr)) / sr
        f = 44 + 78 * np.exp(-t / 0.055)
        ph = 2 * math.pi * np.cumsum(f) / sr
        sub = np.sin(ph) * np.exp(-t / 0.40)
        noise = rng.normal(0, 1, len(t))
        try:
            from scipy.signal import butter, lfilter
            bq, aq = butter(2, 340 / (sr / 2), btype='low')
            nz = lfilter(bq, aq, noise)
        except Exception:
            nz = noise * 0.25
        nz = nz * np.exp(-t / 0.09)
        s = (sub * 0.85 + nz * 0.55) * np.minimum(1, t / 0.003)
        s = s * gain * 0.62
    elif kind == 'riser':
        d = 1.15; n = int(d * sr); t = np.arange(n) / sr
        noise = rng.normal(0, 1, n)
        fc = 320 + 5400 * (t / d) ** 2
        y = np.zeros(n); low = 0.0; band = 0.0; q = 0.5
        for i in range(n):
            ff = 2 * math.sin(math.pi * fc[i] / sr)
            low += ff * band
            high = noise[i] - low - q * band
            band += ff * high
            y[i] = band
        env = (t / d) ** 2.2 * np.minimum(1, np.maximum(0, (d - t) / 0.07))
        s = y * env; s = s / (np.max(np.abs(s)) + 1e-9) * gain * 0.34
    elif kind == 'pop':
        d = 0.2; t = np.arange(int(d * sr)) / sr
        f = 320 + 280 * np.exp(-t / 0.03)
        ph = 2 * math.pi * np.cumsum(f) / sr
        s = np.sin(ph) * np.exp(-t / 0.05) * np.minimum(1, t / 0.002) * gain * 0.42
    elif kind == 'swell':
        d = 1.6; n = int(d * sr); t = np.arange(n) / sr
        noise = rng.normal(0, 1, n)
        try:
            from scipy.signal import butter, lfilter
            b, a = butter(2, 520 / (sr / 2), btype='low')
            y = lfilter(b, a, noise)
        except Exception:
            y = noise
        y2 = np.zeros(n); acc = 0.0
        for i in range(n):
            acc = acc * 0.994 + y[i] * 0.006
            y2[i] = acc
        env = np.sin(math.pi * np.clip(t / d, 0, 1)) ** 2.2
        s = y2 * env; s = s / (np.max(np.abs(s)) + 1e-9) * gain * 0.42
    else:
        s = np.zeros(10)
    s = np.asarray(s, dtype=np.float64)
    # short fade out guard
    k = min(len(s), int(0.02 * sr)); s[-k:] *= np.linspace(1, 0, k)
    return s

def add_stereo(buf, sig, t, gain=1.0, pan=0.0):
    s = int(round(t * SR))
    if s >= len(buf): return
    a = max(0, s); b = min(len(buf), s + len(sig))
    seg = sig[a - s:b - s]
    l = gain * min(1.0, 1 - pan); r = gain * min(1.0, 1 + pan)
    buf[a:b, 0] += seg * l; buf[a:b, 1] += seg * r

# ---------------- mix ----------------
def voice_env(v, win_ms=30, attack_ms=110, release_ms=380):
    mono = np.sqrt(np.mean(v ** 2, axis=1))
    w = max(1, int(SR * win_ms / 1000)); nwin = len(mono) // w
    r = np.sqrt(np.mean(mono[:nwin * w].reshape(nwin, w) ** 2, axis=1))
    ref = np.percentile(r[r > 1e-5], 70) if np.any(r > 1e-5) else 1e-3
    e = np.clip(r / (ref * 0.8), 0, 1)
    # asymmetric smoothing on window grid
    out = np.zeros(nwin); prev = 0.0
    ca = math.exp(-win_ms / attack_ms); cr = math.exp(-win_ms / release_ms)
    for i in range(nwin):
        tgt = e[i]; c = ca if tgt > prev else cr
        prev = c * prev + (1 - c) * tgt
        out[i] = prev
    env = np.interp(np.arange(len(mono)), np.arange(nwin) * w + w / 2, out)
    return env

import re
def measure(path):
    r = run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'])
    txt = r.stderr.decode('utf8', 'replace')
    tail = txt[txt.rindex('Summary:'):]
    I = float(re.search(r'I:\s+(-?[\d.]+)\s+LUFS', tail).group(1))
    TP = float(re.search(r'Peak:\s+(-?[\d.]+)\s+dBFS', tail).group(1))
    return I, TP

def master(src, dst, I=-16.0, TP=-2.0, LRA=11.0):
    # static gain + true-peak limiter, corrected until integrated loudness and peak are on target
    lim = 10 ** (TP / 20.0)
    cur = src
    for k in range(4):
        I0, TP0 = measure(cur)
        g = I - I0
        if abs(g) <= 0.1 and TP0 <= TP + 0.05:
            break
        nxt = dst if k == 3 else dst + '.tmp%d.wav' % k
        run(['ffmpeg', '-y', '-v', 'error', '-i', cur, '-af',
             f'volume={g:.3f}dB,alimiter=limit={lim:.5f}:attack=5:release=80:level=false',
             '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s24le', nxt])
        cur = nxt
    if os.path.abspath(cur) != os.path.abspath(dst):
        run(['ffmpeg', '-y', '-v', 'error', '-i', cur, '-c:a', 'pcm_s24le', dst])
    for k in range(4):
        t = dst + '.tmp%d.wav' % k
        if os.path.exists(t): os.remove(t)
    I1, TP1 = measure(dst)
    print(f'  master {os.path.basename(dst)}: {I0:.1f} dB pre -> I {I1:.1f} LUFS, TP {TP1:.1f} dBFS')
    return I1, TP1

def build(which):
    spec = json.load(open(os.path.join(ROOT, 'render', f'spec-{which}.json')))
    timing = json.load(open(os.path.join(ROOT, 'timing.json')))
    dur = spec['duration']; lead = timing[which]['leadIn'] if which in timing else 0.0
    n = int(round(dur * SR))
    # voice
    voice = np.zeros((n, 2))
    vpath = os.path.join(ROOT, 'audio', 'voice48_' + which + '.wav')
    v = read_wav_f32(vpath)
    off = int(round(lead * SR)); m = min(len(v), n - off)
    voice[off:off + m] = v[:m]
    # music
    bpm = 100 if which == 'promo' else 84
    prog = ['Dmaj9', 'Bm7', 'Gmaj7', 'Aadd9'] if which == 'promo' else ['Dmaj9', 'A/C#', 'Bm7', 'Gmaj7']
    music = synth_music(dur, bpm, prog, pluck_gain=1.0 if which == 'promo' else 0.85, seed=7 if which == 'promo' else 13, drums='full' if which == 'promo' else 'soft')
    # sfx
    sfx_buf = np.zeros((n, 2))
    for ev in spec['sfx']:
        if ev['t'] > dur: continue
        add_stereo(sfx_buf, make_sfx(ev['type']), ev['t'], ev.get('gain', 1.0) * 0.55, 0.0)
    # calibrate music to voice
    venv = voice_env(voice)
    active = venv > 0.35
    vRMS = float(np.sqrt(np.mean(voice[active] ** 2))) if np.any(active) else 0.05
    mRMS = float(np.sqrt(np.mean(music[len(music) // 4: len(music) * 3 // 4] ** 2)))
    m_gain = (vRMS * 0.72) / max(mRMS, 1e-9)      # bed = voice - 2.9 dB before ducking
    duck = 1.0 - 0.86 * venv                      # about -17 dB while speaking
    mix = voice + music * m_gain * duck[:, None] + sfx_buf
    mix = np.tanh(mix * 1.02) / 1.02             # gentle safety (adds no audible colour below 0.9)
    pre = os.path.join(ROOT, 'audio', f'premix_{which}.wav'); write_wav24(pre, mix)
    out = os.path.join(ROOT, 'audio', f'master_{which}.wav'); master(pre, out, I=-16.0, TP=-2.0)
    print(f'{which}: dur {dur}s, voice in {rms_db(voice[active]) if np.any(active) else 0:.1f} dB, music gain {20*math.log10(m_gain):.1f} dB, duck ~{20*math.log10(0.14):.1f} dB -> {os.path.relpath(out, ROOT)}')

if __name__ == '__main__':
    os.makedirs(os.path.join(ROOT, 'audio'), exist_ok=True)
    # 1) decode voice at 48k stereo with lead-in placement
    for which, src in [('promo', 'audio/promo.mp3'), ('walkthrough', 'audio/walkthrough.mp3')]:
        out = os.path.join(ROOT, 'audio', f'voice48_{which}.wav')
        if not os.path.exists(out) or '--revoice' in sys.argv:
            run(['ffmpeg', '-y', '-v', 'error', '-i', os.path.join(ROOT, src), '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s24le', out])
    # 2) title card bed (no voice): short pad + chime, quiet bridge
    if not os.path.exists(os.path.join(ROOT, 'audio', 'master_title.wav')) or '--rebuild' in sys.argv:
        dur = 2.0; n = int(dur * SR)
        m = synth_music(dur, 100, ['Dmaj9'], pluck_gain=0.0, seed=21)
        m *= 0.55
        ch = np.zeros((n, 2)); add_stereo(ch, make_sfx('chime'), 0.36, 0.42, 0.0)
        mix = m + ch
        fi = int(0.12 * SR); fo = int(0.55 * SR)
        mix[:fi] *= np.linspace(0, 1, fi)[:, None]; mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
        pre = os.path.join(ROOT, 'audio', 'premix_title.wav'); write_wav24(pre, mix)
        master(pre, os.path.join(ROOT, 'audio', 'master_title.wav'), I=-24.0, TP=-4.0)
        print('title bed written')
    for which in ('promo', 'walkthrough'):
        build(which)
    # 3) combined audio for output.mp4: promo + title bed + walkthrough
    tp = os.path.join(ROOT, 'audio', 'master_promo.wav')
    tt = os.path.join(ROOT, 'audio', 'master_title.wav')
    tw = os.path.join(ROOT, 'audio', 'master_walkthrough.wav')
    a = read_wav_f32(tp); b = read_wav_f32(tt); c = read_wav_f32(tw)
    comb = np.concatenate([a, b, c], axis=0)
    write_wav24(os.path.join(ROOT, 'audio', 'master_output.wav'), comb)
    print('output master:', len(comb) / SR, 's')
