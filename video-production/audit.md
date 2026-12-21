# System Audit — Provenance

- **Date:** 2026-12-20
- **System:** Provenance — learning and academic-integrity workspace for higher education
- **Stack:** Single-file front-end prototype. HTML, CSS and vanilla JavaScript (one IIFE, no framework, no backend, no database). Source in `provenance/src/`, built deliverable `provenance/outputs/provenance-prototype.html`. Built by joining `head.html`, `style.css`, `body-markup.html`, `js/01-core.js` … `js/06-app.js` and `body.html`.
- **Entry point:** `provenance/outputs/provenance-prototype.html` (hash routes), source logic in `provenance/src/js/06-app.js`.
- **Can it start locally with demo data?** Yes. It is a static file with seeded in-memory demo data and sign-in demo accounts. It opens with `file://` or any static server. No secrets, no external service, no real database. Seeded accounts use the password shown on the sign-in page (`demo1234`). This password is the prototype's own public demo credential and must not appear in any video frame; capture shows the "Sign in as Administrator / Instructor / Student" buttons only.
- **Tools present:** ffmpeg 8.0.1 and ffprobe (required, present), Node v26.13.0, Python 3.14.4, Chromium for Playwright at `~/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome`, Puppeteer 22.15.0 and Remotion CLI installed globally (not used globally). Brand fonts are not installed system-wide (see `brand-kit.json`).
- **Docs read:** `AGENTS.md`, `UIUX.md`, `DESIGN.md`, `provenance/plan.md`, `provenance/layout-review.md`, `skill-audit.md`.
- **Not present (do not show):** payments, messaging, grading or gradebook, quizzes, attendance, certificates, parent role, real notifications delivery (notifications are in-memory only), real AI or detector, real file storage. There is no create-announcement form (course posts are seeded and read-only). There is no repository URL in the docs or source; the end card uses logo and tagline only.

## 1. Role matrix

All roles are defined in `provenance/src/js/02-data.js` (users u1–u6) and in `provenance/src/js/06-app.js` (route role lists, lines 46–79, and navigation lists, lines 83–108). Access is checked in the interface only.

| Role | Seeded persona | What it can do | Key screens / routes | Hero moment | Hands off to |
| --- | --- | --- | --- | --- | --- |
| **Administrator** | Maya Villanueva (`u1`, Office of Academic Integrity) | Overview dashboard with KPI cards and charts; manage courses and sections for any instructor; view students and instructors per section; add, view, edit, deactivate and reactivate users; open integrity cases; read institution activity; read and export the audit log; manage academic terms, consent switches and retention. | `#/overview`, `#/courses`, `#/courses/<id>`, `#/students`, `#/integrity`, `#/activity`, `#/audit`, `#/users`, `#/settings` | Overview: Advisory signal bands and Review cases by state charts, plus the review queue (`04a-templates.js:53`, `04c-templates.js:338`). | Confirmed term, roster and privacy policy to the Instructor and Student roles. |
| **Instructor** | Dr. Elias Navarro (`u2`, Department of Literature) | Overview; create and edit courses; see students per section; create and edit assignments for one or more courses and sections, with a monitor switch; open integrity cases, request context, read student explanations and record a review decision with a note; record simulated coding sessions with checkpoints; view reports and export the reports CSV. | `#/overview`, `#/courses`, `#/courses/<id>`, `#/students`, `#/assignments`, `#/integrity`, `#/sessions`, `#/reports` | Assignment form with Courses and Sections checkboxes (`05b-dialogs.js:244`); case dialog with advisory signal and decision (`05b-dialogs.js:339`). | Published assignment and recorded session to the Student; decisions and signals to the Administrator's audit trail and overview. |
| **Student** | Ariana Cruz (`u3`, BA Literature, 3rd year) | Overview; browse enrolled course sections and course posts; see assignments in Upcoming, Past due and Completed tabs; open Essay, Coding or Other assignments by type; write and save drafts in the Essay workspace with a live advisory signal; open the reasoning dialog; submit writing; answer an instructor context request; edit, run and preview code in the Coding lab (JavaScript, Python, Java, HTML, CSS) with project files; browse the Replay library; use the Replay player (own editor and instructor editor, playback, slider, section markers, project files, copy instructor code, save a code copy); see personal activity. | `#/overview`, `#/courses`, `#/courses/<id>`, `#/assignments`, `#/assignments/<id>`, `#/replay`, `#/replay/<id>`, `#/activity` | Essay workspace with live advisory signal and writing timeline (`04b-templates.js:99`); Replay player with typing instructor code and dual panes (`04c-templates.js:225`). | Submission, explanation and reply to the Instructor's review; events to the Administrator's audit log. |

There are three roles only. `u4` is an inactive Instructor account, used to show the inactive sign-in error. `u5` and `u6` are extra seeded Students for rosters and review cases; they are not narrators.

## 2. Features and proof paths

Proof paths are relative to `provenance/src/`. Line numbers refer to the current source.

### 2.1 Accounts, sign-in and shell
| Feature | Proof |
| --- | --- |
| Sign-in page with seeded demo accounts for each role and an inactive-account error state | `js/04a-templates.js:11` (`signInHTML`), `js/05b-dialogs.js:29` (`signInAs`), `js/02-data.js:93` (users u1–u6) |
| Role-scoped navigation, routes and access-denied state | `js/06-app.js:46` (route table), `js/06-app.js:83` (navigation per role), `js/06-app.js:280` |
| Top bar: search, theme toggle (light default, dark optional), notifications, account menu, sidebar toggle to 72px rail | `provenance/src/body-markup.html`, `style.css` (theme blocks), `js/06-app.js:153` (`renderChrome`) |
| Academic term bar with one Term dropdown for every role; past terms read-only | `js/06-app.js:170`, `js/05a-actions.js` (`applyTermSelection`, `onTermSelectChange`), `js/02-data.js` (terms t1–t3) |
| Global search across role-visible records | `js/03-overlays.js` (search rendering and keyboard handling) |

### 2.2 Administrator
| Feature | Proof |
| --- | --- |
| Overview: four KPI cards, Advisory signal bands bar chart, Review cases by state bars, review queue, next actions, students by section, recent audit events | `js/04a-templates.js:53` (`overviewPage`), `js/04c-templates.js:338` (`barChartHTML`) |
| Users and roles: table, add user, view/edit user, deactivate and reactivate; validation with error summary | `js/04b-templates.js:209` (`usersPage`), `js/05b-dialogs.js:506` (`openUserForm`), `js/05b-dialogs.js:57` (`openRoleSettingsDialog`) |
| Courses for all instructors; create and edit a course with code, section, title, instructor and term | `js/04a-templates.js:202` (`coursesPage`), `js/05b-dialogs.js:124` (`openCourseForm`) |
| Students and instructors per section with roster table for the selected term | `js/04a-templates.js:342` (`studentsPage`), `js/04a-templates.js:365` (`studentsListHTML`) |
| Integrity review list and case dialog (read-only advisory evidence and review state) | `js/04b-templates.js:158` (`integrityPage`), `js/05b-dialogs.js:339` (`openCaseDialog`) |
| Institution activity: term charts and recent events | `js/04c-templates.js:384` (`activityPage`) |
| Audit log: searchable and filterable table, event dialog, CSV export | `js/04b-templates.js:247` (`auditPage`), `js/05b-dialogs.js:665` (`openAuditEventDialog`), `js/05a-actions.js` (`export-audit`) |
| Privacy and settings: academic terms (new, edit, set current), consent switches, retention setting, security notes | `js/04c-templates.js:456` (`settingsPage`), `js/04c-templates.js:443` (`academicTermsCardHTML`), `js/05b-dialogs.js:926` (`openTermForm`) |

### 2.3 Instructor
| Feature | Proof |
| --- | --- |
| Overview with KPI cards, review queue and next actions | `js/04a-templates.js:53` (`overviewPage`) |
| My courses and course page with Posts, Assignments (Upcoming / Past due groups) and Members tabs | `js/04a-templates.js:202`, `js/04a-templates.js:247` (`courseDetailPage`), `js/04a-templates.js:280` (`coursePostsHTML`), `js/04a-templates.js:298` (`courseAssignmentsHTML`), `js/04a-templates.js:323` (`courseMembersHTML`) |
| My students: sections taught with roster table | `js/04a-templates.js:342` (`studentsPage`) |
| Assignments page with Open / Due soon / Closed tabs, type chips, monitor chips, table | `js/04a-templates.js:390` (`assignmentsPage`), `js/04a-templates.js:459` (`instructorAssignmentTabsHTML`), `js/04a-templates.js:538` (`assignmentTableHTML`) |
| Assignment form: title, instructions, type (Essay, Coding, Other), due date, **Courses checkbox list and Sections checkbox list** (one or more each), monitor switch, language for Coding; validation errors for courses and sections | `js/05b-dialogs.js:244` (`openAssignmentForm`), helper `pickedAssignmentTargets`, seed assignment `a10` with `courseIds: ['c1','c3']` in `js/02-data.js` |
| Monitor details dialog: what monitoring records and what it never stores | `js/05b-dialogs.js:106` (`openMonitorDetailsDialog`) |
| Case dialog: advisory score, band chip, plain-language reasons, drafting events, student context, decision (Clear flag / Follow-up required) with a note the student sees | `js/05b-dialogs.js:339` (`openCaseDialog`) |
| Context request dialog (ask the student for context) | `js/05b-dialogs.js:402` (`openExplanationDialog`) |
| Submission dialog (view a student's submission and word count) | `js/05b-dialogs.js:821` (`openSubmissionDialog`) |
| Coding sessions: list, Start recording dialog (title, course, language), live recording with checkpoint capture, checkpoint dialog, checkpoints list, finish and discard | `js/04c-templates.js:80` (`sessionsPage`), `js/05b-dialogs.js:722` (`openStartRecordingDialog`), `js/05b-dialogs.js:680` (`openCheckpointsDialog`), `js/05b-dialogs.js:784` (`openCheckpointDialog`), actions `recording-start`, `checkpoint-capture`, `recording-finish` in `js/05a-actions.js` |
| Reports: summary cards, per-assignment rows, charts, CSV export of the selected term | `js/04c-templates.js:347` (`reportsPage`), `js/05a-actions.js` (`export-reports`) |

### 2.4 Student
| Feature | Proof |
| --- | --- |
| Overview: KPIs and upcoming work with due-date chips | `js/04a-templates.js:53` (`overviewPage`) |
| My courses and course page (Posts, Assignments, Members) | `js/04a-templates.js:202`, `js/04a-templates.js:247` |
| My assignments: Upcoming / Past due / Completed tabs, due-date groups, type chips; opening an assignment routes by type (Essay → writing workspace, Coding → coding lab, Other → details and submission) | `js/04a-templates.js:390`, `js/04a-templates.js:480` (`studentAssignmentRowHTML`), `js/06-app.js:60` (route) |
| Essay workspace: assignment selector, draft title, formatting toolbar (bold, italic, underline, heading, bulleted list, undo, redo), writing area, word count, preview draft, save draft, submit writing; minimum 40 words on submit | `js/04b-templates.js:99` (`writingPage`), `js/05b-dialogs.js:462` (`submitWriting`), `js/05a-actions.js` (writing actions) |
| Advisory signal: simulated score out of 100, band chip (Low / Review suggested / Elevated), plain-language reasons, drafting timeline, "How this works" dialog, disclaimer — never a grade, never blocks submission | `js/04b-templates.js:42` (`signalBodyHTML`), `js/04b-templates.js:46` (`writingTimelineHTML`), `js/05b-dialogs.js:85` (`openHowSignalsDialog`) |
| Student explanation: reply to an instructor context request with at least 20 characters | `js/04b-templates.js:62` (`writingExplanationHTML`), `js/05b-dialogs.js` (`openExplanationDialog` student path) |
| Coding lab: Editor and Project files tabs, project selector, task brief checklist, file list, code editor, Run project, console with Terminal / Output / Problems, live preview with Desktop and Phone views for HTML/CSS, project files preview | `js/04c-templates.js:30` (`codingPage`), `js/04c-templates.js:16` (`projectFilePreviewHTML`), `js/02-data.js:383` (`LANGUAGES`), projects p1–p4 in `js/02-data.js`, `js/05a-actions.js` (run simulation for HTML/CSS/JavaScript/Python/Java) |
| Replay library: search, course filter, sort, cards with language, duration, progress bar and progress state | `js/04c-templates.js:149` (`replayLibraryPage`), `js/04c-templates.js:180` (`replayListHTML`) |
| Replay player: Replay and Project files tabs; split panes (own editor and instructor editor), console below each, web viewer only for HTML and CSS sessions; playback types instructor code with a blinking caret and "Instructor is typing…" status; borderless icon-only Back 10 sec, Play/Pause and Forward 10 sec; time slider with clickable section markers and time readout; copy to my editor; run own code; save personal code copy; no section label or captions | `js/04c-templates.js:225` (`replayPlayerPage`), `js/05a-actions.js` (`updateReplayPlayerUI`, `replay-toggle`, `replay-rewind`, `replay-forward`, `replay-step`, `replay-copy`, `replay-run`, `replay-save-code`, `simulateReplayRun`), `js/02-data.js` (sessions rs101–rs105) |
| My activity: personal charts and recent events | `js/04c-templates.js:384` (`activityPage`) |

### 2.5 Cross-role records and demo data
| Item | Proof |
| --- | --- |
| Demo data: 6 users (Administrator Maya Villanueva, Instructor Dr. Elias Navarro, Students Ariana Cruz, Miguel Santos, Bea Lim, inactive Instructor Prof. Marco Salazar), 3 terms, 4 courses with sections and rosters, 10 assignments (Essay, Coding in HTML, Python and Java, Other; one shared across LIT 201 and LIT 305), 6 advisory cases, 5 replay sessions (JavaScript ×3, Python, Java), 4 coding projects, 12 audit events | `js/02-data.js:92` (`seedState`) |
| Local storage holds only session, settings, edited user list and selected term id; writing text and student code stay in page memory | `js/02-data.js` (storage helpers), `js/01-core.js`, `UIUX.md` §10 |
| Privacy consent switches; replay progress saves only when replay consent is on | `js/04c-templates.js:456` (`settingsPage`), `js/05a-actions.js` (replay progress actions) |

## 3. Most visual screens per role

**Administrator**
1. Sign-in page (photo brand panel, demo role buttons) — `#/`
2. Overview dashboard (KPI cards, two charts, review queue) — `#/overview`
3. Users and roles table — `#/users`
4. Add user dialog with error summary — `#/users`
5. Students and instructors roster cards — `#/students`
6. Integrity review table and case dialog — `#/integrity`
7. Institution activity charts — `#/activity`
8. Audit log with event dialog — `#/audit`
9. Privacy and settings (terms, consent switches) — `#/settings`

**Instructor**
1. Overview with review queue — `#/overview`
2. My courses card grid — `#/courses`
3. Course page with Assignments tab — `#/courses/c1/assignments`
4. Assignments table — `#/assignments`
5. Create assignment form with Courses and Sections checkboxes — `#/assignments`
6. Integrity review table — `#/integrity`
7. Case dialog with signal, events and decision form — `#/integrity`
8. Coding sessions and Start recording dialog — `#/sessions`
9. Reports with charts and Export CSV — `#/reports`

**Student**
1. Overview with upcoming work — `#/overview`
2. My courses card grid — `#/courses`
3. My assignments with tabs — `#/assignments`
4. Essay workspace with advisory signal and timeline — `#/assignments/a1`
5. "How this works" dialog / explanation dialog — `#/assignments/a1`
6. Coding lab, Python word-frequency project — `#/assignments/a8`
7. Project files tab in the coding workspace — `#/assignments/a8`
8. Replay library cards — `#/replay`
9. Replay player on a Python session (typing instructor code, controls) — `#/replay/rs104`
10. My activity — `#/activity`

## 4. Seed data notes for capture
- Use the current term `AY 2026–2027 · 1st semester` (the prototype derives term status from today's date; on the capture date it may show Current or Past. Do not call it "Current" in the voice-over).
- Demo personas to narrate: Administrator Maya Villanueva, Instructor Dr. Elias Navarro, Student Ariana Cruz.
- Seed assignments suitable for capture: `a1` (Essay, LIT 201, monitor on), `a8` (Coding, Python), `a9` (Coding, Java), `a10` (Essay, shared across LIT 201 and LIT 305, Sections A and B).
- Seed replay suitable for capture: `rs104` (Python, "Counting words with Python", 5 steps, 14 min) or `rs101` (JavaScript, 5 steps, 18 min).
- Seed cases: `IN-2041` (Ariana Cruz, Awaiting review, Review suggested), `IN-2040` (Ariana Cruz, Needs context), `IN-2033` (Cleared, with reviewer note).
- **Correction (Session 2):** the real seeded UI computes the `IN-2041` score as **39 / 100** (`seed.cases[0].score = computeSignal(seed.drafts.u3.a1)` in `provenance/src/js/02-data.js`), not 42. The recorded voice-over says "forty-two"; the video shows the real screen (39) and no caption, callout or on-screen text repeats 42. See `STATE.md` §9.
- Never show the demo password on screen. Sign in with the demo role buttons, not by typing the password.
