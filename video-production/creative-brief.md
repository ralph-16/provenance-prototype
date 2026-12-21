# Creative Brief — Provenance Videos

- **Date:** 2026-12-20
- **Videos:** `output_promo.mp4` (promo) and `output_walkthrough.mp4` (role-by-role walkthrough); `output.mp4` = promo + 2-second brand title card + walkthrough.
- **Format:** 1920×1080, 30 fps, H.264 yuv420p, CRF 18, +faststart, AAC 192 kbps at 48 kHz stereo. Mix normalized to −16 LUFS integrated, true peak ≤ −1.5 dB.
- **Sources of truth:** `audit.md` (features and proof), `brand-kit.json` (look), `workflow.md` (story), `storyboard.md` (scene plan), `script.txt` (voice-over).

## 1. Creative idea

**"One assignment, three roles."**

A single piece of student work moves through three hands: the Administrator prepares the term, the Instructor sets the work and reviews with care, and the Student writes, codes and practises. The product's own rule is the emotional center: **a writing signal is advisory; a person decides.** The videos feel calm and confident, like a top-ranked learning app: white space, crisp type, one red action per screen, amber highlights, no clutter, no fear.

## 2. Visual language (app-store feel)

- **Surfaces:** white canvas with the app's own cards (12px radius, 1px `#E5E7EB` edge, card shadow `0 1px 2px rgba(23,23,23,0.06)`). Light theme only in the main storytelling; dark theme never used in the videos, because light is the brand default.
- **Palette:** ink `#171717`, ink-soft `#4B5563`, muted `#6B7280`, surface muted `#F3F4F6`, border `#E5E7EB`, white, brand red `#B71C1C`, amber `#f5ab29`/`#E0991F`, amber tint `#FEF3DC`, crimson `#a60212`, crimson tint `#FBEAEA`. Nothing else.
- **Role accents (brand tints only):** Administrator = brand red `#B71C1C` on crimson tint `#FBEAEA`; Instructor = amber shade `#E0991F` on amber tint `#FEF3DC`; Student = ink `#171717` on surface muted `#F3F4F6`. Each role chip always carries the role name as text.
- **Type:** Instrument Sans for headings and kinetic words, Geist for body and captions, Geist Mono for code and timecodes. On-screen captions: 6 words max, sentence case, 48–64px on 1080p for kinetic words, 28–34px for supporting lines.
- **Corner radii:** cards 12px, device frames 28–44px (frame chrome only, not a brand color), chips 999px, buttons 8px.
- **Icons:** Lucide 1.6 stroke, 24px grid, from the app's own icon set where an icon appears in a video card.
- **No Apple or Google marks, no store badges, no ratings, no awards, no user counts, no fabricated statistics.** The only numbers shown are the real demo numbers on the seeded screens.

## 3. Devices and frames

- **Desktop/laptop frame** (brandless): 1440×900 viewport inside a 1520×1000 rounded frame with a thin border and soft shadow. Used for Administrator and Instructor screens and the 1920×1080 desktop captures of the real app.
- **Phone frame** (brandless, rounded 44px, thin bezel, dynamic-island-free): 390×844 viewport at 2× scale, shown at about 420×910 on the 1080p canvas. Used for the Student chapter and for the relay handoffs (notification pulse travels from desktop to phone).
- **Multi-device split:** during handoffs and the workflow map, the desktop frame and the phone frame sit side by side on a canvas of `#F3F4F6` with the white cards; a glowing amber pulse (brand amber `#f5ab29` with a soft amber-tint trail) travels along a curved path from one frame to the other.

## 4. Motion system

- **Easing:** spring for entrances and handoffs (`cubic-bezier(0.22, 1, 0.36, 1)` approximated with a spring curve; damped, no bounce past 4%). Ease-out for exits.
- **Durations:** transitions 0.35–0.6 s. Staggered list reveals 60–90 ms apart. Hover/press feedback on captions 0.2 s.
- **Camera:** slow push-in (100% → 104%) on hero shots; smooth zoom/pan callouts to the exact UI element described (2.0–2.6× zoom, 0.6 s in, hold, 0.5 s out). Subtle 3D tilt (max 4°) on the hero dashboard and replay cards, plus 6–10px parallax on background cards.
- **Cursor:** a brand ink arrow cursor with a 44px soft halo; click produces an amber ripple (two rings, 0.5 s). On phone frames, a finger-tap ripple (ink 40%) at the touch point.
- **Count-ups:** KPI numbers count up once from 0 to their real seed value (for example 4 KPIs: 5 active users, 3 course sections, 4 open review cases, 2 submissions — only on the captured Administrator overview as seeded).
- **Progress rings / bars:** only where the feature exists: replay progress bars, advisory signal score arc (drawn around the score chip), chart bars growing from zero.
- **Celebration:** a small amber-and-white check burst only on "Writing submitted." toast and "Decision recorded" state. No confetti storm; the brand is calm.
- **Reduced motion:** not a video requirement, but keep all motion purposeful.

## 5. Sound design (synthesized locally in Session 2)

- **Music bed:** warm, minimal, looping pad + soft plucked arpeggio, synthesized with numpy/ffmpeg (A minor or C major, 90–100 bpm), low-passed, no vocals. Promo slightly brighter and 100 bpm; walkthrough calmer at 88 bpm.
- **Ducking:** music about 18 dB under the voice (sidechain or gain automation), returning gently between scenes.
- **SFX (all synthesized):** soft UI tap (short filtered click), cursor ripple (tiny glass ping), handoff whoosh (band-passed noise sweep 0.35 s), success chime (two-note sine bell, C6–E6), transition whoosh (0.4 s), typing ticks during the replay typing status (very soft, 0.25 s loop), logo reveal swell (low sine + airy noise, 1.2 s).
- **Mix:** voice leads. Music bed sits at about −30 LUFS under voice; master to −16 LUFS integrated, true peak ≤ −1.5 dB.

## 6. Promo structure (50–60 s)

| Beat | Scenes | Purpose |
| --- | --- | --- |
| Cold-open hook (first 3 s) | P01 | A question that stops the scroll: what if integrity tools helped writers? |
| Problem | P02 | Signals without context accuse. People need context, not verdicts. |
| Brand reveal | P03 | Logo, name, tagline on white with amber accent line. |
| Role montage | P04 | Administrator, Instructor, Student chips sweep across with each real screen. |
| Six hero features | P05–P10 | Courses × sections targets, advisory writing workspace, Coding lab, Replay player, Integrity review, Insight (Reports + Audit). |
| End card | P11 | Logo + tagline "Advisory signals. Human decisions." No URL. |

Voice-over pace: about 165 wpm. See `script.txt` for exact lines and word counts.

## 7. Walkthrough structure (4–6 min)

| Beat | Scenes | Purpose |
| --- | --- | --- |
| Intro | W01 | What Provenance is and the promise: advisory signals, human decisions. |
| System workflow map | W02 | The animated map from `workflow.md`: three roles, modules and data flow. |
| Administrator chapter (~45 s) | W03–W07 | Chapter card, Overview, Users and roles, Privacy and settings + Audit log, handoff. |
| Instructor chapter (~65 s) | W08–W14 | Chapter card, My courses/course page, Create assignment with Courses + Sections, Integrity review case + decision, Coding sessions, Reports, handoff. |
| Student chapter (~80 s) | W15–W22 | Chapter card, My assignments, Essay workspace + advisory signal, Submit + explanation, Coding lab Python, Replay library + player, My activity, handoff. |
| Outro | W23 | Loop closes; logo + tagline end card. |

Voice-over pace: about 150 wpm. 1.5 s of silence between scenes.

## 8. Scene text rules

- Kinetic caption max 6 words per on-screen caption.
- Show exact product words for buttons, chips and titles ("Submit writing", "Review suggested", "Integrity review", "My assignments", "Replay library").
- Never show the demo password, emails, or inactive accounts' credentials. Sign in via the demo role buttons only.
- The replay control box shows the real icon-only buttons and no section label; do not recreate the old label.
- Never show a placeholder URL, an app-store badge, a rating, or a made-up metric.

## 9. Capture vs recreation

- **Real capture (Playwright/Chromium, local file, seeded demo data), 1920×1080 for desktop role scenes and 390×844 @2× for phone role scenes:** all product screens in P04–P10 and W03–W22, plus the sign-in screen for the role-switch transitions.
- **Recreated in HTML/CSS inside `video-production/` from brand tokens and the app's own logo SVG:** hook and problem cards (P01, P02), brand reveal (P03), workflow map (W02), role chapter cards (W03, W08, W15), the 2-second title card between promo and walkthrough, and the end cards (P11, W23). These contain no invented UI: they are typography, the project logo, the project tagline and role chips built from the audit.
- **Replay player demo recording:** not needed. The seeded session `rs104` plays the real playback in the real app.

## 10. Typography and word-count targets

| Video | Pace | Target voice time | Structure overhead (1.5 s gaps + 1.0 s lead-in + 2.5 s end card) | Expected total |
| --- | --- | --- | --- | --- |
| Promo | 165 wpm | ~41 s (112 words, 11 scenes) | 10 gaps × 1.5 s + 3.5 s = 18.5 s | ~59 s |
| Walkthrough | 150 wpm | ~237 s (592 words, 23 scenes) | 22 gaps × 1.5 s + 3.5 s = 36.5 s | ~4 min 34 s |

Actual scene boundaries come from the voice recording in Session 2 (`timing.json`). Storyboard durations are targets; they are retimed to the measured audio.

## 11. Success checks (from the brief)
- 1920×1080, 30 fps, AAC 48 kHz stereo, each video duration = audio duration + 3.5 s (±0.5 s).
- No unintended black frames (`blackdetect`).
- One QA frame per scene in `video-production/qa/`, inspected: logo, palette, fonts, no clipping, no credentials or real PII.
- Every role (Administrator, Instructor, Student) appears in both videos; every on-screen feature has a proof path in `audit.md`.
