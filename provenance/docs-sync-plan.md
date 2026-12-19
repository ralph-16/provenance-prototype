# Documentation sync and skill re-application plan

- **Date:** 2026-12-18
- **Scope:** bring project docs in line with the current prototype, apply the relevant project skills, and verify the result. No feature work and no source changes unless a verification check fails.

## 1. Skills to apply

| Skill | Why it applies | How it is applied |
|---|---|---|
| `ui-ux-pro-max` | UI/UX quality, accessibility, responsive layout and interaction rules for the replay player, term bar and students pages. | Query the local UX/accessibility guidance and check the rendered prototype against the relevant rules. |
| `apple-design` | Cross-platform UI/UX review: accessibility, typography, colour, layout, navigation, components and consistency. | Run the five-lens review on the changed screens and docs; record only issues that need a fix. |
| `impeccable` | Its `audit` and `document` modes cover DESIGN.md and rendered-page checks. | Load project context, audit the rendered screens at shipped sizes, and use the result to align DESIGN.md. |
| `review-animations` / `animation-performance` (Emil animation skills) | Motion added in the replay player: typing caret blink and reduced-motion handling. | Check that only `opacity` and `transform` animate, motion is named in transitions, and reduced motion is covered. |

Skills not applied: Expo/React Native, Sonner, banner/slides/logo/asset generation, and other skills with no surface in this static HTML prototype. Spec Kit skills are not re-run because `specs/` is kept as the historical layout-change record and must not be edited; the current docs (`UIUX.md`, `DESIGN.md`) are the living sources.

## 2. Documentation audit and updates

| Document | Stale content to fix |
|---|---|
| `UIUX.md` | §4.4 replay layout row; §8.1 Start recording dialog fields; §9.2 course and session form rules; §10 PG-10 row (conditional web viewer); §10.5 "each with console and web viewer" wording; §14.2/§14.3 status and pre-delivery checklist; §15 add the latest replay improvements; §16 verification wording and limits. |
| `DESIGN.md` | Replay component description (pane structure, controls inside instructor pane, conditional viewer, 8px margins, typing status); routes (add `#/students`); source map (students page, filters, recording language); state/storage notes (course section, session language); responsive and accessibility notes; verification section. |
| `provenance/plan.md` | Stale planner handoff: page count, old routes `#/writing` and `#/coding`, course and recording form rules, missing `#/students`, replay player layout, storage keys, and old evidence paths. Bring it in line with the current build. |
| `provenance/layout-review.md` | Keep the 2026-12-17 findings as history, but add a status note that LR-01 to LR-08 are implemented and that LR-11/LR-12 (see `UIUX.md` §15) supersede the replay side-column proposal. |
| Not changed | `specs/**`, `provenance/backup/**`, `provenance/handoff/**` (historical or out of scope). |

## 3. Verification

1. Confirm the built HTML matches `provenance/src/` with the rebuild script (no source edits expected).
2. Run the available Playwright smoke and feature checks; write focused checks for any doc claim not covered (role access to `#/students`, course section validation, replay typing/slider/viewer, past-term selector, 8px margins, no horizontal overflow at 375/768/1024/1440 and phone landscape, reduced motion, 44px phone targets, console errors).
3. Run static scans for duplicate IDs, stale routes/labels in docs, raw hex in new components, forbidden animation properties, and unresolved placeholders.
4. Report what passed, what failed, and what could not be verified.
