# Layout Review — Current Prototype

- **Date:** 2026-12-17
- **Artifact reviewed:** `provenance/outputs/provenance-prototype.html` (backup in `provenance/backup/2026-12-17-layout-redesign/`)
- **Widths reviewed:** 1440px desktop, 1024px small desktop, 768px tablet, 375px phone
- **Method:** Headless Chromium screenshots and DOM measurements. No features or business logic were changed during this review.

## Problems found

| ID | Area | Problem | Evidence | Proposed layout fix |
|---|---|---|---|---|
| LR-01 | Responsiveness / accessibility | On phones, every data table scrolls sideways inside its card. Status chips and row actions are clipped, so people must scroll to see the main action. | At 375px: Users table scrollWidth 702 vs client 315; Assignments 856 vs 315; Integrity 705 vs 315; Audit 679 vs 315. "View user", "Open case", "View event" and status chips start off screen. | At ≤620px, show each table row as a stacked card with a visible label for each value. Keep the table markup and headers for assistive technology. Hide the "Scroll sideways" hint when rows are stacked. |
| LR-02 | Responsiveness | On tablets, tables still clip the action column. The "Scroll sideways" hint is present, but the primary row action is cut off. | At 768px: Users table scrollWidth 742 vs client 700; Audit 727 vs 700; Integrity 753 vs 700. The "View user" button is cut at the right edge. | At 621–940px, keep horizontal scrolling for the data columns but make the last action column sticky on the right with a surface background and a left divider. |
| LR-03 | Visual hierarchy / consistency | At 1024px, the Writing workspace puts the advisory signal, timeline and explanation below the editor and assignment details. The page copy says the signal is "beside the editor", but it is far below it. | At 1024px: editor column bottom 1246px; side column top 1270px. The side column starts after the assignment details. | Move the two-column Writing workspace and Replay player layout to start at 980px. Use a 280px side column at 980–1079px and 320px at 1080px and wider. Update the Writing description so it does not promise "beside" below 980px. |
| LR-04 | Spacing / accessibility | On phones, the Writing toolbar wraps 6 buttons on the first row and 1 button (Redo) on the second row. Toolbar buttons and the draft title input are 40px high, below the 44px phone target. | At 375px: toolbar shows 6 + 1 wrap; draft title input height 40px; toolbar icon buttons 40px. | At ≤620px, use a balanced 4-column toolbar grid with 44px buttons (4 + 3 rows). Set the draft title input to 44px minimum height. |
| LR-05 | Accessibility | On phones, Coding lab file buttons and Replay player step buttons are 40px high, below the 44px phone target. | At 375px: `index.html`, `styles.css`, `app.js` buttons are 40px high; "Go to step …" buttons are 40px high. | Set a 44px minimum height for file buttons and replay step buttons at ≤620px. |
| LR-06 | Visual hierarchy / spacing | On phones, the sign-in brand block is 236px tall. The form starts at 252px and the third demo account falls below the 812px viewport. | At 375×812: brand block height 236px; card top 252px; first demo account top 637px; third demo account is below the fold. | Compact the phone brand block: smaller padding, tighter gaps and smaller statement type. Keep the logo, statement and copy. Move the form and all three demo accounts higher. |
| LR-07 | Consistency / responsiveness | At 768px, the top bar search placeholder is clipped: "Search courses, people, w". | At 768px the search field is 240px wide; the placeholder is cut. | Use a short placeholder ("Search") at ≤940px, or shorten the placeholder everywhere. Keep the accessible label "Search Provenance". |
| LR-08 | Consistency / spacing | The Coding lab project selector clips the project name at 1024px and 1440px. | Screenshots show "Reading response format" instead of "Reading response formatter". | Widen the Coding lab file rail: 260px at 941–1239px and 280px at 1240px and wider. Keep the code and preview columns usable. |

## Constraints for the layout change

- Keep every existing screen, role, action, dialog, storage rule and business rule.
- Keep the current visual brand: Instrument Sans, Geist, Geist Mono, ink/amber/crimson palette, 258px desktop sidebar, 268px mobile drawer, 620/940/980/1080/1240 breakpoints.
- Do not add new features, data, routes or services.
- Keep WCAG 2.2 AA contrast, focus behavior, reduced motion and 44px phone targets.
- Update `DESIGN.md` and `UIUX.md` to match the new layout and state the problem each change solves.

## Status (2026-12-18)

- LR-01 to LR-08 from this review are implemented in the current build.
- `UIUX.md` §15 is the current list of layout changes (LR-01 to LR-13).
- The replay side-column proposal in LR-03 is superseded by LR-11 and LR-13: the replay player is now a full-page two-pane player with the controls inside the instructor pane.
- This file stays the 2026-12-17 review of the backup artifact. The live prototype is `provenance/outputs/provenance-prototype.html`, built from `provenance/src/`.

## Status (2026-12-20)

- A phone and tablet placement pass (LR-19 in `UIUX.md` §15) is in the current build. Phone: one-row term bar, list rows stack their chips and full-width buttons under the text, and the Coding lab shows the editor before the project and files rail. Tablet: page heading and actions share one row, table cells use 12px side padding, the first column keeps a 210px minimum width, the fixed action column uses tighter padding, and card headings wrap.
- The layout contract in `specs/001-responsive-layout-improvement/contracts/layout-contract.md` still holds. `specs/` stays the historical record and is not edited.
