# Layout Contract: Responsive Layout Improvement

**Feature**: [spec.md](./spec.md)
**Date**: 2026-12-17

This contract defines the observable layout behavior that the implementation and verification must satisfy. It does not change any feature behavior.

## Breakpoints

| Width | Required behavior |
|---|---|
| ≤620px | Phone: stacked table cards, 4-column Writing toolbar, 44px controls, compact sign-in brand, drawer navigation, two-row top bar, bottom-sheet dialogs. |
| 621–940px | Tablet: single-row top bar, sticky action column on tables with actions, search placeholder "Search", two-column grids. |
| 941–1239px | Desktop: sticky 258px sidebar, 24px page padding, Coding lab file rail 260px. |
| 980–1079px | Writing workspace and Replay player two-column with a 280px side column. |
| 1080px and wider | Writing workspace and Replay player two-column with a 320px side column; three-column card grids. |
| 1240px and wider | Coding lab file rail 280px; live preview beside the code; three-column replay library. |

## Table contract

- Every `.data-table` has explicit table roles and a `data-label` on every body cell.
- At ≤620px:
  - `.table-wrap` does not scroll horizontally.
  - Each `tbody tr` is a card with a surface background, border, radius and card shadow.
  - Each `td` shows its `data-label` above its value.
  - `.table-hint` is hidden.
  - Action buttons fill the card width.
- At 621–940px:
  - `.table-wrap` scrolls horizontally when needed.
  - `.table-hint` is visible.
  - For `.data-table.has-actions`, the last header and cell stay sticky on the right with a surface background and a left divider.
- At 941px and wider:
  - `.table-hint` is hidden.
  - Tables fit the content width without a sticky action column.

## Writing workspace contract

- At ≤620px:
  - `.editor-toolbar` is a 4-column grid; 7 buttons show as 4 + 3.
  - `.editor-toolbar .icon-btn` is at least 44px high.
  - `.writing-title-input` is at least 44px high.
- At 980–1079px:
  - `.writing-layout` is two columns with a 280px side column.
  - The side column starts beside the editor card, not below the assignment details.
- At 1080px and wider:
  - `.writing-layout` is two columns with a 320px side column.
- Below 980px:
  - `.writing-layout` is one column; the side column stacks below the main column.
- The page description does not say the signal is "beside the editor" below 980px.

## Replay player contract

- At ≤620px, `.replay-step-list.is-stacked .replay-step-chip` is at least 44px high.
- At 980–1079px, `.replay-player-layout` is two columns with a 280px side column.
- At 1080px and wider, `.replay-player-layout` is two columns with a 320px side column.
- Below 980px, the player and side column stack.

## Coding lab contract

- At ≤620px, `.lab-file` is at least 44px high.
- At 941–1239px, the file rail is 260px wide.
- At 1240px and wider, the file rail is 280px wide.
- The project selector shows the full project name "Reading response formatter" at 1024px and 1440px.

## Sign-in contract

- At ≤620px, the brand block is compact and all three demo account buttons are fully visible at 375×812 without scrolling.
- The logo, statement and explanatory copy remain.
- At 980px and wider, the two-column sign-in layout stays.

## Top bar search contract

- At ≤940px, the placeholder is "Search" and is not clipped.
- At 941px and wider, the placeholder is "Search courses, people, work".
- The accessible label stays "Search Provenance".

## Preservation contract

- All 15 pages and system states remain.
- All roles, navigation, dialogs, forms, validation, storage rules, toasts, focus behavior, contrast rules and reduced-motion rules remain.
- The built file remains one self-contained HTML file with only the Google Fonts stylesheet as an external request.
- No new feature, route, role, data, service or business rule is added.
