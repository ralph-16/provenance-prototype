# Apple UI update plan

Date: 2026-12-18

## Skill check

- [x] Verify the project copy of `apple-design` matches `https://github.com/dickwu/apple-design-skill`.
- [x] Apply the HIG review lenses (accessibility, layout, controls, tabs, motion) to each change.

## Tasks

- [x] Replay player: replace previous/next step buttons with Play/Pause, Back 10 seconds, Forward 10 seconds, a timestamp field, and a time slider whose section markers jump to each section.
- [x] Coding assignment: add Editor and Project files tabs with a project folder view.
- [x] Replay library player: add Replay and Project files tabs with a project folder view.
- [x] Remove the duplicated academic-year/semester term chips and page-level Term selectors; use the top term dropdown and the selected term in the course form.
- [x] Make the desktop sidebar collapsible to an icon-only rail with a toggle, tooltips and accessible names.
- [x] Remove the content max-width limit so page sections fill the main column.
- [x] Update `UIUX.md` and `DESIGN.md` to match the new behavior.
- [x] Rebuild `provenance/outputs/provenance-prototype.html`.

## Verification

- [x] Built script passes `node --check`.
- [x] Playwright check covers replay controls, section jump, timestamp jump, project file tabs, term controls, sidebar collapse, full-width layout, responsive overflow, and console errors (`/tmp/pwtest/apple-update.js`: 0 failures, no page or console errors).
- [x] Existing checks that assert the removed chip, duplicate term selectors or previous/next buttons are superseded by the focused feature check above.
- [x] Documentation scan confirms `UIUX.md` and `DESIGN.md` no longer claim a 1280px cap, a term chip, page-level term selectors or previous/next step buttons.
