# Research: Responsive Layout Improvement

**Date**: 2026-12-17
**Feature**: [spec.md](./spec.md)

## Decision 1: Stacked phone tables with preserved semantics

- **Decision**: At 620px and narrower, render each data table row as a card. Add a visible label before each value from the column header. Keep the table, header row and cell roles for assistive technology. Hide the "Scroll sideways" hint in stacked mode.
- **Rationale**: The current tables scroll sideways at 375px (Users 702 vs 315; Assignments 856 vs 315) and clip status chips and actions. Stacked cards show every value and the action without sideways scrolling. Explicit roles keep table semantics when CSS changes display.
- **Implementation**: Add a small layout helper `enhanceTables(root)` that reads each table's header text, sets `role="table"`, `role="rowgroup"`, `role="row"`, `role="columnheader"` and `role="cell"`, and sets `data-label` on each cell. Add `has-actions` when the last header is "Actions". Call the helper after page render, dialog open and filter updates. CSS uses `td::before { content: attr(data-label); }`.
- **Alternatives considered**: (a) Keep horizontal scroll and add a scroll hint. Rejected because the action is still hidden. (b) Duplicate each table as a card list. Rejected because it doubles markup and risks drift. (c) CSS-only labels without roles. Rejected because changing table display can drop semantics in some screen readers.

## Decision 2: Sticky action column on tablets

- **Decision**: At 621–940px, keep horizontal scrolling for data columns and make the last action column sticky on the right with a surface background and a left divider. Apply only to tables with an action column (`has-actions`).
- **Rationale**: At 768px, Users (742 vs 700), Audit (727 vs 700) and Integrity (753 vs 700) clip the action button. A sticky action column keeps the primary row action visible while the data scrolls.
- **Implementation**: `.data-table.has-actions th:last-child, .data-table.has-actions td:last-child { position: sticky; right: 0; background: var(--color-surface); box-shadow: -1px 0 0 var(--color-border); }`. Header cell gets `z-index: 2`; body cell gets `z-index: 1`; hover row keeps the sticky cell background in sync. Do not apply to the Role settings table, whose last column is text.
- **Alternatives considered**: (a) Reduce table font and padding to fit 768px. Rejected because long content still overflows and text becomes harder to read. (b) Stack rows at 768px. Rejected because tablet has enough width for a table and the spec keeps tablet as a table.

## Decision 3: Two-column Writing and Replay from 980px

- **Decision**: Start the Writing workspace and Replay player two-column layout at 980px. Use a 280px side column at 980–1079px and 320px at 1080px and wider. Keep the side column stacked below 980px. Change the Writing description so it does not promise "beside" below 980px.
- **Rationale**: At 1024px the side column starts at 1270px, below the editor and assignment details (editor bottom 1246px). The advisory signal is hidden during writing and the copy is inaccurate. At 1024px the content area is 718px; a 280px side column leaves 422px for the editor, which fits the 7-button toolbar and readable text.
- **Implementation**: Set `--writing-side-width: 280px` by default and override to 320px at 1080px. Move the `.writing-layout` and `.replay-player-layout` grid rules to `@media (min-width: 980px)` with 16px gap; keep 24px gap at 1080px. Update the two Writing descriptions to "The advisory signal is simulated and advisory."
- **Alternatives considered**: (a) Keep 1080px and only fix the copy. Rejected because the signal stays far below the editor at 1024px. (b) Start at 941px. Rejected because the editor becomes too narrow at 941–979px. (c) Move only the signal card above the editor below 1080px. Rejected because it separates the signal from the timeline and explanation and changes reading order.

## Decision 4: Balanced phone Writing toolbar and 44px targets

- **Decision**: At 620px and narrower, use a 4-column grid for the 7 toolbar buttons (4 + 3 rows), each 44px high. Set the draft title field to at least 44px. Set Coding lab file buttons and Replay player step buttons to at least 44px.
- **Rationale**: The current toolbar wraps 6 + 1, leaving Redo alone. The title field, file buttons and replay step buttons measure 40px at 375px, below the 44px phone target. The replay step override at the end of the stylesheet resets the phone height to 40px.
- **Implementation**: Phone media query sets `.editor-toolbar { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }` and `.editor-toolbar .icon-btn { width: 100%; height: 44px; }`. Set `.writing-title-input { min-height: 44px; }`, `.lab-file { min-height: 44px; }`, and a late phone override for `.replay-step-list.is-stacked .replay-step-chip { min-height: 44px; }`.
- **Alternatives considered**: (a) Make the toolbar horizontally scrollable. Rejected because hidden actions are harder to find. (b) Keep 6 + 1 and only enlarge buttons. Rejected because the lonely Redo button remains a visual defect.

## Decision 5: Compact phone sign-in brand block

- **Decision**: At 620px and narrower, reduce the sign-in brand padding, gap, statement size and copy spacing so all three demo account buttons fit at 375×812. Keep the logo, statement and explanatory copy.
- **Rationale**: The brand block is 236px tall; the card starts at 252px; the third demo account falls below the 812px viewport. The demo buttons are the fastest entry to the prototype.
- **Implementation**: Phone media query sets `.signin-brand { padding: 12px 16px; gap: 8px; }`, `.signin-statement { font-size: 24px; line-height: 1.15; }`, `.signin-brand-copy { margin-top: 6px; font-size: 13px; line-height: 1.45; }`, `.signin-main { padding: 12px 16px; }`, `.signin-form { margin-top: 12px; gap: 12px; }`, `.divider { margin: 16px 0; }`.
- **Alternatives considered**: (a) Hide the explanatory copy. Rejected because it explains the demo and advisory rule. (b) Hide the statement. Rejected because it is the brand line. (c) Make the demo buttons shorter. Rejected because phone targets must stay at least 44px.

## Decision 6: Short tablet search placeholder

- **Decision**: At 940px and narrower, set the search placeholder to "Search". At 941px and wider, keep "Search courses, people, work". Keep the accessible label "Search Provenance".
- **Rationale**: At 768px the search field is 240px wide and the long placeholder clips to "Search courses, people, w".
- **Implementation**: Add `syncSearchPlaceholder()` in `06-app.js`, called on boot and on resize. It reads `window.matchMedia('(max-width: 940px)')` and sets the placeholder. The label in `body-markup.html` stays unchanged.
- **Alternatives considered**: (a) Shorten the placeholder everywhere. Rejected because the desktop hint is useful. (b) Widen the search field at 768px. Rejected because it squeezes the page title and actions.

## Decision 7: Wider Coding lab file rail

- **Decision**: Set the Coding lab file rail to 260px at 941–1239px and 280px at 1240px and wider.
- **Rationale**: The project selector clips "Reading response formatter" to "Reading response format" at 1024px and 1440px. The select sits inside the rail card, so the rail must grow.
- **Implementation**: Change the 941–1239px `.lab-layout` first column from 240px to 260px. Change the 1240px `.lab-layout` and `.lab-layout.has-preview` first column from 240px to 280px.
- **Alternatives considered**: (a) Reduce the select font size. Rejected because it breaks the type scale. (b) Move the project selector above the layout. Rejected because it changes the page structure more than needed.

## Decision 8: Verification approach

- **Decision**: Add a layout check script in the existing Playwright harness and re-run all existing suites.
- **Rationale**: The existing suites cover features, storage, accessibility, contrast, copy and static rules. A focused layout check proves LR-01 to LR-08 with DOM measurements and screenshots.
- **Checks**: 375px table scroll widths and clipped elements; 375px control heights; 375px toolbar row count; 375×812 demo button visibility; 768px sticky action column and search placeholder; 1024px Writing/Replay side column position; 1024/1440 Coding project selector text; no horizontal page overflow at 375, 768, 1024, 1440 and 667×375.
- **Alternatives considered**: Rely only on screenshots. Rejected because measurements give clear pass/fail values.
