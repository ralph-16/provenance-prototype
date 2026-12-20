# Build plan and handoff — current prototype

- **Updated:** 2026-12-20
- **From:** Planner
- **To:** Frontend Developer
- **Status:** current. Supersedes the original 2026-12-17 handoff; it now covers academic terms, assignment-type workspaces, course sections, Students and instructors / My students, and the full-page replay player.
- **Source files:** `UIUX.md` (behavior, layout, accessibility, copy, pages); `DESIGN.md` (visual and technical values). Where both name the same visual token and differ, `UIUX.md` wins.

## 1. Source map

| Build area | Governing source | Notes |
|---|---|---|
| Page inventory, routes, role access, standard layout | `UIUX.md` §2, §5.2, §5.5, §10 | Sixteen PG pages (PG-01 to PG-15 plus PG-03a) and system states. |
| App shell, sidebar, drawer, top bar, term bar, search, popovers | `UIUX.md` §5, §6, §8.2 | Term bar is hidden while the replay player is open. |
| Course sections and student rosters | `UIUX.md` §10.6, §11 | Students and instructors (Administrator), My students (Instructor), course cards and dialog rosters. |
| Administrator overview dashboard | `UIUX.md` §10.7 | KPI cards, advisory band and section bar charts, review state bars, queue, next actions and audit links. |
| Writing, Coding and Other assignment workspaces | `UIUX.md` §10.3, §10.4, §11 | Opened from My assignments at `#/assignments/<id>` by assignment type. |
| Replay library and replay player | `UIUX.md` §10.5, §6 | Full-page player, instructor pane controls, timeline markers, conditional web viewer. |
| Dialogs and overlays | `UIUX.md` §8 | One shared dialog component. |
| Forms, validation, filters | `UIUX.md` §9 | Rules are exact, including section and recording language. |
| Copy and voice | `UIUX.md` §13 | Sentence case, verb + object, same name through a flow. |
| Accessibility and contrast | `UIUX.md` §3, §14 | WCAG 2.2 AA; palette pairs in §14.1. |
| Color, type, spacing, shape, elevation, focus, motion values | `DESIGN.md` frontmatter and body | `UIUX.md` §4.1–4.5/4.7 wins on any conflict. |
| Motion behavior | `UIUX.md` §4.7 + `DESIGN.md` values | Transform and opacity only; replay typing caret uses opacity only and stops with reduced motion. |
| Status chips and banners | `UIUX.md` §7.3, §7.4 | Every status has a text label. |
| Layout changes and problems solved | `UIUX.md` §15 | LR-01 to LR-18. |
| Verification and limits | `UIUX.md` §16 | Current checks and known test limits. |

## 2. Standing decisions

- **Single file:** one HTML file with inline CSS and JavaScript; no backend, framework, package runtime or database. The only external request is the Google Fonts stylesheet for Instrument Sans, Geist and Geist Mono.
- **Brand and palette:** ink, amber, crimson, white and neutral surfaces only. No green, blue or navy. Amber is a fill, not text or a focus ring on white.
- **Roles:** Administrator, Instructor and Student. Access is enforced in the interface only and is not a security boundary. Administrators cannot open assignment, writing, coding or replay pages, and their search excludes those records.
- **Storage:** `localStorage` holds only the session, settings, edited user list and selected term id, inside try/catch. Writing text, student code and explanations stay in page memory.
- **Academic terms:** every role sees one Term dropdown in the term bar. Courses and sessions carry a `termId`; courses also carry a `section`, and sessions carry a `language` (JavaScript, Python, Java, HTML or CSS). Past terms are read-only. Courses, My courses, Students, My students and custom forms have no duplicate term selector.
- **Assignments:** an assignment carries `courseIds`, a list of target course sections. The assignment form has Courses and Sections checkbox lists and sends the assignment to every chosen section of each chosen course. Lists, filters, search, reports and CSV exports read all target courses.
- **Sign-in background:** the sign-in brand panel shows a faded campus gate photograph, embedded as a WebP data URI in `style.css`, under a wash of 86% white in light mode and 84% ink in dark mode.
- **Assignment workspaces:** Essay opens the writing editor and advisory side column, Coding opens the coding lab, and Other shows details and submission only. The old `#/writing` and `#/coding` hashes redirect to `#/assignments`.
- **Course form:** course code, section and title are required. A new course uses the selected term; editing keeps its term. The same code and section cannot repeat in one term. Course cards and the course page show the section and, where allowed, the section roster.
- **Shell layout:** the desktop sidebar toggles between 258px and a clickable 72px icon-only rail. Page content fills the main column beside the sidebar with no 1280px cap.
- **Replay player:** full page beside the sidebar with the term bar hidden. Replay and Project files tabs sit above the panes; Coding assignments have Editor and Project files tabs with a folder list and read-only preview. Student pane left, instructor pane right from 1080px; two-tab switcher below 1080px. Each editor, console and web viewer has an 8px outer margin. The web viewer shows only for HTML and CSS sessions.
- **Replay playback:** icon-only buttons for Back 10 sec, Play/Pause and Forward 10 sec, with no border or fill, sit on the left of the time slider, with a time readout on the right. The time slider covers the session in seconds, has a visible playhead and holds clickable section markers at each step start. Seeking updates the instructor code and does not change the playing state. The timestamp field with Go, the section label above the slider, section captions and previous/next step buttons are removed. Playback types the instructor code with a blinking caret and "Instructor is typing…" status; reduced motion jumps to the full code and stops the caret. The instructor session is never changed.
- **Storage decisions kept:** replay progress saves only when replay consent is on. Exporting the audit CSV does not create another audit entry.

## 3. Pages (`UIUX.md` §10)

| ID | Page | Hash path | Roles that see content | Mode |
|---|---|---|---|---|
| PG-01 | Sign in | `#/` | Everyone (signed out) | Fully interactive |
| PG-02 | Overview (Administrator dashboard for Administrators) | `#/overview` | Administrator, Instructor, Student | Fully interactive |
| PG-03 | Courses (My courses for Instructor/Student) | `#/courses` | All roles | Fully interactive |
| PG-03a | Students and instructors (My students for Instructor) | `#/students` | Administrator, Instructor | Fully interactive |
| PG-04 | Assignments (My assignments for Student) | `#/assignments` | Instructor, Student | Fully interactive |
| PG-05 | Essay workspace | `#/assignments/<id>` (Essay) | Student | Fully interactive |
| PG-06 | Coding workspace | `#/assignments/<id>` (Coding) | Student | Fully interactive |
| PG-06a | Other assignment | `#/assignments/<id>` (Other) | Student | Fully interactive |
| PG-07 | Integrity review | `#/integrity` | Instructor, Administrator | Fully interactive |
| PG-08 | Coding sessions | `#/sessions` | Instructor | Fully interactive |
| PG-09 | Replay library | `#/replay` | Student | Fully interactive |
| PG-10 | Replay player | `#/replay/<id>` | Student | Fully interactive |
| PG-11 | Reports | `#/reports` | Instructor | Fully interactive |
| PG-12 | Users and roles | `#/users` | Administrator | Fully interactive |
| PG-13 | Audit log | `#/audit` | Administrator | Fully interactive |
| PG-14 | Activity (Institution activity for Administrator, My activity for Student) | `#/activity` | Administrator, Student | Fully interactive |
| PG-15 | Privacy and settings | `#/settings` | Administrator | Fully interactive |
| System | Not found, error, access denied, session not found, assignment not found | Any | Everyone | Standard card or banner |

A signed-in role that opens a page outside its allowed roles keeps the hash and sees the access-denied banner with no page content. A signed-out visitor on a protected hash goes to PG-01.

## 4. Component inventory

- **Core:** page heading; KPI card; card; data table (sticky header, own horizontal scroll, "Scroll sideways" hint below 941px; stacked labelled cards at ≤620px; sticky action column at 621–940px); toolbar (search, filters, conditional Clear); empty state; timeline; progress bar; avatar; course card with section; code view; tabs; switch; term bar with a Term label and one dropdown.
- **Replay:** full-page player; Replay and Project files tabs; split panes with 8px inner margins; editor; console; conditional web viewer; pane tabs (≤1079px); typing status in a live region; time slider with clickable section markers; borderless icon-only Play/Pause, Back 10 sec and Forward 10 sec buttons; time readout; Save code copy.
- **Buttons and chips:** primary, secondary, ghost, danger, icon. Advisory bands, review states, role chips, assignment state chips, monitor chips and success chip. Every status has text and an icon where useful.
- **Dialogs:** Course detail (with section and roster), Course form (with section), Assignment detail, Assignment form, Case review, Student explanation, User detail, Add user, Audit event, Session checkpoints, Start recording (title, course and language), Capture checkpoint, Draft preview, How signals work, Monitor details, Role permissions, About this demo, Confirm.
- **Other overlays:** mobile navigation drawer, notifications popover, account menu, search results, toast (3.4s, polite live region), code snippet panel (Ctrl/Cmd+Space, no animation).

## 5. Build order

1. Root tokens, fonts, reset, focus rings, reduced motion.
2. Shared primitives: buttons, chips, banners, cards, form fields, tables, empty states, icons, logo, toast, live region.
3. Dialog engine, confirm dialog, dirty-form guard, focus trap, popover engine, global search.
4. Sign-in, role/session model, hash router, access banner, shell, sidebar, drawer, top bar, term bar.
5. Overview for all three roles, including the Administrator dashboard with KPI cards, charts, review queue, next actions and recent audit events.
6. Courses with sections, course detail card and roster, course form validation using the selected term.
7. Students and instructors / My students with section cards and roster tables.
8. Assignments and Student assignment workspaces by type (Essay, Coding, Other).
9. Integrity review and case decisions.
10. Coding sessions (start recording with language, checkpoints, finish) and replay library/player.
11. Users and roles, audit log, reports with section CSV, activity, privacy and settings including academic terms.
12. Global search, notifications, account menu, role settings, About dialog and reset demo.
13. Storage-blocked warning, contrast, copy, static and browser checks at required sizes.

## 6. Acceptance list

### 6.1 Pre-delivery checks (`UIUX.md` §14.3)

- A-01 Rendered at 375, 768, 1024 and 1440px, plus 667×375 landscape, with no horizontal page overflow.
- A-02 With reduced motion on, motion becomes fades or instant changes, replay playback jumps to the checkpoint and the typing caret stops blinking.
- A-03 Every interactive element has a visible pressed state that does not shift layout.
- A-04 Phone targets are at least 44×44px; desktop targets are at least 24×24px.
- A-05 Icons are inline SVG from one line family; decorative icons are `aria-hidden="true"`.
- A-06 Icon-only buttons have an accessible name, and stateful ones expose `aria-expanded` or `aria-pressed`.
- A-07 Every colored status also has a text label.
- A-08 Field errors sit next to their field with icon and fix text; several errors produce a focused summary linking each field.
- A-09 Focus order matches visual order; sticky bars do not hide focused elements.
- A-10 Every drag or swipe has a button or keyboard alternative (replay slider has a range input and clickable section markers, plus Back 10 sec and Forward 10 sec buttons).
- A-11 Dialog and drawer scrims keep content behind readable as context.
- A-12 Button names and the toast or dialog title that follow use the same words.
- A-13 Replay player: instructor code types with a caret and typing status, seeking updates code without changing the playing state, previous/next buttons, timestamp controls, section label and captions are removed, the transport buttons are icon-only with no border, and the web viewer shows only for HTML and CSS sessions.
- A-14 The shell term bar holds the only Term dropdown; Courses, My courses, Students, My students and course forms do not repeat it.
- A-15 The Administrator overview shows four KPI cards, Advisory signal bands and Students by section bar charts, Review cases by state bars, and empty states for a term with no cases or sections.

### 6.2 Known behavior rules (`UIUX.md` §15)

- K-01 Editing a user saves the email, reports validation problems, and the edited row updates.
- K-02 Adding a user with missing name or email reports errors next to each field, keeps the dialog open and focuses the summary.
- K-03 The closed mobile drawer is inert, hidden from the accessibility tree, and removed from tab order.
- K-04 Notifications and account menu close on Escape, outside click and item choice; both trap focus and return it.
- K-05 Form validation errors appear next to fields, with a summary for multiple errors, not only toasts.
- K-06 Forms with unsaved input warn before closing on Escape, backdrop, close button or Cancel.
- K-07 Replay progress saves on scrubbing, playback and jumps only when replay consent is on.
- K-08 Administrators cannot reach assignment results from search or direct route; the access banner appears instead.
- K-09 Replay timeline ticks are at least 24px and phone targets at least 44px.
- K-10 Writing-area placeholder uses the muted color on white.
- K-11 The replay typing status and progress updates are announced through a polite live region.
- K-12 No Inter, Crimson Pro, JetBrains Mono or navy palette; Instrument Sans, Geist, Geist Mono and ink tile logo are used.
- K-13 Course section validation rejects the same code and section twice in one term.
- K-14 Students do not see Students and instructors / My students; the access-denied banner appears with no page content.

### 6.3 Form rules (`UIUX.md` §9.2)

- F-01 Sign in fails with an inline alert unless email and password match a seeded account and the account is active.
- F-02 Course code, section and title are required; the same code and section cannot repeat in one term.
- F-03 Assignment title, instructions, type (Essay, Coding, Other), at least one course, at least one section that matches the chosen courses, and due date are required; Monitor is on by default for a new assignment.
- F-04 Writing submit needs at least 40 words.
- F-05 Student explanation needs at least 20 characters.
- F-06 A final review decision needs a reviewer note of at least 10 characters.
- F-07 A recording step needs a title.
- F-08 A session title, course and language are required before recording starts.
- F-09 Validation runs on submit; a field error clears as soon as the field is fixed; failed submit keeps the dialog open.
- F-10 Labels sit above fields and are linked; placeholders are not labels; required fields are marked.
- F-11 Password fields allow paste; Show/Hide is available.

### 6.4 Scope and architecture checks

- S-01 All sixteen PG pages are reachable by permitted role navigation or a permitted page action; every role sees only its links and data.
- S-02 An unauthorized role gets the access-denied banner and no page content.
- S-03 `localStorage` holds only session/role, settings (including consent), edited users and selected term id, inside try/catch; the page works when storage throws; the storage warning appears on Administrator overview and in Privacy and settings.
- S-04 Typed, pasted, copied, submitted or explained text never enters browser storage; drafts and student code survive in page memory during the session.
- S-05 Advisory signal uses 0–29 Low, 30–59 Review suggested, 60–100 Elevated; labeled advisory and simulated; says "not a detector" and "not evidence of misconduct"; never grades, blocks or opens a finding; Submit requires 40 words and stays available when that rule passes.
- S-06 Dialog sizes are 480/640/840, phone bottom sheet, footer buttons full width on phone; one dialog component.
- S-07 Times use Philippine time without the "Asia/Manila" label; no forbidden fonts or palette; only one external request (Google Fonts).
- S-08 No backend, real auth, email, payments, analytics or unspecified services.
- S-09 Built file `provenance/outputs/provenance-prototype.html` is rebuilt from `provenance/src/` and never edited directly.

## 7. Requests to the developer

1. Edit only `provenance/src/` and rebuild `provenance/outputs/provenance-prototype.html` from the head, style, body markup and JavaScript parts in order.
2. Keep all visual tokens on `:root` and use semantic tokens in components, not raw hex values.
3. Keep one dialog engine for every dialog and one popover engine for notifications and the account menu.
4. Keep the prototype self-contained with no new dependencies, backend or storage keys.
5. Update `UIUX.md` and `DESIGN.md` whenever behavior, layout or technical rules change, and report unverified claims as unverified.

## 8. Planner evidence

- Re-applied the project skills and updated `UIUX.md`, `DESIGN.md`, `layout-review.md` and `skill-audit.md` on 2026-12-20 against `provenance/src/`, covering multi-course assignments, Python and Java, the sign-in photo, consistent card sizes, the borderless icon-only replay controls and the phone and tablet placement changes.
- Read `UIUX.md` and `DESIGN.md` in full and updated both on 2026-12-18 against `provenance/src/`.
- Checked the rendered prototype at 375, 768, 1024, 1440 and 1920 with headless Chromium, including replay time controls and section markers, Replay and Coding Project files tabs, term controls, sidebar collapse, full-width layout, course sections and rosters.
- The original separate Playwright suites are not present in this environment; current checks are recorded in `UIUX.md` §16.
