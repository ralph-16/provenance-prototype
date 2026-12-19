# Implementation Plan: Responsive Layout Improvement

**Branch**: `001-responsive-layout-improvement` | **Date**: 2026-12-17 | **Spec**: [spec.md](./spec.md)

## Summary

Improve the responsive layout of the single-file Provenance prototype without removing features, changing business logic or adding features. The work fixes eight reviewed problems: stacked phone tables, a sticky tablet action column, a two-column Writing/Replay layout from 980px, a balanced 44px phone Writing toolbar, 44px Coding/Replay controls, a compact phone sign-in brand block, a short tablet search placeholder and a wider Coding lab file rail. All changes are CSS, small layout-only JavaScript helpers and two copy corrections. Existing screens, roles, dialogs, validation, storage rules and data stay unchanged.

## Technical Context

**Language/Version**: HTML5, CSS3, vanilla JavaScript (ES6), built into one HTML file.

**Primary Dependencies**: Google Fonts stylesheet for Instrument Sans, Geist and Geist Mono. No runtime library or framework.

**Storage**: Browser `localStorage` for session, settings, edited users and replay progress. Writing text stays in page memory and is never stored.

**Testing**: Existing Playwright-core 1.66.0 harness in `/tmp/pwtest` with Chromium. Add a layout check for LR-01 to LR-08 and re-run the existing functional, responsive, accessibility, contrast, copy and static checks.

**Target Platform**: Modern desktop and mobile browsers, opened from a local `file://` URL.

**Project Type**: Single-page front-end prototype.

**Performance Goals**: Local render with no spinner. Layout changes use CSS only; the table helper runs on rendered tables and does not add network work.

**Constraints**: Preserve every existing screen, role, action, dialog, validation rule and business rule. Keep one self-contained HTML file. Keep WCAG 2.2 AA contrast, focus behavior and reduced motion. Phone controls at least 44px; desktop controls at least 24px.

**Scale/Scope**: 15 pages plus system states, 3 roles, 6 demo users, 4 courses, 4 assignments, 5 integrity cases, 3 replay sessions, 12 audit events. Eight layout problems LR-01 to LR-08.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Result |
|---|---|---|
| I. Preserve Existing Behavior | No feature, route, role, dialog, validation or business rule is removed or changed. | PASS |
| II. Single-File Self-Contained Prototype | Changes stay in `provenance/src/` and rebuild one HTML file. No new service or dependency. | PASS |
| III. Design System Fidelity | Use existing tokens, fonts, palette, sidebar, drawer and breakpoints. Only documented layout changes alter breakpoint behavior. | PASS |
| IV. Accessibility WCAG 2.2 AA | Stacked tables keep table semantics and labels; phone targets reach 44px; focus, contrast and reduced motion stay. | PASS |
| V. Responsive Verification | Check 375, 768, 1024, 1440 and 667×375 landscape. No horizontal page overflow. | PASS |
| VI. Evidence-Based Layout Changes | Each change maps to LR-01 to LR-08 and gets a screenshot or DOM measurement. | PASS |

No violations. Complexity tracking is not needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-responsive-layout-improvement/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── layout-contract.md
├── checklists/
│   └── requirements.md
└── spec.md
```

### Source Code (repository root)

```text
provenance/
├── src/
│   ├── head.html                 # document head and font link
│   ├── style.css                 # design tokens, components, responsive rules
│   ├── body-markup.html          # shell, top bar, search, dialogs root
│   └── js/
│       ├── 01-core.js            # helpers, icons, storage
│       ├── 02-data.js            # demo data and seed state
│       ├── 03-overlays.js        # dialogs, popovers, drawer, search, toasts
│       ├── 04a-templates.js      # overview, courses, assignments
│       ├── 04b-templates.js      # writing, integrity, users, audit
│       ├── 04c-templates.js      # coding, sessions, replay, reports, activity, settings, system states
│       ├── 05a-actions.js        # filters, writing, replay player actions
│       ├── 05b-dialogs.js        # dialog builders and handlers
│       └── 06-app.js             # shell, routing, boot
├── outputs/
│   └── provenance-prototype.html # built single-file deliverable
├── backup/
│   └── 2026-12-17-layout-redesign/ # pre-change backup, untouched
└── layout-review.md              # problem list LR-01 to LR-08
```

**Structure Decision**: Keep the existing source-part build. Edit `provenance/src/style.css`, `provenance/src/js/04b-templates.js` and `provenance/src/js/06-app.js` (plus small helper calls where needed), then rebuild `provenance/outputs/provenance-prototype.html` with the existing rebuild script. Do not edit the built HTML directly.

## Phase 0: Research

See [research.md](./research.md). Decisions cover stacked table markup and semantics, sticky action columns, the 980px Writing/Replay breakpoint, phone toolbar and target sizes, compact sign-in, search placeholder and Coding lab rail width.

## Phase 1: Design

- Data model: [data-model.md](./data-model.md). No entity changes.
- Layout contract: [contracts/layout-contract.md](./contracts/layout-contract.md). Breakpoints, table behavior, target sizes, copy and verification selectors.
- Validation guide: [quickstart.md](./quickstart.md). Rebuild, layout checks and existing suites.

## Post-Design Constitution Check

| Principle | Re-check | Result |
|---|---|---|
| I. Preserve Existing Behavior | Layout-only CSS, table labelling and copy; no logic changes. | PASS |
| II. Single-File Self-Contained Prototype | No new dependency or service. | PASS |
| III. Design System Fidelity | Existing tokens and brand; documented breakpoint and rail changes only. | PASS |
| IV. Accessibility WCAG 2.2 AA | Explicit table roles, labels, 44px phone targets, unchanged focus and contrast. | PASS |
| V. Responsive Verification | Quickstart covers 375, 768, 1024, 1440 and landscape. | PASS |
| VI. Evidence-Based Layout Changes | Each LR item has a measurable check. | PASS |

## Complexity Tracking

No violations.
