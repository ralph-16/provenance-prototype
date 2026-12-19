# Tasks: Responsive Layout Improvement

**Input**: Design documents from `/specs/001-responsive-layout-improvement/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/layout-contract.md, quickstart.md

**Tests**: Verification tasks are included because the request requires checking every original feature and each listed problem. No new test framework is added; the existing Playwright harness in `/tmp/pwtest` is used.

**Organization**: Tasks are grouped by user story. Each story maps to the spec and the layout review problems LR-01 to LR-08.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1 to US7)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the source, backup and test harness before editing.

- [X] T001 Verify the pre-change backup in `provenance/backup/2026-12-17-layout-redesign/` and the source parts in `provenance/src/` are present and unchanged.
- [X] T002 Confirm the existing rebuild script `/tmp/pwtest/rebuild.sh` and the Playwright harness in `/tmp/pwtest/` are available.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Add the layout-only table helper that US1 and US3 depend on.

- [X] T003 Add `enhanceTables(root)` in `provenance/src/js/06-app.js`. It sets table, rowgroup, row, columnheader and cell roles, sets `data-label` on each body cell from the column header, and adds `has-actions` when the last header is "Actions". It must not change data or business logic.
- [X] T004 Wire `enhanceTables` after page render, dialog open and filter updates in `provenance/src/js/06-app.js`, `provenance/src/js/03-overlays.js` and `provenance/src/js/05a-actions.js`.

**Checkpoint**: Every data table has labels and roles before the responsive CSS changes.

---

## Phase 3: User Story 1 - Read and act on tables on a phone (Priority: P1) 🎯 MVP

**Goal**: At 620px and narrower, each table row is a labelled card with a visible action and no sideways scrolling.

**Independent Test**: Open Users and roles, My assignments, Integrity review, Audit log, Coding sessions, Reports, course detail submissions and Role settings at 375px. No table scrolls sideways; every row shows labels and actions.

- [X] T005 [US1] Add phone stacked table CSS in `provenance/src/style.css` at `max-width: 620px`: `.table-wrap` no horizontal scroll, `.data-table` block layout, visually hidden `thead`, card-style `tbody tr`, `td::before` label from `data-label`, full-width action buttons, and `.table-hint` hidden.
- [X] T006 [US1] Verify stacked tables at 375px for all list pages and dialogs, including empty states and focus order, using `/tmp/pwtest/layout-check.js`.

**Checkpoint**: LR-01 is fixed and US1 is independently testable.

---

## Phase 4: User Story 2 - Use writing, coding and replay controls on a phone (Priority: P1)

**Goal**: At 620px and narrower, the Writing toolbar is balanced 4 + 3, and Writing title, Coding file and Replay step controls are at least 44px high.

**Independent Test**: Open Writing workspace, Coding lab and Replay player at 375px and measure the toolbar rows and control heights.

- [X] T007 [US2] Add phone Writing toolbar and title CSS in `provenance/src/style.css`: 4-column grid, 44px toolbar buttons, 44px minimum draft title field.
- [X] T008 [US2] Add phone Coding file and Replay step CSS in `provenance/src/style.css`: 44px minimum `.lab-file` and a late phone override for `.replay-step-list.is-stacked .replay-step-chip`.
- [X] T009 [US2] Verify Writing toolbar rows, title field, Coding file buttons and Replay step buttons at 375px using `/tmp/pwtest/layout-check.js`.

**Checkpoint**: LR-04 and LR-05 are fixed and US2 is independently testable.

---

## Phase 5: User Story 3 - Keep row actions and search readable on a tablet (Priority: P1)

**Goal**: At 621–940px, tables with actions keep the action column visible, and the search placeholder is not clipped.

**Independent Test**: Open Users and roles, Audit log and Integrity review at 768px. Scroll the table and check the action column and search placeholder.

- [X] T010 [US3] Add tablet sticky action column CSS in `provenance/src/style.css` at `621px` to `940px` for `.data-table.has-actions`: sticky last header and cell, surface background, left divider, correct z-index and hover background.
- [X] T011 [US3] Add `syncSearchPlaceholder()` in `provenance/src/js/06-app.js` and call it on boot and resize. Set "Search" at `max-width: 940px` and "Search courses, people, work" above 940px. Keep the accessible label "Search Provenance".
- [X] T012 [US3] Verify sticky action column and search placeholder at 768px and 1440px using `/tmp/pwtest/layout-check.js`.

**Checkpoint**: LR-02 and LR-07 are fixed and US3 is independently testable.

---

## Phase 6: User Story 4 - See the advisory signal beside the editor at 1024px (Priority: P2)

**Goal**: At 980px and wider, Writing and Replay are two-column; the side column is 280px at 980–1079px and 320px at 1080px and wider. Copy is accurate below 980px.

**Independent Test**: Open Writing workspace and Replay player at 1024px and 1440px. Check side column position and width. Open at 768px and check the copy.

- [X] T013 [US4] Update `provenance/src/style.css`: set `--writing-side-width` to 280px by default and 320px at 1080px, update `--breakpoint-writing` to 980px, move `.writing-layout` and `.replay-player-layout` grid rules to `min-width: 980px` with 16px gap, and keep 24px gap at 1080px.
- [X] T014 [P] [US4] Update both Writing workspace descriptions in `provenance/src/js/04b-templates.js` to "The advisory signal is simulated and advisory."
- [X] T015 [US4] Verify Writing and Replay side column position at 1024px, side width at 1440px, and stacked layout below 980px using `/tmp/pwtest/layout-check.js`.

**Checkpoint**: LR-03 is fixed and US4 is independently testable.

---

## Phase 7: User Story 5 - Reach the sign-in form and demo accounts sooner on a phone (Priority: P2)

**Goal**: At 375×812, all three demo account buttons are fully visible without scrolling, and the brand content stays.

**Independent Test**: Open the sign-in page at 375×812 and check the brand block and demo buttons.

- [X] T016 [US5] Add compact phone sign-in CSS in `provenance/src/style.css` at `max-width: 620px`: smaller brand padding, gap, statement size, copy spacing, main padding, form gap and divider margin.
- [X] T017 [US5] Verify all three demo account buttons are fully visible at 375×812 and the desktop two-column sign-in layout is unchanged using `/tmp/pwtest/layout-check.js`.

**Checkpoint**: LR-06 is fixed and US5 is independently testable.

---

## Phase 8: User Story 6 - Read the full project name in Coding lab (Priority: P2)

**Goal**: At 1024px and 1440px, the Coding lab project selector shows "Reading response formatter".

**Independent Test**: Open Coding lab at 1024px and 1440px and check the project selector.

- [X] T018 [US6] Update `provenance/src/style.css`: Coding lab file rail 260px at 941–1239px and 280px at 1240px and wider.
- [X] T019 [US6] Verify the full project name is visible at 1024px and 1440px and the code and preview remain usable using `/tmp/pwtest/layout-check.js`.

**Checkpoint**: LR-08 is fixed and US6 is independently testable.

---

## Phase 9: User Story 7 - Keep every existing feature and rule (Priority: P1)

**Goal**: Every existing screen, role, action, dialog, validation rule, storage rule and business rule still works.

**Independent Test**: Rebuild the HTML and run all existing suites plus a page-by-page feature check.

- [X] T020 [US7] Rebuild `provenance/outputs/provenance-prototype.html` with `/tmp/pwtest/rebuild.sh` and confirm the backup in `provenance/backup/2026-12-17-layout-redesign/` is untouched.
- [X] T021 [US7] Run the existing suites in `/tmp/pwtest`: `admin-test.js`, `instructor-test.js`, `student-test.js`, `consent-storage-test.js`, `responsive-test.js`, `a11y-dialog-test.js`, `misc-test.js`, `static-checks.js`, `contrast-audit.js`, `copy-audit.js` and `dupids.js`. Record pass/fail counts.
- [X] T022 [US7] Verify all 15 pages, system states and main dialogs still work at desktop and mobile widths, and confirm no feature, route, role, data or business rule was removed or added.

**Checkpoint**: US7 passes and no regression is present.

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Complete layout verification, visual review and documentation alignment.

- [X] T023 Create `/tmp/pwtest/layout-check.js` covering LR-01 to LR-08 and SC-001 to SC-008, run it, and save screenshots to `/tmp/layout-review/after/`.
- [X] T024 Review the screenshots at 375, 768, 1024, 1440 and 667×375 landscape. Fix any visual defect found in `provenance/src/style.css` or templates, rebuild, and re-run the layout check.
- [X] T025 Verify `DESIGN.md` and `UIUX.md` match the final layout and state the problem solved for each layout change.
- [X] T026 Run the Spec Kit converge step. If it appends tasks, implement them, rebuild, re-run checks, and repeat converge until it reports Converged.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup. Blocks US1 and US3.
- **US1 (Phase 3)**: Depends on Foundational.
- **US2 (Phase 4)**: Depends on Foundational; independent of US1.
- **US3 (Phase 5)**: Depends on Foundational.
- **US4 (Phase 6)**: Depends on Foundational; independent of US1–US3.
- **US5 (Phase 7)**: Depends on Foundational; independent.
- **US6 (Phase 8)**: Depends on Foundational; independent.
- **US7 (Phase 9)**: Depends on all layout stories.
- **Polish (Phase 10)**: Depends on US7.

### User Story Dependencies

- **US1 (P1)**: Needs the table helper from Phase 2.
- **US2 (P1)**: No dependency on other stories.
- **US3 (P1)**: Needs the table helper from Phase 2.
- **US4 (P2)**: No dependency on other stories.
- **US5 (P2)**: No dependency on other stories.
- **US6 (P2)**: No dependency on other stories.
- **US7 (P1)**: Needs all layout stories complete.

### Parallel Opportunities

- T014 (Writing copy in `04b-templates.js`) can run in parallel with T013 (CSS) because they touch different files.
- US2, US4, US5 and US6 CSS tasks touch the same `style.css`, so run them sequentially to avoid conflicts.
- Verification tasks T006, T009, T012, T015, T017 and T019 can share the layout check script and run after the related CSS task.

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2.
2. Complete US1 (stacked phone tables) and verify at 375px.
3. Complete US2 and US3 to finish the P1 phone and tablet layout fixes.
4. Complete US4, US5 and US6 for the P2 fixes.
5. Complete US7 and Phase 10 verification.

### Incremental Delivery

1. Table helper → US1 stacked tables → verify.
2. US2 phone controls → verify.
3. US3 tablet action column and search placeholder → verify.
4. US4 Writing/Replay breakpoint and copy → verify.
5. US5 sign-in brand → verify.
6. US6 Coding lab rail → verify.
7. US7 rebuild and existing suites → verify.
8. Layout check, screenshots, docs and converge.

---

## Notes

- [P] tasks touch different files and have no incomplete dependencies.
- All CSS edits are in `provenance/src/style.css`; all layout helper edits are in `provenance/src/js/06-app.js`; the copy edit is in `provenance/src/js/04b-templates.js`.
- Do not edit `provenance/outputs/provenance-prototype.html` directly. Rebuild it from `provenance/src/`.
- Do not modify the backup in `provenance/backup/2026-12-17-layout-redesign/`.
- Do not add features, routes, roles, data, services or business rules.
