#!/usr/bin/env python3
"""Local faster-whisper word timestamps for the two voice tracks.
Model files are tool data, stored inside video-production/.models (not media assets)."""
import json, sys, os, subprocess
import numpy as np
from faster_whisper import WhisperModel

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model = WhisperModel("small.en", device="cpu", compute_type="int8",
                     download_root=os.path.join(ROOT, ".models"), cpu_threads=10)

def load16k(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000",
                          "-f", "f32le", "-"], check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

for name in ("promo", "walkthrough"):
    audio = os.path.join(ROOT, "audio", name + ".mp3")
    pcm = load16k(audio)
    segments, info = model.transcribe(pcm, language="en", word_timestamps=True,
                                      vad_filter=False, beam_size=5)
    words, segs = [], []
    for s in segments:
        segs.append({"start": round(s.start, 3), "end": round(s.end, 3), "text": s.text.strip()})
        for w in (s.words or []):
            words.append({"start": round(w.start, 3), "end": round(w.end, 3),
                          "word": w.word, "prob": round(float(w.probability), 3)})
    out = {"audio": os.path.relpath(audio, ROOT), "duration": round(info.duration, 3),
           "language": info.language, "segments": segs, "words": words}
    with open(os.path.join(ROOT, "logs", "stt_" + name + ".json"), "w") as f:
        json.dump(out, f, indent=1)
    print(name, "words:", len(words), "segments:", len(segs), flush=True)
