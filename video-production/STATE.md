# STATE — Provenance Videos

**Status: Session 2 complete — both videos synced to your voice-over, rendered, exported and QA-passed.**

- **Last updated:** 2026-12-21
- **Project root:** `/home/gian/Desktop/School/3rd Year/2nd Semester/Capstone 1/capstone-ui-ux`
- **System:** Provenance — learning and academic-integrity workspace for higher education.
- **App artifact:** `provenance/outputs/provenance-prototype.html` (single-file static prototype, 545542 bytes), built from `provenance/src/`. Do not edit `provenance/src/` or the built file.

## 1. Orientation findings

| Item | Finding |
| --- | --- |
| Stack | HTML + CSS + vanilla JavaScript, one IIFE, no framework, no backend, no database. Source split into `head.html`, `style.css`, `body-markup.html`, `js/01-core.js` … `js/06-app.js`; built by concatenation (`head + style.css + body-markup + js parts + body`). |
| Entry point / routes | `provenance/outputs/provenance-prototype.html`, hash routes resolved in `provenance/src/js/06-app.js` lines 40–79: `#/`, `#/overview`, `#/courses`, `#/courses/<id>[/assignments\|/members]`, `#/students`, `#/assignments`, `#/assignments/<id>`, `#/integrity`, `#/sessions`, `#/replay`, `#/replay/<id>`, `#/reports`, `#/users`, `#/audit`, `#/activity`, `#/settings`. |
| Roles | Three: Administrator, Instructor, Student (route role lists `06-app.js` 46–79, navigation 83–108, seed users `02-data.js` 93–99). |
| Demo data | Seeded in memory in `provenance/src/js/02-data.js` (`seedState`, line 92): 6 users, 3 terms, 4 courses with sections/rosters, 10 assignments (one shared across two courses), 6 review cases, 5 replay sessions (JavaScript, Python, Java), 4 coding projects, 12 audit events. |
| Can it start locally? | Yes. Static file; opens with `file://` or `python3 -m http.server`. Sign in via the demo role buttons (`data-action="demo-signin"`). The demo password is printed on the sign-in page and must never appear in a video frame. |
| Tools present | ffmpeg 8.0.1 and ffprobe (`/usr/bin`), Node v26.13.0, Python 3.14.4, Chromium for Playwright at `~/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome`, Puppeteer 22.15.0 and Remotion CLI installed globally (not used globally). No Python Playwright module. |
| Brand fonts | Instrument Sans, Geist, Geist Mono are loaded by the app from its existing Google Fonts stylesheet in `provenance/src/head.html`. No font files are shipped in the repo and none are installed system-wide (`fc-list` has no match). Local fallbacks available: DejaVu Sans, Liberation Sans. |
| Network / downloads | No media, music, images or fonts will be downloaded. All music and SFX are synthesized locally. |
| Docs read | `AGENTS.md`, `UIUX.md`, `DESIGN.md`, `provenance/plan.md`, `provenance/layout-review.md`, `skill-audit.md`, `specs/001-responsive-layout-improvement/contracts/layout-contract.md`. |

## 2. Deliverables produced in Session 1

| File | Purpose |
| --- | --- |
| `video-production/audit.md` | Role matrix, feature list with proof paths, top screens per role, seed data notes, exclusions. |
| `video-production/brand-kit.json` | Logo SVG paths, light and dark color tokens, role accents (brand tints only), typography, radii, shadows, icons, imagery, voice rules, web presence (none). |
| `video-production/workflow.md` | "One assignment, three roles" relay storyboard beats (all mapped to real features), handoff list, animated system workflow map, module map, "do not claim" list. |
| `video-production/creative-brief.md` | Visual language, device frames, motion system, synthesized sound design, promo and walkthrough structure, capture vs recreation split, targets and success checks. |
| `video-production/storyboard.md` | 11 promo scenes (P01–P11) and 23 walkthrough scenes (W01–W23): duration, role, route/screen, device, action sequence, camera/motion, on-screen text, VO line, SFX, transition, capture method. |
| `script.txt` (project root) | Voice-over script with recording notes, `VIDEO 1: PROMO` and `VIDEO 2: WALKTHROUGH` sections and read-aloud text only. The user asked to drop the scene time and word-count headers, so the scene order follows `storyboard.md` and `timing.json` is built from the audio in Session 2. Word counts (checked before the headers were removed): promo 112 words, walkthrough 592 words. |
| `video-production/STATE.md` | This file. |

Nothing else was created or changed. No application source, config, lockfile, env file or database was modified. Nothing was committed or pushed.

## 3. Key decisions

- **Roles and personas:** Administrator = Maya Villanueva (`u1`, avatar "MV"); Instructor = Dr. Elias Navarro (`u2`, avatar "EN"); Student = Ariana Cruz (`u3`, avatar "AC"). Other seed users are roster/review data only.
- **Storyline:** one shared essay assignment travels Administrator → Instructor → Student → back to Instructor and Administrator. Beats and handoffs are in `workflow.md`.
- **Durations:** Promo 11 scenes, 112 words at 165 wpm ≈ 40.7 s voice + 10 × 1.5 s gaps + 3.5 s lead/end ≈ 59 s total. Walkthrough 23 scenes, 592 words at 150 wpm ≈ 236.8 s voice + 22 × 1.5 s gaps + 3.5 s ≈ 274 s ≈ 4 min 34 s total. Both inside the brief's 50–60 s and 4–6 min windows.
- **Promo hero features (6):** multi-course/multi-section assignment targets; advisory writing workspace; Coding lab (HTML/CSS/JavaScript/Python/Java); Replay player; Integrity review (human decision); Reports + audit trail. All three roles appear in P04 and in the hero scenes.
- **End card:** logo + tagline "Advisory signals. Human decisions." only. No URL exists in the repo docs or source (`brand-kit.json` → `webPresence.urlInRepo = null`); the git remote/gh-pages URL is not product documentation, so it is not shown.
- **Tone and claims:** advisory, never accusatory. No grades, quizzes, attendance, messaging, payments, certificates, parent role, real AI/detector or real notifications exist and are not shown. Course announcements are seeded read-only posts; no "post announcement" feature is shown.
- **Colors:** light theme only, exact tokens from `style.css` / `DESIGN.md`. Role accents are brand palette tints/shades: Administrator brand red `#B71C1C` (tint `#FBEAEA`), Instructor amber `#E0991F` (tint `#FEF3DC`), Student ink `#171717` (tint `#F3F4F6`).
- **Logo:** the project's inline SVG mark from `logoMark()` in `provenance/src/js/01-core.js` lines 91–95 (`viewBox 0 0 1080 1080`, red left half `#B71C1C`, amber right quarter `#F5AB29`). Reuse it directly in recreated cards; never redraw or recolor it.
- **Fonts in video:** recreated HTML/CSS uses the brand stack `"Instrument Sans", "Geist", "Geist Mono", system-ui, "DejaVu Sans", sans-serif`. The app's own Google Fonts link is the only source of the brand fonts; if the capture browser cannot load it, the fallback stack renders and that is noted in the Session 2 QA. No font files will be downloaded for the video.
- **Sign-in photo:** `--signin-bg-image` (WebP data URI in `style.css`) with white wash in light mode; can be used only by capturing the real sign-in screen.
- **No placeholders, store badges, ratings, awards or invented stats.** The only numbers shown are the seeded demo values on real screens (for example the Administrator overview shows 5 active users, 3 course sections, 4 open review cases, 2 submissions on the seed date).
- **Term status:** term status is derived from today's date; on capture day `AY 2026–2027 · 1st semester` may read Current or Past. Do not call it "Current" in captions or voice-over. Term stays `t1` (`AY 2026–2027 · 1st semester`); if the top term bar is captured, show the real text as rendered.

## 4. Captured vs recreated (plan for Session 2)

**Real capture (Playwright/Chromium driving `provenance/outputs/provenance-prototype.html` with seeded demo data):**
- Desktop viewport 1920×1080 (page laid out at 1440×900 inside a brandless desktop frame where used) and phone viewport 390×844 at `deviceScaleFactor: 2` on the app's real responsive layout.
- Promo: P04 (three real role screens), P05–P10 (all feature screens), plus real sign-in for W01.
- Walkthrough: W01 (sign-in capture under title overlay), W04–W06, W09–W14, W17–W22.
- Scenes with real capture inside recreated overlays: P04 role chips, W01 title overlay.

**Recreated in HTML/CSS inside `video-production/` from brand tokens, `logoMark()` SVG and audit facts:**
- Promo: P01 hook, P02 problem, P03 brand reveal, P11 end card; the 2-second title card between promo and walkthrough in `output.mp4`.
- Walkthrough: W02 animated system workflow map, W03/W08/W16 role chapter cards, W07/W15/W23 handoff transitions and outro end card.

**Action details for the tricky real captures:**
- P05 / W10: click "Create assignment", fill the form, tick Courses and Sections checkboxes, save. For W10 use a fresh title (for example "Reading journal: one passage") and tick LIT 201 + LIT 305, Section A + Section B. Capture method is real; no UI is mocked.
- P09/W11/W12: open case `IN-2041` (Ariana Cruz, score 42, Awaiting review, Review suggested). For W12 choose "Clear flag", add a short note, click "Save decision"; row state becomes "Cleared". This mutates only in-memory demo state in the capture browser, never any file.
- W13: "Start recording" (title, course DIG 140, language Python), capture two checkpoints, "Finish recording".
- W17–W21: phone viewport. W19 uses "Submit writing" confirm dialog then "Add context" on an assignment with a context request (`a2`, case `IN-2040` asks for context) — check the real workspace for where the "Add context" button appears; if `a2` does not show it for `u3`, use the assignment/state the app actually exposes (case `IN-2040` is assigned to `a2`, `u3`). Do not fake a dialog.
- W21: session `rs104` (Python, "Counting words with Python", 5 steps). Press Play, wait for typing, drag slider, click a section marker, click "Copy to my editor". The control box has borderless icon-only Back 10 sec, Play/Pause, Forward 10 sec buttons and no section label; reproduce only what the app renders.

## 5. Tool choices for Session 2

| Need | Choice | Note |
| --- | --- | --- |
| Browser capture | Local npm install inside `video-production/` (`playwright-core` or `puppeteer-core`) driven against the existing Chromium at `~/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome`. No global installs, no browser download. | Fallback: raw CDP via Node if npm registry is unreachable (ask the user before any network install if it fails). |
| Rendering | HTML/CSS frame composition rendered in Chromium frame by frame + ffmpeg encoding. Remotion CLI is installed globally but per rules will not be used globally; a local install is optional. | Decide at Session 2 start based on what installs cleanly. Either way, the real UI clips come from Playwright captures. |
| Audio synthesis | Python `numpy` + `wave` (stdlib) for the music bed and SFX; check if numpy is installed, else local venv inside `video-production/` or pure-Python/ffmpeg synthesis. | No media downloads. |
| Timing | `ffmpeg -i <audio> -af silencedetect=noise=-35dB:d=1.0 -f null -` first; if gap count ≠ scenes−1, local faster-whisper in a venv; last resort proportional by word count. Log method in `timing.json`. | Lead-in 1.0 s, end card 2.5 s. |
| Mix / export | ffmpeg: music duck ≈18 dB under voice, `loudnorm` (or two-pass) to −16 LUFS integrated, true peak ≤ −1.5 dB; libx264 yuv420p CRF 18 +faststart; AAC 192k 48 kHz stereo. | Concatenate promo + 2 s title card + walkthrough into `output.mp4`. |
| QA | ffprobe, `blackdetect`, one frame per scene extracted to `video-production/qa/` and inspected. | Check durations = audio + 3.5 s (±0.5 s). |

Local installs must stay inside `video-production/` (own `package.json` and/or `.venv`). Never touch the project's dependency files (the project has none). Nothing committed or pushed.

## 6. Scope and constraints

- Allowed to create/modify: `video-production/**`, `script.txt`, `output.mp4`, `output_promo.mp4`, `output_walkthrough.mp4` in the root. Nothing else.
- Never modify application source/config, never commit or push.
- No external service or network download of media/music/fonts.
- No real user data, emails, passwords or tokens shown. Sign in with demo role buttons; keep the sign-in fine print out of frame.
- Ask the user only if audio files are ambiguous or a required tool cannot run.

## 7. What the user supplies next

- `promo.(mp3|wav|m4a)` and `walkthrough.(mp3|wav|m4a)` — place in the project root or `video-production/audio/`. Recorded from `script.txt` as one continuous take per video with 1.5 s of silence between scenes.

## 8. Session 2 checklist (completed — results in §9)

1. Locate and measure audio with ffprobe; log paths and durations.
2. Build `video-production/timing.json` (method, scene start/end, lead-in 1.0 s, end card 2.5 s); retime storyboard.
3. Set up local capture tooling inside `video-production/`, confirm brand font availability in Chromium, capture real scenes and action clips.
4. Build recreated cards (logo SVG, tagline, workflow map, role chips, handoffs, end cards, 2 s title card) from `brand-kit.json`.
5. Compose promo and walkthrough at 1920×1080 30 fps with the motion plan; synthesize music bed and SFX locally; mix and duck; normalize to −16 LUFS / −1.5 dB TP.
6. Export `output_promo.mp4`, `output_walkthrough.mp4`, `output.mp4` (promo + 2 s title card + walkthrough) in the project root.
7. QA: ffprobe specs and durations, `blackdetect`, scene frames in `video-production/qa/`, role coverage in both videos, brand and privacy check. Fix failures once and re-check.

## 9. Session 2 results (2026-12-21)

### 9.1 Audio input and timing
- User files: root `video 1.mp3` → copied to `video-production/audio/promo.mp3` (56.96 s, mono 44.1 kHz, 130 kbps); root `video 2.mp3` → `audio/walkthrough.mp3` (249.84 s, mono 44.1 kHz, 128 kbps). Root copies untouched.
- Timing method: `silencedetect` at −35 dB / 0.45 s found only short gaps (not usable for scene splits). Local faster-whisper `small.en` (int8, CPU) word timestamps (`tools/stt.py`, `logs/stt_*.json`) + DP alignment to the `script.txt` tokens matched 112/112 promo and 604/604 walkthrough words.
- `timing.json` (built by `tools/timing.py`): promo 11 scenes, total 59.96 s (lead-in 1.0 s, end card 2.0 s — 3.0 s overhead so the promo stays ≤ 60 s and inside ±0.5 s of audio + 3.5 s); walkthrough 23 scenes, total 253.34 s (lead-in 1.0 s, end card 2.5 s); title card 2.0 s; `output.mp4` 315.30 s. Sentence sub-timings inside each scene are proportional within that scene's `voiceStart`–`voiceEnd` (computed in `render/scenes.js`).
- Local tooling: `video-production/.venv` (Python 3.13, faster-whisper 1.2.1, ctranslate2 4.9.4), model files in `video-production/.models/` (Systran faster-whisper-small.en), `puppeteer-core` 24.43.1 in `video-production/node_modules`. No global installs.

### 9.2 Captures (real UI)
- `tools/capture.js` drives the built prototype in the installed Chromium against `provenance/outputs/provenance-prototype.html`. 71 PNGs in `captures/` with element boxes in `captures/captures.json`; contact sheets in `qa/sheets/`.
- **Capture-only clock pin:** the app derives term status from today's date; on 2026-12-21 (Manila) term `t1` was Past and read-only, which blocks create/save flows. The capture script overrides `Date` to 2026-12-10T10:00+08:00 and emulates `Asia/Manila` so the real term is editable. No app source was changed. Videos do not caption term status.
- **Capture-only CSS:** hides `.signin-fine` and `.demo-account-email` (demo password and demo emails stay off screen), disables animations/transitions, blurs the focused page heading, hides scrollbars. Sign-in is shown through the demo role buttons only.
- Real flows captured in-app: add user "Rina Domingo" → "User added."; create assignment "Reading journal: one passage" (Essay, LIT 201 + LIT 305, Section A + Section B) → "Assignment created."; case IN-2041 → Clear flag + reviewer note → "Cleared", "Review decision saved."; recording "Counting words with Python" (DIG 140) with checkpoints → saved; report and audit CSV exports; phone submission, context note, code run, replay play/scrub/copy.
- **Real content finding:** the real seeded screen computes case IN-2041 as **39 / 100**, not 42 (`seed.cases[0].score = computeSignal(seed.drafts.u3.a1)` in `provenance/src/js/02-data.js`). The voice-over says "forty-two". The videos show the real screen (39) and no caption, callout or text repeats 42. Correction notes were added to `audit.md`, `workflow.md`, `storyboard.md`.
- Fonts: brand fonts (Instrument Sans, Geist, Geist Mono) load from the app's existing Google Fonts stylesheet, which the prototype itself uses; no font files exist in the repo and none were downloaded separately.

### 9.3 Render
- Recreated cards only (typography, brand reveal, montage, chapter cards, system map, handoffs, outro, end cards, title card) are HTML/CSS in `render/` (`player.html`, `player.css`, `player.js`); every product screen is a real capture.
- `render/scenes.js`, `scenes-promo.js`, `scenes-walk-a.js`, `scenes-walk-b.js` turn `timing.json` + `captures.json` into plain-JSON specs (`render/spec-promo.json` 11 scenes/42 sfx, `spec-walkthrough.json` 23 scenes/134 sfx, `spec-titlecard.json`).
- `render/render.mjs` renders frame by frame in headless Chromium (1920×1080, 5 workers, 150-frame segments), pipes JPEG frames to ffmpeg: libx264 High, CRF 18, `yuv420p` TV-range BT.709, 30 fps, GOP 60, faststart; segments are concatenated with `-c copy`. Frame count: promo 1799, title card 60, walkthrough 7600.
- Walkthrough role chapters: W03/W08/W16; phone scenes use the real 390×844 responsive captures inside a phone frame at k = 1.2 with modest camera push-ins so text is not clipped.

### 9.4 Audio mix and mastering
- `tools/audio.py`: voice decoded to 48 kHz stereo and placed at t = 1.0 s (`audio/voice48_*.wav`); music bed and SFX synthesized locally with numpy (pad + bass + pluck, 100 bpm promo / 84 bpm walkthrough; SFX: swell, chime, ping, tick, tap, whoosh, rise); music bed set to voice − 2.9 dB and ducked ≈ 17 dB under speech via a smoothed voice envelope (about −20 dB under voice while speaking); SFX layered from `spec.sfx`.
- Masters (`audio/master_promo.wav`, `master_walkthrough.wav`, `master_title.wav`, `master_output.wav`, 48 kHz stereo 24-bit): static gain + true-peak limiter to −16.0 LUFS.
- Measured in the exported MP4s (ebur128): `output_promo.mp4` −16.1 LUFS, true peak −2.0 dBFS; `output_walkthrough.mp4` −16.1 LUFS, −2.0 dBFS; `output.mp4` −16.1 LUFS, −1.8 dBFS. Title-card bridge bed is intentionally quieter (−25.3 LUFS).

### 9.5 Exports (project root)
| File | Duration | Size | Video | Audio |
| --- | --- | --- | --- | --- |
| `output_promo.mp4` | 59.97 s | 18.8 MB | H.264 High 1920×1080 yuv420p (tv) 30 fps, CRF 18, faststart | AAC LC 48 kHz stereo ~195 kbps |
| `output_walkthrough.mp4` | 253.34 s | 58.9 MB | same | AAC LC 48 kHz stereo ~197 kbps |
| `output.mp4` | 315.30 s | 77.8 MB | promo + 2.0 s title card + walkthrough, same specs | AAC LC 48 kHz stereo ~196 kbps |

`output.mp4` = `output_promo.mp4` + 2 s silent brand title card (logo + Provenance, no tagline) + `output_walkthrough.mp4`.

### 9.6 QA (`tools/qa.py`, report in `qa/qa-report.txt`)
- 103/103 checks pass: file specs, 30 fps, yuv420p TV-range BT.709, AAC 48 kHz stereo, ~192 kbps, faststart (moov before mdat), durations, loudness/true peak, no black segments, role coverage in both videos, and forbidden-string scan (password, demo emails, store names, URLs, "42", ratings/stars).
- Video minus recorded voice: promo 59.97 − 56.96 = 3.01 s; walkthrough 253.33 − 249.84 = 3.49 s (target 3.5 ± 0.5 s). Muxed audio track length matches video length.
- One frame per scene extracted from the exported MP4s: `qa/P01.jpg`–`qa/P11.jpg`, `qa/W01.jpg`–`qa/W23.jpg`, `qa/TITLE.jpg`; contact sheets `qa/sheet_P_1.jpg`, `sheet_P_2.jpg`, `sheet_W_1.jpg`–`sheet_W_4.jpg`. All inspected; encoded colours match the render (mean RGB identical on spot check).
- Known limits: sign-in email, password and fine print are hidden by capture CSS only; phone captures are viewport-sized (390×844) so content below the fold of a single phone screen is not shown; the voice-over "forty-two" in W11 does not match the real on-screen 39 and should be re-recorded as "thirty-nine" if a future revision allows.

### 9.7 How to rebuild
```bash
cd video-production
node render/build.mjs                      # timing.json + captures → render/spec-*.json
node render/render.mjs video promo 5       # → render/out/promo.mp4 (video only)
node render/render.mjs video walkthrough 5 # → render/out/walkthrough.mp4 (video only)
node render/render.mjs video titlecard 1   # → render/out/titlecard.mp4
python3 tools/audio.py                     # → audio/master_*.wav
bash tools/mux.sh                          # → ../output_promo.mp4, ../output_walkthrough.mp4, ../output.mp4
python3 tools/qa.py                        # → qa/qa-report.txt + scene stills
```

## 10. Session 3 (2026-12-21) — skills installed and brand-led re-skin

### 10.1 Skills installed into `.claude/skills/`
- `remotion-dev/skills`: `remotion-best-practices` plus the Remotion skill bundle (`remotion-create`, `remotion-markup`, `remotion-render`, `remotion-captions`, `remotion-docs`, `remotion-elements`, `remotion-interactivity`, `remotion-license`, `remotion-maps`, `remotion-multimedia`, `remotion-saas`, `remotion-studio`, `remotion-upgrade`).
- `Vincentwei1021/video-shotcraft`: installed as `.claude/skills/video-shotcraft` (SKILL.md, references, assets, template, shot-polish, demos; sample video gallery binaries excluded).
- `lgarbayo/product-walkthrough-video`: installed as `.claude/skills/product-walkthrough-video` (SKILL.md, references, scripts, assets, docs, licenses).

### 10.2 What changed in the videos (same voice-over, same timings)
- **Self-hosted brand fonts:** Instrument Sans, Geist and Geist Mono (latin subsets, OFL) are downloaded to `video-production/fonts/` and loaded by `render/fonts.css`. Rendering no longer falls back to DejaVu Sans.
- **Bold brand skin** in `render/player.css` + `render/player.js` based on `DESIGN.md`: ink canvas with paper grid and logo watermark, brand red rail/accents, amber marker highlights, white type, dark device chrome, rust/amber glow behind real captures. Hero typographic scenes, brand reveal, role montage, workflow map, chapter cards, handoffs, intro, outro, title card and end card are all on the ink theme.
- **Branded scene wipes:** a slanted red/amber striped ink sheet with the logo and wordmark slides over every scene cut and out again (0.5 s), hiding hard cuts without adding black frames.
- **Stronger sound design** in `tools/audio.py`: promo gets a full kick/clap/hat groove; walkthrough gets a soft kick pulse; new synthesized SFX `impact` (hero/chapter/brand openings), `riser`, `pop`; same -16 LUFS / -2 dBTP master.
- **Layering fixes:** role tags in montage, duo and handoff now sit above device frames; beat cross-fade shortened to 0.14 s.
- Scenes, captures, `timing.json`, voice-over audio and claims are unchanged. All brand rules still hold (sentence case, red = action/badge, amber = fill/highlight, no invented metrics, no URL, demo emails/password not added).
- Skill-driven rules applied: shotcraft (one focal action per scene, hold after the hero lands, deterministic render, motif from the product itself, beat-timed transitions), product-walkthrough (chapter format, build-up instead of cuts, screen first and explanation second, honesty over hype), remotion (composition/layout discipline carried into the HTML renderer, no `Math.random`/`Date.now` in the timeline).

