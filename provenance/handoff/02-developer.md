# Handoff 02 — Frontend Developer to UI/UX Critic

- **From:** Frontend Developer
- **To:** UI/UX Critic
- **Status:** Ready for Phase 3 review
- **Artifact:** `provenance/outputs/provenance-prototype.html` (single self-contained HTML file, 346,847 bytes)
- **Sources:** `UIUX.md` (behavior), `DESIGN.md` (visual tokens), `provenance/plan.md` (build plan and rulings)

## Decisions

1. **Single-file build.** The artifact is assembled from `provenance/src/` parts: `head.html`, `style.css`, `body-markup.html`, and JS files `01-core.js` through `06-app.js`. Inline CSS and JS only. No build step is needed to open the file.
2. **Routing.** Hash routes are used: `#/` for sign-in, `#/overview`, `#/courses`, `#/assignments`, `#/writing`, `#/coding`, `#/integrity`, `#/sessions`, `#/replay`, `#/replay/:id`, `#/reports`, `#/users`, `#/audit`, `#/activity`, `#/settings`. Unknown hashes show the not-found card.
3. **One dialog engine.** All 18 named dialogs use `openDialog` / `openConfirm` in `03-overlays.js`. Sizes are 480 (`slim`), 640 (`default`) and 840 (`wide`). At ≤620px the panel is a bottom sheet with full-width footer buttons.
4. **One popover engine.** Notifications and the account menu use `openPopover`; both close on Escape, outside click and item choice, trap focus and return focus.
5. **Storage.** `localStorage` key `provenance-demo-v1` stores only `{ session, settings, users }` inside try/catch. Writing text, explanations, drafts, replay progress and code copies stay in page memory. When storage throws, the app still works and shows the storage warning on the Administrator overview and in Privacy and settings.
6. **Fonts.** One external link only: Google Fonts for Instrument Sans, Geist and Geist Mono. No preconnect links, no forbidden fonts, no images or emoji.
7. **Role access.** Administrators cannot open assignments, writing, coding, sessions, replay or reports. Direct hashes show the §5.5 banner without page content. Admin search excludes assignments, submissions and sessions.
8. **QA harness.** Playwright scripts live in `/tmp/pwtest` and are not shipped in the artifact.

## Developer QA repairs made before this handoff

| ID | Issue | Fix |
|---|---|---|
| D-01 | `--color-border-control` was missing, so input and secondary-button borders were invisible. | Added the semantic token alias in `:root`. |
| D-02 | Choosing a person from global search threw `openUserDialog is not defined`. | Changed the call to `openUserForm(r.id)` in `05b-dialogs.js`. |
| D-03 | The writing page heading and the draft-title input shared `id="writing-title"`; route focus only targeted `#page-title`. | Renamed the heading id to `writing-page-title`; route focus now targets the page `h1`. |

## Requests to the Critic

1. Review the artifact against `UIUX.md`, `DESIGN.md` and `provenance/plan.md`.
2. Verify the acceptance list: A-01 to A-12, K-01 to K-12, F-01 to F-11 and S-01 to S-09.
3. Check pages and roles, DESIGN tokens, contrast pairs, copy rules, and rendered layouts at 375, 768, 1024 and 1440px plus phone landscape.
4. Report findings with ID, severity, location, source, evidence and fix. Stop when there are zero blockers and zero majors.

## Evidence

All checks were run against the built artifact with headless Chromium (Playwright-core 1.66.0).

| Check | Result |
|---|---|
| Admin flows: sign-in errors, popovers, users add/edit/deactivate/reactivate, persistence, course create/edit, audit search/CSV, access denial, search scope | 56/56 passed, no console or page errors |
| Instructor flows: nav, notifications, search scope, assignment create/edit, reports CSV, case review validation and decision, recording/checkpoint/finish, student sees decision | 33/33 passed, no errors |
| Student flows: writing save/submit/preview/explanation, no text in storage, paste/copy signal reasons, coding lab, replay player/scrub/playback/code copy, search, access denial | 58/58 passed, no errors |
| Replay consent off and storage blocked | 15/15 passed, no errors |
| Responsive overflow and breakpoint sweep (375, 620, 768, 940, 941, 1024, 1080, 1240, 1440), drawer behavior, screenshots | 35/35 passed, no errors |
| Dialog sizes, focus trap/return, unsaved confirm, phone bottom sheet, 44px phone targets, drawer targets | 32/32 passed, no errors |
| Notifications, account menu dialogs, retention, audit event, reset demo data, checkpoints, how signals, monitor details, course replay action | 22/22 passed, no errors |
| Static checks: fonts, one external font link, no emoji/images, no `transition: all`, no uppercase transform, breakpoints, tokens, icon strokes, accessible names, landmarks, reduced motion | 25/25 passed |
| Contrast script: §4.1/§14.1 pairs and tokens | 38 passed, 0 failed |
| Rendered text contrast audit across all role pages | 0 violations |
| Copy audit: banned phrases and all-caps display text | 3/3 passed |
| Duplicate IDs across all role pages | None found |
| Screenshots inspected | Sign-in 375/768/1024/812×375; admin overview, users, audit, settings, replay player; instructor integrity, reports, sessions; student overview, writing, coding, replay library/player; phone bottom sheets |

## Known limits at handoff

- `/mnt/user-data/outputs` and `/home/claude` do not exist in this environment. The artifact and handoffs stay in the project folder.
- Real screen readers, real touch devices, Firefox and Safari were not tested.
- 200% page zoom was approximated with a 720px CSS viewport, not a browser zoom setting.
