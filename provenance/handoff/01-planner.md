# Handoff 01 — Planner to Frontend Developer

- **From:** Planner
- **To:** Frontend Developer
- **Status:** ready
- **Source files:** `UIUX.md` (behavior, layout, accessibility, copy, pages); `DESIGN.md` (visual values). Where both name the same visual token and differ, UIUX.md wins.

## 1. Source map

| Build area | Governing source | Notes |
|---|---|---|
| Page inventory, routes, role access, standard layout | UIUX.md §2, §5.2, §5.5, §10 | Fifteen PG pages plus System state. |
| App shell, sidebar, drawer, top bar, search, popovers | UIUX.md §5, §6, §8.2 | UIUX.md wins on breakpoint behavior. |
| Writing workspace | UIUX.md §10.2, §7.3, §11 | Counts and timing only; no text in storage. |
| Coding lab and replay player | UIUX.md §10.3, §6 | Standard layout for PG-06 and PG-10. |
| Dialogs and overlays | UIUX.md §8 | One shared dialog component. |
| Forms, validation, filters | UIUX.md §9 | Rules are exact. |
| Copy and voice | UIUX.md §13 | Sentence case, verb + object, same name through a flow. |
| Accessibility and contrast | UIUX.md §3, §14 | WCAG 2.2 AA; palette pairs in §14.1. |
| Color, type, spacing, shape, elevation, focus, motion values | DESIGN.md frontmatter and body | UIUX.md §4.1–4.5/4.7 wins on any conflict. |
| Motion behavior | UIUX.md §4.7 + DESIGN.md values | Transform and opacity only; no keyboard animation. |
| Status chips and banners | UIUX.md §7.3, §7.4 | Every status has a text label. |
| Known defects | UIUX.md §15 | All twelve items are in scope. |
| Open decisions | UIUX.md §16 | Answered in §6 below. |

## 2. Conflicts and gaps

### 2.1 Conflicts between UIUX.md and DESIGN.md

| ID | Topic | UIUX.md | DESIGN.md | Ruling |
|---|---|---|---|---|
| C-01 | Top bar at 621–940px | §6: “621 to 940px (tablet): Single-row top bar”. §5.1 says the top bar wraps to two rows at 940px and narrower. | Layout: at 940px and narrower the top bar wraps onto two rows. | **UIUX.md §6 wins.** Up to 620px: two-row top bar. 621–940px: single-row top bar with search in row. 941px+: desktop top bar. Recorded in the decision log. |
| C-02 | KPI value on phones | §4.3: 26px on phones. | Frontmatter defines only 30px, no phone value. | **UIUX.md wins.** Define `--type-kpi-value-phone-size: 26px`. |
| C-03 | Page title phone and KPI phone tokens | §4.3 gives page title 24px and KPI 26px on phones. | Frontmatter has page-title-phone (24px) but no KPI-phone token. | Not a disagreement. Use the UIUX.md phone values and add the missing KPI-phone token. |
| C-04 | Breakpoint label wording | §6: “Up to 620px”, “621 to 940px”, “941px and wider”. | Same numeric boundaries. | No conflict; implement the exact numeric boundaries. |
| C-05 | Tablet card grids | §4.4: three columns “on desktop”. §6: three-column grids at 1080px and wider. | Same wording as UIUX.md §4.4/§6. | Use the precise §6 breakpoint: 1 column up to 620px, 2 columns 621–1079px, 3 columns at 1080px and wider. |

No color hex, type family, radius, spacing step, shadow, focus ring or motion value disagrees between the two files. All remaining items are gaps or internal UIUX.md ambiguities, listed next.

### 2.2 Gaps and internal ambiguities (Planner rulings)

| ID | Gap | Ruling |
|---|---|---|
| G-01 | Static file cannot serve literal paths such as `/overview`. | Use hash paths `#/overview`, `#/replay/rs-104`, and `#/` for sign-in. Each page keeps the section 10 path as its route name. Unknown hashes show the System not-found card. |
| G-02 | Admin navigation in §5.2 says “Integrity Reports”, but no PG page is named that; PG-07 is available to Administrators (§10) and §2 lists Integrity Reports as an admin area. | Map the admin nav item **Integrity review** to PG-07 (`#/integrity`). This makes every permitted page reachable through navigation and keeps the page name consistent. |
| G-03 | PG-03 is available to all roles, but §2 calls the student/instructor area “My Courses” and §3 does not define per-role course actions. | All roles browse courses and open course details. Only Administrators and Instructors see “Create course” and “Edit course”; Students do not. |
| G-04 | PG-07 is available to Instructor and Administrator. | Both roles see it in navigation and may open cases and save review decisions. |
| G-05 | Nav label for PG-14 differs by role. | Administrator: “Institution activity”; Student: “My activity”; Instructor: no nav item. The H1 uses the matching role-specific name. |
| G-06 | PG-11 “Reports” and admin “Integrity Reports” sound alike. | PG-11 is instructor-only and has H1 “Reports”. Admin “Integrity Reports” maps to PG-07 as in G-02. |
| G-07 | Assignment-results access (§15 item 8). | Administrators have no access to PG-04, PG-05, PG-06, PG-09 or PG-10. Admin global search excludes assignments, submissions and sessions, and direct hashes show the §5.5 access banner without page content. |
| G-08 | Dialog count. | Implement all 18 named dialogs in §8.1 through one shared dialog component, including confirmation dialogs for destructive actions. |
| G-09 | Some standard-layout pages describe features with no data source. | Provide fictional sample content and either make the shown action work or disable it with a visible reason beside it. |
| G-10 | Storage location. | Use `localStorage` in try/catch only for role, settings and edited users. Never store typed, pasted, copied or submitted writing text, explanations, drafts, replay captions or code in any browser storage. Keep those in page memory. |
| G-11 | No literal `/mnt/user-data/outputs` or `/home/claude` exists in this environment. | Save handoffs in `provenance/handoff/` and the final file in `provenance/outputs/provenance-prototype.html`. Present it with the file reveal tool. |
| G-12 | Replay progress data source and sample. | Keep replay progress in page memory (not storage). Seed fictional per-student progress. Save on scrub, playback ticks and step jumps only when replay consent is on. |
| G-13 | "Fully interactive" scope for PG-02, PG-03, PG-04. | PG-02: role KPIs, next actions, timelines and links work. PG-03: search/filter, course detail, create/edit for Admin and Instructor. PG-04: filter and detail for all permitted roles; create/edit for Instructor only. |
| G-14 | Section 15 item 12 brand migration. | Use only Instrument Sans, Geist and Geist Mono; no Inter, Crimson Pro or JetBrains Mono; no navy. Use the proposed ink tile logo. |

## 3. Pages (UIUX.md §10)

| ID | Page | Hash path | Roles that see content | Access class | Mode |
|---|---|---|---|---|---|
| PG-01 | Sign in | `#/` | Everyone (signed out) | Public | **Fully interactive** |
| PG-02 | Overview | `#/overview` | Administrator, Instructor, Student | Role nav | **Fully interactive** |
| PG-03 | Courses (My Courses for Instructor/Student) | `#/courses` | Administrator, Instructor, Student | Role nav | **Fully interactive** |
| PG-04 | Assignments (My Assignments for Student) | `#/assignments` | Instructor, Student | Role nav | **Fully interactive** |
| PG-05 | Writing Workspace | `#/writing` | Student | Role nav | **Fully interactive** |
| PG-06 | Coding Lab | `#/coding` | Student | Role nav | Standard layout |
| PG-07 | Integrity Review | `#/integrity` | Instructor, Administrator | Role nav | **Fully interactive** |
| PG-08 | Coding Sessions | `#/sessions` | Instructor | Role nav | Standard layout |
| PG-09 | Replay Library | `#/replay` | Student | Role nav | Standard layout |
| PG-10 | Replay Player | `#/replay/:id` | Student | Reached from PG-09 | Standard layout |
| PG-11 | Reports | `#/reports` | Instructor | Role nav | Standard layout |
| PG-12 | Users & Roles | `#/users` | Administrator | Role nav | **Fully interactive** |
| PG-13 | Audit Log | `#/audit` | Administrator | Role nav | **Fully interactive** |
| PG-14 | Activity (Institution activity for Admin, My activity for Student) | `#/activity` | Administrator, Student | Role nav | Standard layout |
| PG-15 | Privacy & Settings | `#/settings` | Administrator | Role nav | Standard layout |
| System | Not found / error | any unknown hash | Everyone | Any | Standard card with back link |

Access rule: for a signed-in role that opens a page outside its allowed roles, set the same hash and show the §5.5 warning banner in the shell without rendering page content. A signed-out visitor on a protected hash goes to PG-01.

## 4. Component inventory

### 4.1 Core components (UIUX.md §7.1)

Page heading; KPI card; Card; Data table (sticky header, own horizontal scroll, “Scroll sideways” hint below 941px); Toolbar (search, filters, conditional Clear); Empty state (icon, title, message, optional button, “Clear filters” for filtered lists); Timeline; Progress bar (amber fill, light track, `role="progressbar"` + text); Avatar (initials in ink circle, decorative, name always visible); Course card; Code view (ink background, scrolls in own box); Tabs (Terminal, Output, Problems; amber underline); Switch (on = ink track, off = light grey track with control border).

### 4.2 Buttons and chips (UIUX.md §7.2, §7.3)

Buttons: Primary, Secondary, Ghost, Danger, Icon (40px desktop / 44px phone, labelled). States: default, hover, pressed (`scale(.97)` on pointer down, 100ms), two-tone focus, disabled (40% opacity, no pointer events, reason shown nearby).

Advisory bands: Low signal 0–29 (neutral); Review suggested 30–59 (amber, ink text); Elevated signal 60–100 (crimson tint, crimson text).

Review states: No review yet, Awaiting review, Needs context, Explanation received, Cleared, Follow-up required. Role chips: Administrator, Instructor, Student. Assignment state chips: Open, Due soon, Submitted, Closed. Monitor chips: Advisory on, Off. Success chip: ink with white check.

### 4.3 Banners and charts (UIUX.md §7.4, §7.5)

Info, Warning (amber tint + amber left edge), Error (crimson tint + crimson text), Neutral, and Notice card. Charts: sample line chart, bar chart, distribution rows, each with label or note and text alternative; ink primary, amber second, crimson only for elevated/problem.

### 4.4 Overlays (UIUX.md §8)

One dialog shell: header (title, optional subtitle, close), scrolling body, fixed footer (primary action bottom right), sizes 480 / 640 / 840, bottom sheet at ≤620px, focus trap, focus return, Escape/backdrop/close, unsaved-input confirm.

Dialogs: Course detail; Course form; Assignment detail; Assignment form; Case review; Student explanation; User detail; Add user; Audit event; Session checkpoints; Start recording; Capture checkpoint; Draft preview; How signals work; Monitor details; Role permissions; About this demo; Confirm.

Other overlays: mobile navigation drawer (268px, scrim, closes on scrim tap or navigation, removed from tab order and accessibility tree when closed); notifications popover; account menu; search results; toast (bottom centre, 3.4s, `aria-live="polite"`); code snippet panel (PG-06, Ctrl/Cmd+Space; optional standard-page interaction).

## 5. Build order

1. Root tokens and base styles; fonts link; reset; focus rings; reduced motion.
2. Shared primitives: buttons, chips, banners, cards, form fields, tables, empty states, icons, logo, toast, live region.
3. Shared dialog engine, confirm dialog, unsaved-input guard, focus trap, popover engine, search.
4. Sign-in and role/session model, hash router, access banner, app shell (desktop sidebar, mobile drawer, top bar).
5. Overview for three roles.
6. Courses, course detail, course form.
7. Assignments, assignment detail, assignment form.
8. Writing Workspace, draft preview, student explanation, signal logic, writing submit, timeline.
9. Integrity Review, case review dialog and final decision.
10. Users & Roles, user detail/edit, add user, deactivate/reactivate confirm.
11. Audit Log, audit event dialog, filters, CSV export.
12. Standard pages: Coding Lab, Coding Sessions, Replay Library, Replay Player, Reports, Activity, Privacy & Settings; each shown action works or is disabled with a reason.
13. Global search, notifications, account menu, settings and About dialog.
14. Storage and storage-blocked warning; contrast script; browser render checks at required sizes; repairs.

## 6. Decision log (UIUX.md §16)

| Q | Decision | One-line reason |
|---|---|---|
| 16.1 | Use an ink chip with white text and a check icon for success; add no fifth color. | Keeps the four-color brand and the spec's proposed default. |
| 16.2 | Use the ink sidebar with white text and the amber active marker. | Matches the §5.1 wireframe, gives clear hierarchy and avoids a washed-out shell. |
| 16.3 | Accept Geist Mono for code, IDs and exact values. | It is the proposed default and pairs with Geist. |
| 16.4 | Keep Instrument Sans and Geist; separate them by weight, size and tracking. | These are the brand fonts and the spec asks to test them before changing one. |
| 16.5 | Light theme only. | A dark theme is outside this capstone and is not required by any page. |
| 16.6 | Confirm the logo: ink tile, white serif “P”, amber check. | It is the proposal in §4.6 and has no open dependency. |
| 16.7 | No. Administrators keep only PG-07 for integrity review; they get no assignment, writing, coding or replay pages or search results. | Matches §2, §10 and §15 item 8 without widening admin scope. |
| 16.8 | The course-detail “Replay” action opens the student Replay Library (PG-09) and is shown to Students only. | The library is the student entry point in §11; instructor preview is not specified. |
| 16.9 | Save replay progress only when replay consent is on. | Matches the §15 item 7 fix and gives the privacy switch effect. |
| 16.10 | No. Exporting the audit CSV does not create another audit entry. | The export is a read of the log, and no separate export action is specified. |
| C-01 | At 621–940px the top bar is one row; at ≤620px it has two rows. | UIUX.md §6 gives the exact breakpoints and wins over DESIGN.md and UIUX.md §5.1. |
| G-02 | Admin nav item “Integrity review” opens PG-07. | It is the only admin integrity page in §10 and resolves the “Integrity Reports” label mismatch. |
| G-07 | Hide assignment, submission and session results from admin search. | This closes the §15 item 8 leak at the source. |

## 7. Acceptance list

### 7.1 Pre-delivery checklist (UIUX.md §14.3)

- A-01 Rendered at 375, 768, 1024 and 1440px, plus 375px landscape, with no layout failure or horizontal page overflow.
- A-02 With reduced motion on, motion becomes fades or instant changes, and the replay progress remains visible.
- A-03 Every interactive element has a visible pressed state that does not shift layout.
- A-04 Phone targets are at least 44×44px; desktop targets are at least 24×24px.
- A-05 Icons are inline SVG from one 24px line family, 1.5–1.7 stroke, rounded ends; decorative icons are `aria-hidden="true"`.
- A-06 Icon-only buttons have an accessible name, and stateful ones expose `aria-expanded` or `aria-pressed`.
- A-07 Every colored status also has a text label.
- A-08 Field errors sit next to their field with icon and fix text; several errors produce a focused summary linking each field.
- A-09 Focus order matches visual order; sticky bars do not hide focused elements.
- A-10 Every drag or swipe has a button or keyboard alternative (replay progress has range input and step buttons).
- A-11 Dialog and drawer scrims keep content behind readable as context (approx. 45% ink scrim).
- A-12 Button names and the toast or dialog title that follow use the same words.

### 7.2 Known issues (UIUX.md §15)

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
- K-11 Captions and progress updates are announced through a polite live region.
- K-12 No Inter, Crimson Pro, JetBrains Mono or navy palette; Instrument Sans, Geist, Geist Mono and ink tile logo are used.

### 7.3 Form rules (UIUX.md §9.2)

- F-01 Sign in fails with an inline alert unless email and password match a seeded account and the account is active.
- F-02 Course code and title are required.
- F-03 Assignment title, instructions and due date are required; Monitor is on by default for a new assignment.
- F-04 Writing submit needs at least 40 words.
- F-05 Student explanation needs at least 20 characters.
- F-06 A final review decision needs a reviewer note of at least 10 characters.
- F-07 A recording step needs a title.
- F-08 A session title is required before recording starts.
- F-09 Validation runs on submit; a field error clears as soon as the field is fixed; failed submit keeps the dialog open.
- F-10 Labels sit above fields and are linked; placeholders are not labels; required fields are marked.
- F-11 Password fields allow paste; Show/Hide is available.

### 7.4 Scope and architecture checks

- S-01 All 15 pages are reachable by permitted role navigation or a permitted page action; every role sees only its links and data.
- S-02 An unauthorized role gets the §5.5 banner and no page content.
- S-03 `localStorage` holds only role, settings (including consent) and edited users, inside try/catch; the page works when storage throws; the storage warning appears on Admin overview and in Privacy & Settings.
- S-04 Typed, pasted, copied, submitted or explained text never enters any browser storage; Save draft stores count and time only; a draft survives in page memory during the session.
- S-05 Advisory signal uses 0–29 Low, 30–59 Review suggested, 60–100 Elevated; labeled advisory and simulated; says “not a detector” and “not evidence of misconduct”; never grades, blocks or opens a finding; Submit requires 40 words and always stays available when that rule passes.
- S-06 Dialog sizes are 480/640/840, phone bottom sheet, footer buttons full width on phone; one dialog component.
- S-07 Deadlines show “Asia/Manila”; no forbidden fonts or palette; only one external request (Google Fonts).
- S-08 Evidence: a contrast script computes every §4.1/§14.1 pair and records pass/fail.
- S-09 No backend, real auth, email, payments, analytics or unspecified features.

## 8. Requests to the Developer

1. Build the single file at `provenance/outputs/provenance-prototype.html`; copy it to `/mnt/user-data/outputs/provenance-prototype.html` only if that path becomes writable.
2. Define all visual tokens on `:root`, including aliases for DESIGN.md names and UIUX.md overrides with comments.
3. Use one dialog engine for every dialog and one popover engine for notifications/account menu.
4. Add a `scripts` or inline evidence check only if needed; keep the prototype self-contained.
5. Write Handoff 02 with a finding-ready build summary and test evidence.

## 9. Planner evidence

- Read `UIUX.md` in full (sections 0–16 and Appendix A) and `DESIGN.md` in full.
- Checked the environment: `node` and `python3` are present; no `chromium`, `google-chrome`, or `playwright` binary is on `PATH`.
- `/home/claude` and `/mnt/user-data` are absent; the project folder is writable.
