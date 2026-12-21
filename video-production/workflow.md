# Workflow — "One assignment, three roles"

- **Date:** 2026-12-20
- **System:** Provenance
- **Roles in the relay:** Administrator → Instructor → Student → back to Instructor and Administrator
- **Rule:** every step below maps to a feature in `audit.md` with a source path.

## 1. Day-in-the-life relay storyline

A single essay assignment, "Shared reflection: how reading changes writing", travels through the whole system in one day. The same three demo personas appear in every chapter: Maya Villanueva (Administrator), Dr. Elias Navarro (Instructor) and Ariana Cruz (Student).

| Beat | Role | What happens on screen | Real feature and proof | Handoff to the next beat |
| --- | --- | --- | --- | --- |
| 1. Set the term | Administrator | Maya opens the Overview for the selected term and sees KPI cards, the Advisory signal bands chart and Review cases by state. | Overview dashboard — `js/04a-templates.js:53`, `js/04c-templates.js:338` | The term is open and the policy is visible. |
| 2. Open the doors | Administrator | Maya opens Users and roles, adds or reactivates an account, then checks Privacy and settings for consent and retention. | Users and roles — `js/04b-templates.js:209`, `js/05b-dialogs.js:506`; Privacy and settings — `js/04c-templates.js:456` | Roster and privacy rules are ready for the teaching day. |
| 3. Publish the work | Instructor | Dr. Navarro opens Assignments and the Create assignment form. He enters a title and instructions, picks Essay, ticks two courses (LIT 201, LIT 305) and two sections (Section A, Section B), keeps monitoring on and saves. The new row shows both course codes and the combined roster count. | Assignment form with Courses and Sections checkboxes — `js/05b-dialogs.js:244`; seed shared assignment `a10` — `js/02-data.js`; table — `js/04a-templates.js:538` | A glowing notification pulse carries the published assignment to the student's device. |
| 4. Review with care | Instructor | Dr. Navarro opens Integrity review, opens case IN-2041. He reads the advisory score (seeded UI shows **39**, Review suggested; the Session 1 note said 42 — see `audit.md` correction), the plain-language reasons and the drafting events. He records a review decision with a note that the student will see. | Integrity review — `js/04b-templates.js:158`; case dialog — `js/05b-dialogs.js:339` | A human decision and its note travel back to the student record; an audit event travels to the Administrator. |
| 5. Teach by replay | Instructor | Dr. Navarro opens Coding sessions, starts a recording with a title, course and language, captures checkpoints and finishes. The session appears in the Student's Replay library. | Coding sessions — `js/04c-templates.js:80`, `js/05b-dialogs.js:722`, actions `recording-start`, `checkpoint-capture`, `recording-finish` in `js/05a-actions.js` | The recorded session arrives in the student's Replay library. |
| 6. Write and submit | Student | Ariana opens My assignments, opens the shared reflection. In the Essay workspace she types a draft. The advisory signal updates with a score, a band chip called "Review suggested" and plain reasons. She saves the draft and submits writing. | My assignments — `js/04a-templates.js:390`; Essay workspace — `js/04b-templates.js:99`; advisory signal — `js/04b-templates.js:42`; submit — `js/05b-dialogs.js:462` | Submission and word count appear in the Instructor's submission view; an audit event is logged. |
| 7. Explain my draft | Student | Ariana answers the instructor's context request with her own explanation. The explanation stays on the record for the reviewer. | Explanation dialog — `js/05b-dialogs.js:402`; student explanation block — `js/04b-templates.js:62` | The explanation arrives in the Instructor's case dialog. |
| 8. Build and run | Student | Ariana opens the Python coding task. In the Coding lab she picks the project, edits `main.py`, runs it, reads the Output console and checks the project files preview. | Coding lab — `js/04c-templates.js:30`; project files preview — `js/04c-templates.js:16`; seed project `p3` — `js/02-data.js`; run simulation in `js/05a-actions.js` | Work stays in the student's own workspace. |
| 9. Practise with replay | Student | Ariana opens the Replay library, opens "Counting words with Python", presses Play. The instructor's code types out while she edits her own pane. She drags the slider, jumps with a section marker, then copies the instructor's code into her editor. | Replay library — `js/04c-templates.js:149`; Replay player — `js/04c-templates.js:225`; playback and controls in `js/05a-actions.js`; seed session `rs104` — `js/02-data.js` | A glowing pulse returns to the Instructor's review queue. |
| 10. Read the room | Instructor | Dr. Navarro opens Reports and exports the term CSV. Then the Administrator's Overview and Audit log show the same events and review states. | Reports — `js/04c-templates.js:347`, action `export-reports` in `js/05a-actions.js`; Audit log — `js/04b-templates.js:247`, action `export-audit` | The loop closes: every role sees its own view of the same day. |

### Relay handoffs (the glowing pulse in the videos)
1. **Administrator → Instructor:** term, roster and privacy settings are ready.
2. **Instructor → Student:** the published assignment and the recorded session (pulse travels from the desktop frame to the phone frame).
3. **Student → Instructor:** the submission, the explanation and the coding work (pulse returns from the phone to the desktop frame).
4. **Instructor → Administrator:** review decision events land in the audit trail and overview charts.

## 2. System workflow map (animated scene)

The walkthrough opens with this map. It is one scene, animated in six beats, each beat lighting one node. Every node names a real feature.

```
                       +-------------------------------------------+
                       |            PROVENANCE (brand)             |
                       +-------------------------------------------+
                                           |
        +----------------------------------+----------------------------------+
        |                                  |                                  |
  [ADMINISTRATOR]                     [INSTRUCTOR]                       [STUDENT]
  Maya Villanueva                     Dr. Elias Navarro                  Ariana Cruz
  accent: brand red #B71C1C           accent: amber #E0991F              accent: ink #171717
        |                                  |                                  |
        | Overview                         | Assignments                      | My assignments
        | Users and roles                  | Create assignment                | Essay workspace
        | Privacy and settings             | Courses + Sections               | Coding lab
        | Audit log                        | Integrity review                 | Replay library
        | Institution activity             | Coding sessions                  | Replay player
        |                                  | Reports                          | My activity
        |                                  |                                  |
        +------ term, roster, policy ----->+---- assignment, replay -------->+
                                           |<--- submission, explanation -----+
        +<---------- review decisions, audit events, dashboard counts -------+
```

### Data-flow lines drawn in the map scene
| From → To | Label on the line | Proof |
| --- | --- | --- |
| Administrator → all roles | Term, roster, privacy settings | `js/06-app.js:170`, `js/04c-templates.js:456` |
| Instructor → Student | Assignment (one or more courses × sections) | `js/05b-dialogs.js:244`, `js/02-data.js` (`a10`) |
| Instructor → Student | Recorded coding session | `js/04c-templates.js:80`, `js/02-data.js` (`rs104`) |
| Student → Instructor | Submission, advisory case, explanation | `js/05b-dialogs.js:462`, `js/04b-templates.js:62` |
| Instructor → Student | Review decision and note | `js/05b-dialogs.js:339` |
| Instructor/Student → Administrator | Audit events and overview counts | `js/02-data.js` (audit seed), `js/04a-templates.js:53` |
| Instructor → Instructor | Reports and CSV export | `js/04c-templates.js:347` |

## 3. Module map
| Module | Administrator | Instructor | Student |
| --- | --- | --- | --- |
| Overview | Institution KPIs, charts, review queue | Teaching KPIs, review queue, next actions | Personal KPIs, upcoming work |
| Courses | All courses, create/edit, course page | Own courses, create/edit, course page | Enrolled courses, course page |
| Students | Students and instructors per section | My students per section | — |
| Assignments | — | List, create/edit, course/section targets, monitor details, submissions | My assignments by type, Essay workspace, Coding lab, Other |
| Integrity review | Read cases and decisions | Review cases, request context, record decision | Explanation dialog, signal reasons |
| Coding sessions | — | Record, checkpoints, save | — |
| Replay | — | — | Library, player, project files, code copy |
| Reports | — | Term charts, per-assignment rows, CSV export | — |
| Users and roles | Add, view, edit, deactivate, reactivate | — | — |
| Audit log | Search, filter, view event, CSV export | — | — |
| Activity | Institution activity | — | My activity |
| Privacy and settings | Terms, consent switches, retention | — | — |

## 4. What not to claim
- No grades, quizzes, attendance, messaging, payments, certificates or parent role exist.
- No real AI or detector exists. The advisory signal is simulated. Never call it a detector.
- Notifications are in-memory UI only. Show them as a visual pulse between devices, not as email or push delivery.
- Course announcements are seeded posts; there is no form to create one. Do not show "post an announcement".
- No public URL exists in the repo. The end card shows the logo and tagline only.
