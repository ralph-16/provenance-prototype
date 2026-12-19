# Feature Specification: Responsive Layout Improvement

**Feature Branch**: `001-responsive-layout-improvement`

**Created**: 2026-12-17

**Status**: Draft

**Input**: User request: "Improve the layout of this system using GitHub Spec Kit. Work out what the system does and who uses it from the project files. Review the current layout at desktop and mobile widths, list the problems, run constitution, specify and plan, rewrite DESIGN.md and UIUX.md, run tasks, implement and converge, then verify every original feature still works and each listed problem is fixed. Do not remove features, change business logic or add new features."

**Inputs reviewed**: `provenance/outputs/provenance-prototype.html`, `DESIGN.md`, `UIUX.md`, `provenance/layout-review.md`, and the pre-change backup in `provenance/backup/2026-12-17-layout-redesign/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Read and act on tables on a phone (Priority: P1)

An Administrator, Instructor or Student opens a list page on a phone. Each row shows its values and its main action without sideways scrolling. Status chips and action buttons are never cut off.

**Why this priority**: Tables are the main way people find users, assignments, cases, sessions and audit events. Clipped actions block the primary task on every phone.

**Independent Test**: Open Users and roles, Integrity review, Audit log, My assignments, Coding sessions, Reports, course detail submissions and Role settings at 375px. Each row shows all values with labels and a visible action. No table scrolls sideways.

**Acceptance Scenarios**:

1. **Given** a phone width of 375px, **When** the person opens Users and roles, **Then** each user row shows name, email, role, status, unit and a visible "View user" action as a labelled card.
2. **Given** a phone width of 375px, **When** the person opens My assignments, **Then** each assignment row shows course, due date, status, advisory state and a visible "View assignment" action without horizontal scrolling.
3. **Given** a phone width of 375px, **When** a table has no matching rows, **Then** the existing empty state and "Clear filters" action still show.
4. **Given** a screen reader, **When** the person reads a stacked table, **Then** the table headers and row values remain associated and the visual labels match the column names.

---

### User Story 2 - Use writing, coding and replay controls on a phone (Priority: P1)

A Student uses the Writing workspace, Coding lab and Replay player on a phone. Every control is easy to tap, and the writing toolbar is balanced instead of leaving one button alone on a second row.

**Why this priority**: These are core student tasks. Small targets and a broken toolbar slow or block writing, coding and replay.

**Independent Test**: Open Writing workspace, Coding lab and Replay player at 375px. Check the toolbar layout, title field, file buttons and step buttons.

**Acceptance Scenarios**:

1. **Given** a phone width of 375px, **When** the Student opens Writing workspace, **Then** the seven toolbar buttons form a balanced 4 + 3 grid and each button is at least 44px high.
2. **Given** a phone width of 375px, **When** the Student focuses the draft title field, **Then** the field is at least 44px high.
3. **Given** a phone width of 375px, **When** the Student opens Coding lab, **Then** each file button is at least 44px high.
4. **Given** a phone width of 375px, **When** the Student opens Replay player, **Then** each step button is at least 44px high.

---

### User Story 3 - Keep row actions and search readable on a tablet (Priority: P1)

A person uses a tablet at 768px. The main row action stays visible while the data columns scroll, and the top bar search placeholder is not cut off.

**Why this priority**: Tablet users currently lose the action column and see a clipped search hint.

**Independent Test**: Open Users and roles, Audit log and Integrity review at 768px. Check the action column and the search placeholder.

**Acceptance Scenarios**:

1. **Given** a tablet width of 768px, **When** the person scrolls a data table sideways, **Then** the last action column stays visible on the right with a clear divider.
2. **Given** a tablet width of 768px, **When** the person looks at the top bar search, **Then** the placeholder reads "Search" and is not clipped, while the accessible name stays "Search Provenance".
3. **Given** a desktop width of 1440px, **When** the person looks at the top bar search, **Then** the full placeholder "Search courses, people, work" still shows.

---

### User Story 4 - See the advisory signal beside the editor at 1024px (Priority: P2)

A Student works at 1024px. The advisory signal, drafting timeline and explanation sit beside the editor, not below the assignment details. The Replay player also shows its steps beside the player.

**Why this priority**: The signal is feedback for the writing task. Placing it far below the editor hides it during writing and contradicts the page description.

**Independent Test**: Open Writing workspace and Replay player at 1024px. Check that the side column starts beside the main column.

**Acceptance Scenarios**:

1. **Given** a width of 1024px, **When** the Student opens Writing workspace, **Then** the side column starts beside the editor card, not below the assignment details.
2. **Given** a width of 1024px, **When** the Student opens Replay player, **Then** the step list sits beside the player.
3. **Given** a width below 980px, **When** the Student opens Writing workspace, **Then** the side column stacks below the editor and the description does not promise that the signal is beside the editor.
4. **Given** a width of 1440px, **When** the Student opens Writing workspace, **Then** the side column is 320px wide and the editor remains readable.

---

### User Story 5 - Reach the sign-in form and demo accounts sooner on a phone (Priority: P2)

A person opens the sign-in page on a phone. The brand block is compact, so the form and all three demo account buttons are visible without scrolling.

**Why this priority**: The demo accounts are the fastest way into the prototype. A tall brand block pushes the third account below the fold.

**Independent Test**: Open the sign-in page at 375×812. Check the brand block height and the position of all three demo buttons.

**Acceptance Scenarios**:

1. **Given** a phone width of 375px and height of 812px, **When** the sign-in page loads, **Then** all three demo account buttons are fully visible without scrolling.
2. **Given** a phone width of 375px, **When** the sign-in page loads, **Then** the logo, statement and explanatory copy are still present.
3. **Given** a desktop width of 1440px, **When** the sign-in page loads, **Then** the two-column sign-in layout is unchanged.

---

### User Story 6 - Read the full project name in Coding lab (Priority: P2)

A Student opens Coding lab at 1024px or 1440px. The project selector shows the full project name instead of cutting it off.

**Why this priority**: The project name tells the Student which task is open. A clipped name causes doubt.

**Independent Test**: Open Coding lab at 1024px and 1440px. Check the project selector text.

**Acceptance Scenarios**:

1. **Given** a width of 1024px, **When** the Student opens Coding lab, **Then** "Reading response formatter" is fully visible in the project selector.
2. **Given** a width of 1440px, **When** the Student opens Coding lab, **Then** the project selector shows the full name and the code and preview remain usable.

---

### User Story 7 - Keep every existing feature and rule (Priority: P1)

Every role keeps every existing screen, action, dialog, validation rule, storage rule and business rule after the layout change.

**Why this priority**: The request forbids removing features, changing business logic or adding features.

**Independent Test**: Run the existing Administrator, Instructor, Student, consent/storage, responsive, accessibility, miscellaneous, static, contrast and copy checks. Confirm all original pages and dialogs still work.

**Acceptance Scenarios**:

1. **Given** any role, **When** the person signs in, **Then** the role sees the same navigation, data and access rules as before.
2. **Given** any existing dialog or form, **When** the person opens, edits, submits or cancels it, **Then** validation, focus handling, storage and toast messages behave as before.
3. **Given** the prototype file, **When** it is inspected, **Then** it remains one self-contained HTML file with no new services, routes, roles or data.

---

### Edge Cases

- A table has long names, long emails or long assignment titles on a 375px phone. Labels and values wrap without overflow.
- A filtered table has no results. The empty state and "Clear filters" action stay visible in stacked mode.
- A dialog opens from a stacked table row. Focus returns to the row action when the dialog closes.
- A person uses keyboard navigation at 375px. Focus order follows the visual order of the stacked rows.
- A person uses 200% text zoom or the largest system text size. Cards and labels do not overlap.
- A person uses reduced motion. Drawer, dialog and toast behavior stays usable.
- A person opens a page their role cannot use. The existing access-denied banner stays unchanged.
- Browser storage is blocked. The existing storage warning and status stay unchanged.
- A phone is in landscape at 667×375. The layout does not overflow horizontally.

## Requirements *(mandatory)*

### Functional Requirements

**Layout changes**

- **FR-001**: At 620px and narrower, data tables MUST show each row as a stacked card with a visible label for each value. The table MUST keep its header and row associations for assistive technology. The "Scroll sideways" hint MUST be hidden in stacked mode.
- **FR-002**: At 621–940px, data tables MUST keep horizontal scrolling for data columns and MUST keep the last action column visible on the right with a surface background and a left divider.
- **FR-003**: The Writing workspace and Replay player MUST use two columns from 980px. The side column MUST be 280px wide at 980–1079px and 320px wide at 1080px and wider. Below 980px the side column MUST stack below the main column.
- **FR-004**: The Writing workspace description MUST NOT say the signal is "beside the editor" when the layout is stacked below 980px.
- **FR-005**: At 620px and narrower, the Writing toolbar MUST use a balanced 4-column grid (4 buttons on the first row, 3 on the second) with buttons at least 44px high. The draft title field MUST be at least 44px high.
- **FR-006**: At 620px and narrower, Coding lab file buttons and Replay player step buttons MUST be at least 44px high.
- **FR-007**: At 620px and narrower, the sign-in brand block MUST be compact enough that all three demo account buttons are fully visible at 375×812 without scrolling. The logo, statement and explanatory copy MUST remain.
- **FR-008**: At 940px and narrower, the top bar search placeholder MUST read "Search" and MUST NOT clip. The accessible name MUST remain "Search Provenance". At 941px and wider, the placeholder MUST remain "Search courses, people, work".
- **FR-009**: The Coding lab file rail MUST be 260px wide at 941–1239px and 280px wide at 1240px and wider, so the full project name is visible in the project selector.

**Preserved screens and features**

- **FR-010**: All existing screens MUST remain: Sign in; Overview (Administrator, Instructor, Student); Courses / My courses; Assignments / My assignments; Writing workspace; Coding lab; Integrity review; Coding sessions; Replay library; Replay player; Reports; Users and roles; Audit log; Institution activity; My activity; Privacy and settings; Page not found; Unexpected error; access-denied state; session-not-found state.
- **FR-011**: Role-scoped navigation, the 258px desktop sidebar, the 268px mobile drawer, the access rule and the active-page marker MUST remain.
- **FR-012**: Sign-in MUST keep demo account buttons, email/password sign-in, show/hide password, inline error alerts and the two-column desktop layout.
- **FR-013**: Global search, notifications, the account menu, Role settings, Reset demo data, About this demo and Sign out MUST keep their current behavior.
- **FR-014**: Courses and assignments MUST keep their lists, filters, detail dialogs, create/edit forms, validation, monitor switch and monitor details.
- **FR-015**: The Writing workspace MUST keep the assignment selector, title field, editor toolbar, word count, Preview, Save draft, Submit, the 40-word rule, the advisory signal, "How signals work", drafting timeline, student explanation, assignment details and the rule that typed, pasted and copied text is never stored.
- **FR-016**: Coding lab MUST keep the project selector, file list, read-only editor, Run project, Terminal/Output/Problems tabs, live Desktop/Phone preview, task brief and snippet behavior.
- **FR-017**: Integrity review MUST keep its filters, case list, case dialog, advisory score, reasons, events, explanation, review decisions and the 10-character reviewer note rule.
- **FR-018**: Coding sessions MUST keep Start recording, Capture checkpoint, explanation markers, Finish, checkpoints dialog and session list.
- **FR-019**: Replay library and Replay player MUST keep filters, sorting, progress, play/pause, scrubbing, step jumps, captions, code view, save personal code copy and replay progress saving.
- **FR-020**: Reports, Institution activity, My activity, Users and roles, Audit log and Privacy and settings MUST keep their charts, summaries, filters, CSV exports, user add/edit/deactivate/reactivate, audit event dialog, consent switches, retention setting and storage status.
- **FR-021**: Dialogs, forms, validation, error summaries, focus trap and return, toasts, live regions, reduced motion, contrast rules and 44px phone targets MUST remain.
- **FR-022**: The prototype MUST remain one self-contained HTML file. No new features, routes, roles, data, services or business rules may be added.
- **FR-023**: `DESIGN.md` and `UIUX.md` MUST be rewritten from this specification and the plan. Each layout change MUST state the problem it solves.

### Key Entities

No data entities change. The layout uses the existing demo data: users, courses, assignments, submissions, writing drafts, integrity cases, coding sessions, replay sessions, notifications, audit events and privacy settings.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At 375px, no data table scrolls horizontally and no status chip or row action is clipped.
- **SC-002**: At 375px, all buttons, inputs, selects, file buttons and replay step buttons are at least 44×44px.
- **SC-003**: At 375px, the Writing toolbar shows 4 buttons on the first row and 3 on the second, and the draft title field is at least 44px high.
- **SC-004**: At 375×812, all three demo account buttons are fully visible without scrolling.
- **SC-005**: At 768px, the last action column stays visible while the data columns scroll, and the search placeholder reads "Search" without clipping.
- **SC-006**: At 1024px, the Writing side column starts beside the editor card, and the Replay step list starts beside the player.
- **SC-007**: At 1024px and 1440px, the Coding lab project selector shows the full project name "Reading response formatter".
- **SC-008**: No page overflows horizontally at 375px, 768px, 1024px, 1440px or 667×375 landscape.
- **SC-009**: All existing functional checks pass: Administrator, Instructor, Student, consent/storage, responsive, accessibility, miscellaneous, static, contrast, copy and duplicate-ID checks. Contrast has 0 violations.
- **SC-010**: All eight problems LR-01 to LR-08 in `provenance/layout-review.md` are verified fixed, and no existing feature is removed.

## Assumptions

- The prototype stays a front-end demonstration with fictional data in browser storage.
- The existing brand, fonts, colors, spacing scale and breakpoints stay, except the documented changes to the Writing/Replay two-column start, the Coding lab file rail and the phone sign-in brand block.
- Desktop controls stay 40px high (above the 24px minimum). Phone controls become at least 44px high.
- Existing tests that assert old layout behavior may be extended for the new layout, but no functional assertion may be weakened.
- No backend, real authentication, email, payments, analytics or new external service is added.
