#!/usr/bin/env python3
"""Align the recorded voice-over to the script and build timing.json.
Method: faster-whisper word timestamps (local, small.en) + DP alignment to script tokens.
Silence detection (gaps >= 1.0 s) found too few scene gaps, so word timestamps are used."""
import json, os, re, difflib, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UNITS = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve",
         "thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"]
TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"]

def num_words(n):
    n = int(n)
    if n < 20: return UNITS[n]
    if n < 100:
        t, r = divmod(n, 10)
        return TENS[t] + ("" if r == 0 else " " + UNITS[r])
    if n < 1000:
        h, r = divmod(n, 100)
        return UNITS[h] + " hundred" + ("" if r == 0 else " " + num_words(r))
    return " ".join(UNITS[int(c)] for c in str(n))

def norm_tokens(text):
    text = text.lower().replace("’", "'").replace("—", " ").replace("–", " ")
    text = re.sub(r"(\d+)", lambda m: num_words(m.group(1)), text)
    text = re.sub(r"[^a-z']+", " ", text)
    toks = []
    for t in text.split():
        t = t.strip("'")
        if t: toks.append(t)
    return toks

def parse_script():
    lines = open(os.path.join(ROOT, "..", "script.txt"), encoding="utf-8").read().splitlines()
    videos, cur = {}, None
    for ln in lines:
        s = ln.strip()
        if s.startswith("VIDEO 1"): cur = "promo"; videos[cur] = []; continue
        if s.startswith("VIDEO 2"): cur = "walkthrough"; videos[cur] = []; continue
        if cur and s: videos[cur].append(s)
    return videos

TITLES = {
 "promo": ["Hook", "Problem", "Brand reveal", "Role montage", "Hero · Courses & sections", "Hero · Advisory writing",
           "Hero · Coding lab", "Hero · Replay", "Hero · Integrity review", "Hero · Insight", "End card"],
 "walkthrough": ["Intro", "Workflow map", "Admin chapter card", "Admin overview", "Admin users", "Admin settings + audit",
                 "Handoff · Admin → Instructor", "Instructor chapter card", "Instructor course page", "Assignment builder",
                 "Integrity review", "Decision", "Coding sessions", "Reports", "Handoff · Instructor → Student",
                 "Student chapter card", "My assignments", "Essay workspace", "Submit + context", "Coding lab",
                 "Replay", "My activity", "Outro + end card"],
}
PREFIX = {"promo": "P", "walkthrough": "W"}

def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration,bit_rate:stream=codec_name,sample_rate,channels",
                          "-of", "json", path], check=True, capture_output=True, text=True).stdout
    return json.loads(out)

def align(script_toks, words):
    hyp = []
    for w in words:
        for t in norm_tokens(w["word"]):
            hyp.append((t, w["start"], w["end"]))
    n, m = len(script_toks), len(hyp)
    # DP: maximize similarity; gap penalty small.
    dp = [[0.0] * (m + 1) for _ in range(n + 1)]
    bt = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        dp[i][0] = dp[i - 1][0] - 0.6; bt[i][0] = 1  # skip script token
    for j in range(1, m + 1):
        dp[0][j] = dp[0][j - 1] - 0.6; bt[0][j] = 2  # skip hyp token
    for i in range(1, n + 1):
        si = script_toks[i - 1]
        for j in range(1, m + 1):
            hj = hyp[j - 1][0]
            sim = difflib.SequenceMatcher(None, si, hj).ratio()
            sc = sim if sim >= 0.72 or si == hj else -9
            best = dp[i - 1][j - 1] + sc; move = 0
            if dp[i - 1][j] - 0.6 > best: best = dp[i - 1][j] - 0.6; move = 1
            if dp[i][j - 1] - 0.6 > best + 1e-9: best = dp[i][j - 1] - 0.6; move = 2
            dp[i][j] = best; bt[i][j] = move
    matched = {}
    i, j = n, m
    while i > 0 or j > 0:
        mv = bt[i][j]
        if i > 0 and j > 0 and mv == 0:
            si, hj = script_toks[i - 1], hyp[j - 1][0]
            sim = difflib.SequenceMatcher(None, si, hj).ratio()
            if sim >= 0.72 or si == hj:
                matched[i - 1] = (j - 1, sim)
            i -= 1; j -= 1
        elif i > 0 and (j == 0 or mv == 1):
            i -= 1
        else:
            j -= 1
    return matched, hyp

def build(name, scenes_text, lead, endcard):
    stt = json.load(open(os.path.join(ROOT, "logs", f"stt_{name}.json")))
    words = stt["words"]
    info = probe(os.path.join(ROOT, "audio", name + ".mp3"))
    dur = float(info["format"]["duration"])
    script_toks, scene_token_ranges = [], []
    for text in scenes_text:
        toks = norm_tokens(text)
        start = len(script_toks)
        script_toks.extend(toks)
        scene_token_ranges.append((start, len(script_toks)))
    matched, hyp = align(script_toks, words)
    scenes = []
    for idx, text in enumerate(scenes_text):
        a, b = scene_token_ranges[idx]
        hits = [matched[i] for i in range(a, b) if i in matched]
        hits.sort(key=lambda x: x[0])
        vid = f"{PREFIX[name]}{idx+1:02d}"
        if hits:
            vs = hyp[hits[0][0]][1]
            ve = hyp[hits[-1][0]][2]
        else:
            vs = ve = None
        scenes.append({"id": vid, "title": TITLES[name][idx], "text": text,
                       "words": b - a, "matchedWords": len(hits),
                       "voiceStart": None if vs is None else round(vs, 3),
                       "voiceEnd": None if ve is None else round(ve, 3)})
    # fill any missing voice times by proportional interpolation
    known = [(i, s["voiceStart"], s["voiceEnd"]) for i, s in enumerate(scenes) if s["voiceStart"] is not None]
    for i, s in enumerate(scenes):
        if s["voiceStart"] is None:
            prev = max([k for k in known if k[0] < i], default=None, key=lambda k: k[0])
            nxt = min([k for k in known if k[0] > i], default=None, key=lambda k: k[0])
            s["voiceStart"] = round(prev[2] if prev else 0.0, 3)
            s["voiceEnd"] = round(nxt[1] if nxt else dur, 3)
            s["interpolated"] = True
    # boundaries: midpoint of the pause between scenes
    bounds = [0.0]
    for i in range(len(scenes) - 1):
        gap_mid = (scenes[i]["voiceEnd"] + scenes[i + 1]["voiceStart"]) / 2.0
        bounds.append(gap_mid)
    bounds.append(dur)
    total = round(lead + dur + endcard, 3)
    out_scenes = []
    for i, s in enumerate(scenes):
        start = 0.0 if i == 0 else round(lead + bounds[i], 3)
        end = total if i == len(scenes) - 1 else round(lead + bounds[i + 1], 3)
        out_scenes.append({
            "id": s["id"], "index": i + 1, "title": s["title"],
            "start": round(start, 3), "end": round(end, 3), "duration": round(end - start, 3),
            "voiceStart": round(lead + s["voiceStart"], 3), "voiceEnd": round(lead + s["voiceEnd"], 3),
            "words": s["words"], "matchedWords": s["matchedWords"],
            "text": s["text"],
            **({"interpolated": True} if s.get("interpolated") else {}),
        })
    print(f"\n== {name}: audio {dur:.3f}s  total {total:.3f}s  scenes {len(out_scenes)}  matched {sum(s['matchedWords'] for s in out_scenes)}/{len(script_toks)} tokens")
    for s in out_scenes:
        print(f"  {s['id']} {s['start']:7.2f}-{s['end']:7.2f} ({s['duration']:5.2f}s) voice {s['voiceStart']-lead:6.2f}-{s['voiceEnd']-lead:6.2f} words {s['matchedWords']}/{s['words']} {s['title']}")
    return {
        "method": "faster-whisper small.en word timestamps (local) + DP alignment to script tokens; silencedetect (-35 dB, 1.0 s) found too few gaps for scene splits",
        "audio": {"file": f"audio/{name}.mp3", "duration": round(dur, 3),
                  "codec": info["streams"][0]["codec_name"], "sampleRate": int(info["streams"][0]["sample_rate"]),
                  "channels": info["streams"][0]["channels"]},
        "leadIn": lead, "endCard": endcard, "total": total,
        "overhead": round(total - dur, 3),
        "scenes": out_scenes,
    }

def main():
    videos = parse_script()
    assert len(videos["promo"]) == 11, len(videos["promo"])
    assert len(videos["walkthrough"]) == 23, len(videos["walkthrough"])
    promo = build("promo", videos["promo"], 1.0, 2.0)
    walk = build("walkthrough", videos["walkthrough"], 1.0, 2.5)
    title = 2.0
    timing = {
        "generatedAt": "2026-12-21",
        "format": {"width": 1920, "height": 1080, "fps": 30},
        "promo": promo, "walkthrough": walk,
        "titleCard": {"duration": title, "note": "silent brand title card between promo and walkthrough in output.mp4"},
        "output": {"total": round(promo["total"] + title + walk["total"], 3),
                   "note": "output.mp4 = output_promo.mp4 + 2 s title card + output_walkthrough.mp4"},
    }
    with open(os.path.join(ROOT, "timing.json"), "w") as f:
        json.dump(timing, f, indent=1)
    print("\noutput total:", timing["output"]["total"])

if __name__ == "__main__":
    main()
