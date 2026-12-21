#!/usr/bin/env python3
"""QA for the three exported MP4s: specs, loudness, black frames, durations, scene stills, text policy checks."""
import json, os, re, subprocess, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJ = os.path.dirname(ROOT)
QA = os.path.join(ROOT, 'qa')
os.makedirs(QA, exist_ok=True)
ok = True
def check(cond, msg):
    global ok
    print(('PASS ' if cond else 'FAIL ') + msg)
    if not cond: ok = False

def sh(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def probe(path):
    r = sh(['ffprobe', '-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', path])
    return json.loads(r.stdout)

def loudness(path):
    r = sh(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'])
    tail = r.stderr[r.stderr.rindex('Summary:'):]
    I = float(re.search(r'I:\s+(-?[\d.]+)\s+LUFS', tail).group(1))
    TP = float(re.search(r'Peak:\s+(-?[\d.]+)\s+dBF', tail).group(1))
    return I, TP

def faststart(path):
    with open(path, 'rb') as f:
        data = f.read(1024 * 1024)
    return data.find(b'moov') != -1 and data.find(b'mdat') != -1 and data.find(b'moov') < data.find(b'mdat')

timing = json.load(open(os.path.join(ROOT, 'timing.json')))

print('--- file specs ---')
for name, exp in [('output_promo.mp4', timing['promo']['total']), ('output_walkthrough.mp4', timing['walkthrough']['total']), ('output.mp4', timing['output']['total'])]:
    p = os.path.join(PROJ, name)
    check(os.path.exists(p), name + ' exists')
    if not os.path.exists(p): continue
    j = probe(p)
    v = next(s for s in j['streams'] if s['codec_type'] == 'video')
    a = next(s for s in j['streams'] if s['codec_type'] == 'audio')
    dur = float(j['format']['duration'])
    check(v['codec_name'] == 'h264' and v['pix_fmt'] == 'yuv420p' and v['width'] == 1920 and v['height'] == 1080, f'{name} video h264 yuv420p 1920x1080 (got {v["codec_name"]} {v["pix_fmt"]} {v["width"]}x{v["height"]} {v.get("color_range")})')
    check(v['r_frame_rate'] == '30/1' and v.get('avg_frame_rate') == '30/1', f'{name} 30 fps (got {v["r_frame_rate"]}/{v.get("avg_frame_rate")})')
    check(a['codec_name'] == 'aac' and int(a['sample_rate']) == 48000 and a['channels'] == 2, f'{name} audio aac 48k stereo (got {a["codec_name"]} {a["sample_rate"]} {a["channels"]})')
    check(abs(float(a.get('bit_rate', 0)) - 192000) < 20000, f'{name} audio bitrate ~192k (got {int(a.get("bit_rate", 0))})')
    check(abs(dur - exp) <= 0.15, f'{name} duration {dur:.3f}s vs expected {exp:.2f}s')
    check(faststart(p), f'{name} faststart (moov before mdat)')
    I, TP = loudness(p)
    check(abs(I + 16.0) <= 0.5, f'{name} integrated loudness {I:.1f} LUFS (target -16 ±0.5)')
    check(TP <= -1.5, f'{name} true peak {TP:.1f} dBFS (<= -1.5)')
    # black frames
    r = sh(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-map', '0:v:0', '-vf', 'blackdetect=d=0.2:pix_th=0.08', '-an', '-f', 'null', '-'])
    blacks = [l for l in r.stderr.splitlines() if l.startswith('[blackdetect')]
    check(len(blacks) == 0, f'{name} no black segments (found {len(blacks)})' + (': ' + blacks[0][:120] if blacks else ''))
    if name != 'output.mp4':
        key = 'promo' if 'promo' in name else 'walkthrough'
        vid_d = float(v.get('duration', 0)); aud_d = float(a.get('duration', 0))
        raw = timing[key]['audio']['duration']
        delta = vid_d - raw
        check(abs(delta - 3.5) <= 0.5, f'{name} video {vid_d:.2f}s - recorded voice {raw:.2f}s = {delta:.2f}s, target 3.5s (±0.5)')
        check(abs(vid_d - aud_d) <= 0.1, f'{name} muxed audio track length {aud_d:.2f}s matches video {vid_d:.2f}s')

print('--- scene stills ---')
def grab(mp4, t, out):
    r = sh(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.3f}', '-i', os.path.join(PROJ, mp4), '-frames:v', '1', '-q:v', '2', out])
    return os.path.exists(out) and os.path.getsize(out) > 5000

def mid(sc): return (sc['start'] + sc['end']) / 2
for which, mp4, prefix in [('promo', 'output_promo.mp4', 'P'), ('walkthrough', 'output_walkthrough.mp4', 'W')]:
    spec = json.load(open(os.path.join(ROOT, 'render', f'spec-{which}.json')))
    stills = []
    for sc in timing[which]['scenes']:
        out = os.path.join(QA, sc['id'] + '.jpg')
        okk = grab(mp4, mid(sc), out)
        check(okk, f'still {sc["id"]} at {mid(sc):.2f}s')
        stills.append(out)
    # contact sheets, 6 per sheet
    for si in range(0, len(stills), 6):
        chunk = stills[si:si + 6]
        sheet = Image.new('RGB', (3 * 640, 2 * 360), 'white')
        for i, f in enumerate(chunk):
            sheet.paste(Image.open(f).convert('RGB').resize((640, 360)), ((i % 3) * 640, (i // 3) * 360))
        sheet.save(os.path.join(QA, f'sheet_{prefix}_{si // 6 + 1}.jpg'), quality=88)
tc_out = os.path.join(QA, 'TITLE.jpg')
check(grab('output.mp4', timing['promo']['total'] + timing['titleCard']['duration'] / 2, tc_out), 'still TITLE card from output.mp4')

print('--- brand / role / privacy checks ---')
roles_needed = {'Administrator', 'Instructor', 'Student'}
for which in ('promo', 'walkthrough'):
    spec = json.load(open(os.path.join(ROOT, 'render', f'spec-{which}.json')))
    raw = json.dumps(spec)
    found = set()
    for r in roles_needed:
        # role appears as a scene role (product/duo/montage/chapter/handoff/intro/outro), not only in outro text
        hit = False
        for sc in spec['scenes']:
            s = json.dumps(sc)
            if sc['type'] == 'outro':
                if r in s: hit = True
            elif sc['type'] == 'montage':
                if any(c.get('role') == r for c in sc['cards']): hit = True
            elif sc['type'] in ('product', 'duo', 'chapter', 'handoff'):
                if sc.get('role') == r or any(p.get('role') == r for p in sc.get('panes', [])) or sc.get('from', {}).get('role') == r or sc.get('to', {}).get('role') == r or r in (sc.get('chapter', '') + sc.get('initials', '')): hit = True
            elif sc['type'] == 'intro':
                hit = True
        check(hit, f'{which}: role shown {r}')
    for bad in ['demo1234', '@provenance.demo', 'provenance.demo', 'apps.apple', 'play.google', 'App Store', 'Google Play', 'http', 'www.', 'forty-two', ' 42 ', '42/100', 'rating', 'stars']:
        check(bad.lower() not in raw.lower(), f'{which}: no forbidden string "{bad}" in spec')
    caps = set()
    for sc in spec['scenes']:
        for b in sc.get('beats', []):
            if 'img' in b: caps.add(b['img'])
        for p in sc.get('panes', []):
            if 'img' in p: caps.add(p['img'])
        for c in sc.get('cards', []):
            if 'img' in c: caps.add(c['img'])
        for k in ('img', 'capture'):
            if k in sc: caps.add(sc[k])
        for n in ('from', 'to'):
            if n in sc and 'cap' in sc[n]: caps.add(sc[n]['cap'])
    print(f'{which}: scenes {len(spec["scenes"])}, sfx {len(spec["sfx"])}, captures used {len(caps)}')

print('\nOVERALL: ' + ('PASS' if ok else 'FAIL'))
sys.exit(0 if ok else 1)
