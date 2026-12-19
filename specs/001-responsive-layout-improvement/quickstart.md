# Quickstart: Responsive Layout Improvement

**Feature**: [spec.md](./spec.md)
**Date**: 2026-12-17

## Prerequisites

- Project root: `/home/gian/Desktop/School/3rd Year/2nd Semester/Capstone 1/capstone-ui-ux`
- Existing Playwright harness: `/tmp/pwtest` with Playwright-core 1.66.0 and Chromium at `/home/gian/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome`
- Source parts: `provenance/src/`
- Built deliverable: `provenance/outputs/provenance-prototype.html`
- Pre-change backup: `provenance/backup/2026-12-17-layout-redesign/` (do not modify)

## Build

```bash
cd "/home/gian/Desktop/School/3rd Year/2nd Semester/Capstone 1/capstone-ui-ux"
/tmp/pwtest/rebuild.sh
```

Expected: `provenance/outputs/provenance-prototype.html` is rebuilt from `provenance/src/`.

## Layout verification

Run the layout check script (created during implementation in `/tmp/pwtest/layout-check.js`):

```bash
cd /tmp/pwtest
node layout-check.js
```

Expected checks:

1. **LR-01 / SC-001**: At 375px, no `.table-wrap` scrolls horizontally; no status chip or row action is clipped; stacked cards show labels.
2. **LR-02 / SC-005**: At 768px, the last action column stays visible while the table scrolls; the search placeholder reads "Search".
3. **LR-03 / SC-006**: At 1024px, the Writing side column starts beside the editor card and the Replay step list starts beside the player.
4. **LR-04 / SC-003**: At 375px, the Writing toolbar shows 4 + 3 buttons and the title field is at least 44px high.
5. **LR-05 / SC-002**: At 375px, Coding file buttons and Replay step buttons are at least 44px high.
6. **LR-06 / SC-004**: At 375×812, all three demo account buttons are fully visible without scrolling.
7. **LR-07 / SC-005**: At 768px, the search placeholder is "Search"; at 1440px it is "Search courses, people, work".
8. **LR-08 / SC-007**: At 1024px and 1440px, the Coding lab project selector shows the full project name.
9. **SC-008**: No page overflows horizontally at 375, 768, 1024, 1440 or 667×375 landscape.

Screenshots are written to `/tmp/layout-review/after/` for visual review.

## Existing functional checks

Run the existing suites in `/tmp/pwtest`:

```bash
cd /tmp/pwtest
node admin-test.js
node instructor-test.js
node student-test.js
node consent-storage-test.js
node responsive-test.js
node a11y-dialog-test.js
node misc-test.js
node static-checks.js
node contrast-audit.js
node copy-audit.js
node dupids.js
```

Expected: all suites pass. Contrast has 0 violations. Copy audit passes. No duplicate IDs.

## Manual visual check

Open `provenance/outputs/provenance-prototype.html` in a browser and check:

- 375×812: Sign in, Users and roles, My assignments, Writing workspace, Coding lab, Replay player.
- 768×1024: Users and roles, Audit log, Integrity review.
- 1024×900: Writing workspace, Replay player, Coding lab.
- 1440×900: Overview, Writing workspace, Coding lab.
- 667×375 landscape: no horizontal overflow.

## Documentation check

- `DESIGN.md` describes the design system and technical design, including each layout change and the problem it solves.
- `UIUX.md` describes flows, screen layouts, responsive behavior and accessibility, including each layout change and the problem it solves.
