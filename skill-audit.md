# Skill audit — Provenance prototype

Date: 2026-12-19. Skills read from `.claude/skills/*/SKILL.md` (34 skills).
The audit file itself is not part of the audit scope.

## Project scan

| Item | Value |
| --- | --- |
| Languages | HTML, CSS, vanilla JavaScript (ES2020, one IIFE), Markdown |
| Frameworks / libraries | None. No React, Tailwind, shadcn, Sonner or other package |
| Source files | `provenance/src/head.html`, `body-markup.html`, `body.html`, `style.css`, `js/01-core.js` … `js/06-app.js` (9 JS parts) |
| Built file | `provenance/outputs/provenance-prototype.html` (single self-contained file, rebuilt by concatenating the source parts) |
| Docs | `AGENTS.md`, `UIUX.md`, `DESIGN.md`, `provenance/*.md`, `specs/001-responsive-layout-improvement/*` |
| Tests | None present |
| Build config | None (no `package.json`, `Makefile`, `pyproject.toml`) |
| Lint / typecheck config | None (no ESLint, tsconfig, etc.) |
| Version control | Git repo, remote `origin` (GitHub Pages from `gh-pages`) |

## Inventory

| Skill | Applies | Files it would touch | Reason |
| --- | --- | --- | --- |
| animate | no | — | Trigger is building new motion. No motion feature was requested. |
| animate-expo | no | — | React Native / Expo only. Project is vanilla web. |
| animation-performance | no | — | Trigger is janky or dropped-frame animation. No performance issue reported. |
| animation-vocabulary | no | — | Glossary for naming an effect. No naming question. |
| apple-design | no | — | iOS/macOS HIG review or creation. Project is a web prototype with its own design system. |
| ask-emil | no | — | Router that asks which skill fits. This task already routes every skill. |
| ask-sonner | no | — | Sonner is a React toast library. Project has its own vanilla toast. |
| banner-design | no | — | Social, ad, hero or print banners. None in scope. |
| brand | no | — | Branded content, tone of voice and marketing assets. Project has its own `DESIGN.md`; no marketing asset work. |
| break-ui | no | — | Trigger is a request to stress-test or break the UI. Not requested. |
| choreograph | no | — | Multi-element animation choreography. No such motion work requested. |
| design | no | — | Logo, CIP, banners, slides, icons, social photos. None requested. |
| design-system | partly | none (checked) | Token architecture applies to `provenance/src/style.css`. Three-layer tokens are already in place. `scripts/validate-tokens.cjs --dir src` reports 62 hex and 131 px values; every hex sits in the token blocks (lines 9 to 229, `:root` and the dark theme) and the px values are breakpoints and sizes fixed by the layout contract. No edit needed. |
| design-taste-frontend | no | — | Company marketing websites (landing pages). Project is an app workspace with a pinned design. |
| emil-apple-design | no | — | Gesture-driven, spring and Apple-style UI. Not the project's design direction. |
| emil-design-eng | no | — | UI interaction polish; no component interaction work requested. Narrower skills (`review-animations`, `impeccable`) cover motion and audit here. |
| find-animation-opportunities | no | — | Read-only proposal of new motion; user did not ask what could be animated. |
| fix-layout-shift | no | — | Trigger is a CLS / jumping-content audit request. Not requested. |
| frontend-design | no | — | New or reshaped visual direction. The look is fixed by `DESIGN.md` and `UIUX.md`. |
| gestures | no | — | Drag, swipe, sheet interactions. Project has no gesture surface. |
| impeccable | partly | none (checked) | Applies as an audit of the existing frontend. `reference/craft-floor.md` checks were run against the rendered build; the few flagged patterns (one-sided bars, flat shadows) are committed in `DESIGN.md`, and the brief wins. No edit needed. |
| improve-animations | no | — | Read-only motion roadmap request. Not requested. |
| interrupt-ui | no | — | Trigger is an animation that jumps or blocks input. No such issue reported; popovers and dialogs already use interruptible transitions and `transform-origin` is set from the trigger. |
| learn-taste | yes | `DESIGN.md` | Last turn's correction ("white light mode, no dark colors, theme button for dark mode, same branding") is taste the next agent needs. Written as rules in `DESIGN.md` under Colors. |
| mobile-native | partly | `provenance/src/head.html`, `provenance/src/style.css`, `provenance/src/js/06-app.js` | Project is a mobile-responsive web app. Applied the non-layout baseline: tap highlight, tap delay, overscroll, button text selection, `100dvh` fallbacks, `theme-color` per theme. Hover gating and safe-area padding are not applied (see Conflicts and assumptions). |
| modern-web-guidance | yes | `provenance/src/style.css` | Mandatory first for HTML/CSS/JS work. Read bundled guide `guides/visual-design/dark-mode.md` (no network call, no new dependency). Adds `color-scheme` on `:root` so native UI is themed before JS runs; `<meta name="color-scheme" content="light dark">` was already present. |
| pick-ui-library | no | — | Picks a frontend library. Project rule: no new dependencies. |
| prototype | no | — | Builds several variants behind a picker. Not requested. |
| remove-animations | no | — | Trigger is "too much animation / feels slow". Not reported. |
| review-animations | partly | `provenance/src/style.css` | Project has authored motion CSS. Reviewed against the ten standards. One fix applied: toast keyframes replaced with interruptible transitions. Popover origin was already fixed in `positionPopover`. |
| slides | no | — | HTML presentations. None in scope. |
| ui-styling | no | — | shadcn/ui, Radix and Tailwind. Project uses plain CSS. |
| ui-ux-pro-max | partly | none (checked) | Applies to interface review. Its quick-reference checklist (labels, focus rings, 44px targets, 16px phone inputs, semantic tokens, reduced motion) was checked against the build and passes. Its `scripts/search.py` is not shipped in this folder, so no data query ran. No edit needed. |
| write-swift | no | — | Swift only. Project has no Swift. |

## Phase 3 record

### Changes applied

| Order | Skill | Files changed | Change |
| --- | --- | --- | --- |
| 1 | modern-web-guidance | `provenance/src/style.css` | Read the bundled `dark-mode.md` guide (no network call). Added `color-scheme: light` on `:root`; the dark block already sets `color-scheme: dark` and `<meta name="color-scheme" content="light dark">` was in place. |
| 2 | mobile-native | `provenance/src/style.css`, `provenance/src/head.html`, `provenance/src/js/06-app.js` | `-webkit-tap-highlight-color: transparent`, `overscroll-behavior: none` on `html` and `body`, `overscroll-behavior: contain` on the sidebar, `touch-action: manipulation` on buttons and links, `user-select: none` on buttons, `100dvh` after `100vh` for the shell, sidebar, main column and sign-in view, `<meta name="theme-color">` updated in `applyTheme()` on each switch. |
| 3 | review-animations | `provenance/src/style.css` | Replaced the toast `toast-in` / `toast-out` keyframes with one transition plus `@starting-style` and `.toast.is-leaving` opacity and transform, so a new toast can interrupt one that is leaving. Popover origin and reduced-motion handling were already correct, so they needed no change. |
| 4 | learn-taste | `DESIGN.md`, `UIUX.md` | Added the Light Mode Stays White Rule and the Theme Button Rule under Colors, with the user's quote and date. Updated the lines that still described ink panels in light mode (overview, ink and canvas tokens, elevation, sign-in panel, replay player, focus ring, sidebar, top bar, full-page replay). |

Rebuilt `provenance/outputs/provenance-prototype.html` from `provenance/src/` after the edits.

### Conflicts

- **learn-taste vs this prompt.** learn-taste requires user approval before writing rules. This prompt says to skip approval and question steps, so the rules were written directly. The why for both rules comes from the user's own request.
- **modern-web-guidance vs the theme design.** Its dark-mode guide prefers defaulting to the system preference (`color-scheme: light dark` on `:root`). The user asked for a white default with a button for dark mode, so `:root` stays `light` and the button sets the dark block. The guide's mandatory `color-scheme` on the root element is applied.
- **mobile-native vs the layout contract.** Hover-state gating and `viewport-fit=cover` with safe-area padding are not applied: both change layout and CSS hover structure set by `specs/001-responsive-layout-improvement/contracts/layout-contract.md`. They are left for a separate layout pass.
- **impeccable craft floor vs DESIGN.md.** The one-sided bars (warning banner, role highlight, search active row, amber top line on the sign-in brand panel) and flat shadows are committed in `DESIGN.md`, so the brief wins. No change.

### Verification

- Inline script parse check with Node: OK. CSS braces balanced (756 open, 756 close).
- Headless Chromium at 1440px: computed `color-scheme` is `light` before, `dark` after the first toggle, `light` again after the second. `theme-color` meta is `#ffffff`, then `#030712`, then `#ffffff`. Toast opacity is `1` with no transform after 350ms. No page errors or console errors. Mobile styles read back as expected (`tap rgba(0,0,0,0)`, `overscroll none`, `touch-action manipulation`, `user-select none`).
- No package.json, Makefile, lint, typecheck or test command exists in the project, so none were run.

### Not done

- Hover gating, safe-area insets and real-phone checks from mobile-native.
- Toast entry was only checked after 350ms in headless Chromium; the exit transition was not captured.
- Nothing was committed or pushed; GitHub Pages still serves the previous build.

## Re-application (2026-12-20)

Skills re-checked against the current build after later changes (multi-course assignments, Python and Java, sign-in photo, consistent card sizes, borderless icon-only replay controls, phone and tablet placement).

| Skill | Result |
| --- | --- |
| design-system | Checked. New CSS uses existing semantic tokens (`--space-*`, `--color-panel-*`, `--control-height-*`). The only raw sizes added are layout limits fixed by the placement pass (210px first column, 300px flex basis), not colors. No token edit needed. |
| impeccable | Checked. Craft-floor checks still pass; the committed `DESIGN.md` rules win where they differ. No edit needed. |
| learn-taste | Checked. The Light Mode Stays White and Theme Button rules are in `DESIGN.md`. The sign-in photo keeps an 86% white wash in light mode, so the rule holds. No new rule added. |
| mobile-native | Checked. Tap highlight, overscroll, `dvh` fallbacks and `theme-color` are still in place. Hover gating and safe-area padding remain out of scope (layout contract). |
| modern-web-guidance | Checked. `color-scheme` on `:root` and the meta tag are still in place. No new browser feature was added. |
| review-animations | Checked. The new replay button transition animates `background-color` and `transform` only, has hover and pressed states, and is off under reduced motion. No edit needed. |
| ui-ux-pro-max | Checked. Labels, focus rings, 44px phone targets, 16px phone inputs, semantic tokens and reduced motion still pass in the screenshots reviewed. |

Tests: rebuild check reports the built file matches `provenance/src/`. The inline script parses with no error. Screenshots at 390×844 and 768×1024 were viewed for the three overviews, assignments table, course page, replay library, replay player and Coding lab. No full Playwright suite ran.

Docs updated: `UIUX.md`, `DESIGN.md`, `provenance/plan.md`, `provenance/layout-review.md` and this file. `specs/**`, `provenance/backup/**` and `provenance/handoff/**` were not edited.

Committed, pushed to `origin/main` and redeployed to `gh-pages` in this pass.
