# Provenance: UI/UX Fundamentals

A guide to the look, structure and behavior of the Provenance interface, for the new brand: Instrument Sans for headings, Geist for body text, and a four-color palette.

Source of truth for behavior: the code in `app/`, `components/`, `views/`, `lib/` and `app/globals.css`.

> **Implementation status:** the current code still loads Inter, Crimson Pro and JetBrains Mono, and uses the earlier navy palette. Sections 4 and 14 describe the target brand. Update the font imports in `app/layout.tsx` and the CSS variables in `app/globals.css` to match section 4.2.

---

## 0. Design direction

- **Mode: Operate.** Provenance is a workspace where people complete tasks: review cases, write, record, manage accounts. Scanability, consistency and the real usage scene come first. Ambition shows as precision and restraint.
- **One memorable element.** The amber primary button, set against ink and white, is the single strong visual move. Everything else stays quiet.
- **Font pairing.** Instrument Sans and Geist are both sans-serif. They must be told apart by weight, size and tracking, not by style. Check the pairing in the first built page before it spreads.

---

## 1. Product summary

Provenance is a learning and academic-integrity workspace for higher education. It is a front-end demonstration with no backend. All data is fictional and stored in the browser.

The rule that shapes every screen: **a writing signal is advisory.** It never changes a grade, blocks a submission or creates a finding on its own. A person reviews it, and the student can respond.

---

## 2. Users and roles

| Role | Goal | Main areas |
|---|---|---|
| **Administrator** | Oversee the institution, manage users, read the audit log, set privacy controls | Overview, Courses, Users & Roles, Integrity Reports, Institution Activity, Audit Log, Privacy & Settings |
| **Instructor** | Set work, review advisory signals, record coding sessions, export reports | Overview, My Courses, Assignments, Integrity Review, Coding Sessions, Reports |
| **Student** | Write and submit, practise code, replay sessions, see own activity | Overview, My Courses, My Assignments, Writing Workspace, Coding Lab, Replay Library, My Activity |

Each role sees only its own navigation and data. Access is checked in the interface only. This is a prototype rule, not a security boundary.

---

## 3. Design principles

1. **Advisory, never accusatory.** Every signal shows a score with plain-language reasons and a disclaimer.
2. **Data minimization.** Writing events store counts and timing. Typed, pasted and copied text is never stored.
3. **Human decides.** Instructors make review decisions. Student explanations stay on the record.
4. **Honest about demo status.** A visible demo badge and clear notices mark simulated features.
5. **Role-scoped by default.** Navigation, search and data all filter by role.
6. **Restrained color.** Ink and white do most of the work. Amber marks the action. Crimson marks danger, and nothing else.
7. **Accessible by construction.** Visible focus, labelled controls, semantic landmarks, reduced-motion support.

---

## 4. Visual foundations

### 4.1 Color

**Brand palette**

| Name | Hex | Role | Text use |
|---|---|---|---|
| Ink | `#030712` | Primary text, dark surfaces (code editor, terminal, replay player, sidebar if approved) | Text on white and amber |
| Amber | `#f5ab29` | Primary action fill, active navigation marker, warning chips | Never as text on white. Fill only, with ink text |
| White | `#ffffff` | Cards, dialogs, inputs, text on ink and crimson | Body text on light surfaces |
| Crimson | `#a60212` | Errors, destructive actions, elevated signal, follow-up required | Text on white and tints. Never on ink |

**Derived neutrals and tints (proposed; not part of the brand palette)**

| Name | Hex | Use |
|---|---|---|
| Canvas | `#F9FAFB` | Page background behind cards |
| Surface muted | `#F3F4F6` | Hover rows, toolbars, notice cards |
| Ink soft | `#4B5563` | Secondary text on any light surface, including tints |
| Muted | `#6B7280` | Captions and hints on white or canvas only |
| Border | `#E5E7EB` | Decorative dividers and card edges |
| Control border | `#6B7280` | Input, checkbox and switch outlines |
| Amber tint | `#FEF3DC` | Active navigation background, info banners |
| Crimson tint | `#FBEAEA` | Error banners, elevated-signal chip background |
| Accent hover | `#E0991F` | Primary button hover. Keeps ink text |

**How colors map to meaning**

| Meaning | Treatment |
|---|---|
| Primary action | Amber fill, ink text |
| Secondary action | White fill, ink text, control border |
| Danger | Crimson fill with white text, or crimson text on white |
| Warning | Amber chip with ink text |
| Active navigation | Amber left marker, ink bold text, amber tint background |
| Success | No green in the palette. Ink chip with white text and a check icon |
| Info | Neutral chip with ink-soft text and an info icon |
| Elevated advisory signal | Crimson text on crimson tint |
| Review suggested | Amber chip with ink text |
| Low advisory signal | Neutral chip with ink-soft text |

Status is never shown by color alone. Every chip and banner also has a text label, and most have an icon.

**Contrast rules**

Checked with the WCAG contrast script in the Apple design skill (section 14.1 gives the full table):

- Amber is a fill, never a text or outline color on white. Amber on white is about 2:1.
- Crimson is text or fill on white and tints, never on ink. Crimson on ink is about 2.5:1.
- Muted `#6B7280` is for white and canvas only. On the amber tint it falls below 4.5:1. Use ink soft on any tinted surface.
- `#E5E7EB` and `#9CA3AF` are not for controls or icons on white. They fall below 3:1. Use them only for decoration, and use the control border for anything the person has to find or operate.

### 4.2 Semantic tokens

Components use these names, not raw hex values. This is the practical form of "semantic tokens, never ad hoc colors."

| Token | Value | Maps to |
|---|---|---|
| `--color-text` | `#030712` | Ink |
| `--color-text-secondary` | `#4B5563` | Ink soft |
| `--color-text-muted` | `#6B7280` | Muted (white and canvas only) |
| `--color-text-on-dark` | `#ffffff` | White |
| `--color-text-on-dark-muted` | `#9CA3AF` | Muted-light on ink (7.9:1) |
| `--color-surface` | `#ffffff` | White |
| `--color-canvas` | `#F9FAFB` | Canvas |
| `--color-surface-muted` | `#F3F4F6` | Surface muted |
| `--color-dark` | `#030712` | Ink |
| `--color-action` | `#f5ab29` | Amber |
| `--color-action-hover` | `#E0991F` | Accent hover |
| `--color-action-text` | `#030712` | Ink on amber |
| `--color-accent-tint` | `#FEF3DC` | Amber tint |
| `--color-danger` | `#a60212` | Crimson |
| `--color-danger-tint` | `#FBEAEA` | Crimson tint |
| `--color-danger-text` | `#ffffff` | White on crimson |
| `--color-border` | `#E5E7EB` | Decorative line |
| `--color-border-control` | `#6B7280` | Control outline |
| `--color-focus-light` | `#030712` | Ink focus edge on light surfaces |
| `--color-focus-dark` | `#f5ab29` | Amber focus edge on dark surfaces |

### 4.3 Typography

| Role | Font | Weights | Use |
|---|---|---|---|
| Headings | **Instrument Sans** | 600, 700 | Page titles, section and card headings, dialog titles, the wordmark |
| Body and UI | **Geist** | 400, 500, 600 | Body text, labels, buttons, tables, navigation |
| Code | **Geist Mono** (proposed) | 400, 500 | Code editor, terminal, IDs, timestamps |

Both primary fonts are available through `next/font/google`.

| Element | Font and weight | Size | Line height |
|---|---|---|---|
| Body text | Geist 400 | 14px (16px on phones for inputs) | 1.55 |
| Page title | Instrument Sans 700 | 28px desktop, 24px phone | 1.2 |
| Section heading | Instrument Sans 600 | 18px | 1.3 |
| Card heading | Instrument Sans 600 | 15px | 1.3 |
| Button label | Geist 600 | 13px | 1.2 |
| KPI value | Instrument Sans 700 | 30px desktop, 26px phone | 1.1 |
| Label and metadata | Geist 500 | 12px | 1.4 |
| Small print | Geist 400 | 12px | 1.5 |
| Code editor | Geist Mono 400 | 12px | 1.6 |

Rules:

- **Sentence case everywhere.** No all-caps labels or eyebrows. Use a small label above a heading only when it tells the person something (for example, the role a page belongs to).
- **Measure.** Keep running text under about 72 characters per line. Notes and help text may run wider only if they stay short.
- **Weight carries the hierarchy.** Because both fonts are sans-serif, separate levels by weight and size first, and color second.

### 4.4 Spacing and layout

Use a 4px base with these steps: 4, 8, 12, 16, 24, 32, 48. Component gaps use 8 or 12. Card padding uses 16 (12 on phones). Section gaps use 24 or 32. Page padding is 24px on desktop and 16px on phones.

| Pattern | Behavior |
|---|---|
| Card grid | 1 column on phones, 2 on tablets and wide phones, 3 on desktop |
| KPI row | 2 columns on phones, 4 on desktop |
| Split layout | Stacked on narrow screens, main column plus side column on desktop |
| Writing workspace | Editor plus a 320px side column from 1080px |
| Coding lab | File list, editor, live preview and console; preview moves beside the code at 1240px |
| Maximum content width | 1280px |

### 4.5 Shape, elevation and focus

| Property | Value |
|---|---|
| Radius: buttons and inputs | 8px |
| Radius: cards | 12px |
| Radius: login card | 16px |
| Radius: dialogs | 16px (top corners only on phone sheets) |
| Radius: chips | Pill |
| Card edge | White card on canvas, with a soft ink-tinted shadow `0 1px 2px rgba(3,7,18,0.06)` |
| Overlay shadow | `0 12px 32px rgba(3,7,18,0.18)` for dialogs, popovers and the open drawer |
| Focus on light surfaces | `0 0 0 2px #ffffff, 0 0 0 4px #030712` |
| Focus on dark surfaces | `0 0 0 2px #030712, 0 0 0 4px #f5ab29` |

Amber is not a focus ring on white. It is about 2:1 there, below the 3:1 minimum for non-text indicators. The ink ring on white is 20:1.

### 4.6 Logo, icons and imagery

- **Logo:** the navy tile needs redrawing. Proposed: an ink tile with a white serif "P" and an amber check. Confirm the final mark before rollout.
- **Icons:** one consistent line family (24px grid, 1.5 to 1.7 stroke, rounded ends). Use SVG, never emoji. Decorative icons beside visible text are hidden from assistive technology. Icon-only buttons always have an accessible name.
- **Imagery:** none. The product has no photographs or illustrations.
- **Charts:** ink as the main series, amber as the second, and crimson only for elevated or problem values.

### 4.7 Motion

**Decide whether to animate, by how often a person sees it:**

| How often | Decision |
|---|---|
| Many times a day, keyboard actions (Ctrl+Space snippets, Escape, arrow keys in lists) | No animation |
| Tens of times a day (hover, list selection, tab switching) | Color change only, under 150ms, or none |
| Occasionally (dialogs, drawers, toasts, popovers) | Standard animation, 150 to 220ms |
| Rarely (first-run, celebrations) | Can add personality |

**Purpose.** Every animation must explain something: where a surface came from, what changed, or that the interface heard the person. Motion that only looks good is removed.

**Tokens**

| Token | Value | Use |
|---|---|---|
| `--duration-press` | 100ms | Pressed feedback on buttons and rows |
| `--duration-hover` | 150ms | Color and border changes |
| `--duration-enter` | 200ms | Toasts, popovers, menus |
| `--duration-drawer` | 220ms | Mobile navigation drawer |
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` (proposed) | Anything entering or responding |

**Behavior**

- **Pressed feedback is immediate.** A button responds on pointer down, not on release: `transform: scale(0.97)` for 100ms.
- **Popovers scale from their trigger.** Notifications and the account menu grow from the bell or the account button. **Dialogs stay centred** and fade with a small rise.
- **Toasts enter and leave from the same edge** (the bottom).
- **Animate only `transform` and `opacity`.** Name the exact properties in transitions. Never `transition: all`.
- **Reduced motion.** When the operating system asks for it, use fades or instant changes, and keep the replay player's progress visible.

---

## 5. Layout and navigation

### 5.1 App shell

**Desktop (941px and wider)**

```text
+-----------------+-----------------------------------------------+
| Logo            | Breadcrumb           [Search]   [Bell] [User] |
| Demo badge      +-----------------------------------------------+
|                 |                                               |
| Navigation      |  Page heading and actions                     |
| (role-specific) |  KPIs / toolbar / content                     |
|                 |                                               |
| Course context  |                                               |
| User button     |                                               |
+-----------------+-----------------------------------------------+
```

- The sidebar is sticky, 258px wide, and always visible. Proposed: ink background, white text, amber active marker.
- The top bar is sticky, white, with a thin border and the current page name, search, notifications and the account menu.

**Phone and tablet (940px and narrower)**

```text
+-----------------------------------------+
| [Menu]  Page title        [Bell] [User] |
| [Search full width               ]      |
+-----------------------------------------+
| Page content                            |
|                                         |
+-----------------------------------------+
```

- The sidebar becomes a drawer, 268px wide, that slides in from the left over an ink scrim at about 45% opacity. It closes when the person taps the scrim or changes page.
- The top bar wraps onto two rows.

### 5.2 Navigation order

Navigation lists only the pages the current role may use:

- **Administrator:** Overview, Courses, Users & Roles, Integrity Reports, Institution Activity, Audit Log, Privacy & Settings
- **Instructor:** Overview, My Courses, Assignments, Integrity Review (with an open-case count), Coding Sessions, Reports
- **Student:** Overview, My Courses, My Assignments, Writing Workspace, Coding Lab, Replay Library, My Activity

The active page has `aria-current="page"`, an amber left marker and an amber tint background.

### 5.3 Global search

- A search field in the top bar, starting at 2 characters.
- Shows up to 8 results: courses, assignments, people (administrators only), submissions and sessions, filtered by role.
- Arrow keys move through results, Enter opens one, and Escape clears the field. No animation on these keyboard actions.
- Choosing a course, assignment or submission opens its detail dialog. Other results go to their page.

### 5.4 Notifications and account menu

- **Bell:** opens notifications for the current role. Unread items show a crimson dot. Choosing one marks it read and opens its page or record.
- **Account menu:** shows the name, email and role, then four actions: Role settings, Reset demo data (with confirmation), About this demo, and Sign out.

### 5.5 Access rule

If someone opens a page their role cannot use, the shell shows a warning banner: "This page isn't available for your role." The address stays the same, and the page content is not shown. No server error code is returned.

---

## 6. Breakpoints

| Width | What changes |
|---|---|
| Up to 620px (phone) | Drawer navigation, two-row top bar, full-width buttons, bottom-sheet dialogs, 16px inputs, 44px touch targets |
| 621 to 940px (tablet) | Single-row top bar, two-column grids, narrower file rail in the code editor |
| 941px and wider (desktop) | Sticky sidebar, 24px page padding, scroll cues hidden |
| 980px and wider | Login page splits into two columns |
| 1080px and wider | Writing workspace and replay player go two-column; three-column card grids |
| 1240px and wider | Coding lab shows the live preview beside the code; three-column replay library |

Test at 375px, 768px, 1024px and 1440px, in portrait and landscape on phones.

---

## 7. Components

### 7.1 Core components

| Component | Purpose | Notes |
|---|---|---|
| Page heading | Title, one-line description, action buttons | Every page starts with one |
| KPI card | One metric, a label and an optional footnote | Summaries on most pages |
| Card | Container for a section | White, thin border, optional title |
| Data table | Scrollable table with a sticky header | Horizontal scroll on narrow screens, with a "scroll sideways" hint |
| Toolbar | Search box, filter dropdowns and a Clear button | Clear appears only when a filter is active |
| Empty state | Icon, title, message, optional action | Every list has one |
| Timeline | Ordered events with dots and times | Drafting events, case history, replay steps |
| Progress bar | Thin bar showing completion | Amber fill on a light track; percentage in text |
| Avatar | Initials in an ink circle with white text | Decorative; the name is always shown as text |
| Course card | Clickable course summary | Opens the course detail dialog |
| Code view | Read-only code block | Ink background; scrolls inside its own box |
| Tabs | Terminal, Output, Problems | Active tab has an amber underline |
| Switch | On and off setting | On track in ink, off track in a light grey with a control border |

### 7.2 Buttons

| Type | Look | Use |
|---|---|---|
| Primary | Amber fill, ink text | The main action in a section or dialog |
| Secondary | White fill, ink text, control border | Cancel, Close, other actions |
| Ghost | No border, ink-soft text | Low-emphasis actions |
| Danger | Crimson fill, white text | Destructive actions, always confirmed first |
| Icon | 40px square on desktop, 44px on phone | Close, notifications, menu; always labelled |

**States**

| State | Treatment |
|---|---|
| Default | As above |
| Hover | Primary darkens to `#E0991F`; secondary gets a surface-muted fill |
| Pressed | `scale(0.97)` for 100ms, on pointer down |
| Focus | The two-tone focus ring from section 4.5 |
| Disabled | 40% opacity, no pointer events, and the reason shown nearby (the disabled state is not the only signal) |

Each dialog places its primary action at the bottom right. Danger actions are always confirmed.

### 7.3 Status chips

**Advisory signal bands**

| Band | Score | Treatment | Label |
|---|---|---|---|
| Low | 0 to 29 | Light grey, ink-soft text | "Low signal" |
| Review suggested | 30 to 59 | Amber, ink text | "Review suggested" |
| Elevated | 60 to 100 | Crimson tint, crimson text | "Elevated signal" |

**Review states**

| State | Label | Treatment |
|---|---|---|
| No review yet | "No review yet" | Light grey |
| Awaiting review | "Awaiting review" | Light grey |
| Needs context | "Needs context" | Amber |
| Explanation received | "Explanation received" | Neutral with info icon |
| Cleared | "Cleared" | Ink, white text, check icon |
| Follow-up required | "Follow-up required" | Crimson, white text |

Other chips cover role (Administrator, Instructor, Student), assignment state (Open, Due soon, Submitted, Closed) and monitor state (Advisory on, Off).

### 7.4 Banners and notices

- **Info banner:** amber tint, ink text, for general guidance.
- **Warning banner:** amber tint with an amber left edge, for limits and permission problems.
- **Error banner:** crimson tint, crimson text, for failed actions.
- **Neutral banner:** surface muted, ink-soft text, for explanatory notes.
- **Notice card:** a white box with a title and a short paragraph, used for disclosures.

### 7.5 Charts

Charts are simple: a line chart for trends, a bar chart for comparisons, and horizontal distribution rows for shares. Each has a short label or note. Sample charts say so.

---

## 8. Overlays

### 8.1 Dialogs

All dialogs share one structure:

- **Header:** title, optional subtitle, close button. Stays visible while scrolling.
- **Body:** the content. Scrolls if long.
- **Footer:** action buttons, right-aligned. Stays visible while scrolling.

| Size | Width | Typical use |
|---|---|---|
| Slim | 480px | Confirmations |
| Default | 640px | Forms and short details |
| Wide | 840px | Course, assignment and case detail; checkpoint lists; previews |

On phones, every dialog becomes a bottom sheet with full-width footer buttons.

**Closing:** the close button, Escape and a click on the backdrop all close a dialog. Focus stays inside while it is open and returns to the trigger when it closes. Forms that hold unsaved input ask before closing (see section 15).

**Main dialogs**

| Dialog | Purpose | Size |
|---|---|---|
| Course detail | Assignments, sessions, announcements, roster | Wide |
| Course form | Create or edit a course | Default |
| Assignment detail | Instructions, due date, monitor disclosure, submissions | Wide |
| Assignment form | Create or edit, including the monitor switch | Default |
| Case review | Advisory signal, events, explanation, review decision | Wide |
| Student explanation | Add context to a submission (minimum 20 characters) | Default |
| User detail | View and edit an account; deactivate or reactivate | Default |
| Add user | Create a demo account | Default |
| Audit event | Show one log entry | Default |
| Session checkpoints | Steps of a recorded session | Wide |
| Start recording | Title and course for a simulated recording | Default |
| Capture checkpoint | Save a step with title, type, note and code | Wide |
| Draft preview | Read-only view of the draft | Wide |
| How signals work | Explain the scoring rules | Default |
| Monitor details | What is and is not recorded | Default |
| Role permissions | What each role can do | Wide |
| About this demo | Limits of the prototype | Default |
| Confirm | Yes or no for destructive actions | Slim |

### 8.2 Drawers, popovers and other overlays

| Overlay | Where | Behavior |
|---|---|---|
| Mobile navigation drawer | Phone and tablet | Slides in from the left. Closes on scrim tap or navigation |
| Notifications popover | Top bar | Grows from the bell. Closes on choosing an item, pressing the bell, Escape or an outside click |
| Account menu | Top bar or sidebar | Grows from the account button. Closes on Sign out, Escape or an outside click |
| Search results | Top bar | Opens under the search field. Closes on Escape or on choosing a result |
| Toast | Bottom centre | Ink background, white text, shown for 3.4 seconds. Polite announcement |
| Snippet panel | Code editor | Opens with Ctrl+Space or Cmd+Space, no animation. Enter inserts, Escape closes |

### 8.3 Feedback messages

- **Toasts** confirm saves, warn and report errors. They fade without a close button. A success toast uses the same words as the button that caused it (see section 13).
- **Inline alerts** on the sign-in page explain wrong or inactive accounts.
- **Field errors** sit next to the field they describe (see section 9).

---

## 9. Forms

### 9.1 Form rules

- Labels sit above fields and are linked to them. Placeholder text is never the label.
- Required fields are marked.
- Validation runs when the person submits, and a field's error clears as soon as the person fixes it.
- Errors appear next to the field, in crimson, with an icon and the text "what happened and how to fix it." Color is not the only signal.
- A failed submit keeps the dialog open. If more than one field is wrong, an error summary at the top lists each problem and links to its field, and focus moves to the summary.
- Password fields allow paste and password managers. Show/Hide is available.
- Writing actions are synchronous. There are no spinners.

### 9.2 Key form rules

| Form | Rule |
|---|---|
| Sign in | Email and password must match a seeded account, and the account must be active |
| Course | Course code and title are required |
| Assignment | Title and instructions are required. The due date is required (currently not enforced). Monitor on by default for new assignments |
| Writing submit | At least 40 words |
| Student explanation | At least 20 characters |
| Final review decision ("Clear flag" or "Follow-up required") | Reviewer note of at least 10 characters, visible to the student |
| Recording step | Title is required |
| Session title | Required before recording starts |

### 9.3 Filters

Every list uses the same filter pattern: a search box and one or more dropdowns, updated live. A Clear button appears when at least one filter is active. Empty results show the empty state with a Clear filters button.

---

## 10. Pages

| ID | Page | Path | Who | Purpose |
|---|---|---|---|---|
| PG-01 | Sign in | `/` | Everyone | Choose a demo account or sign in with email and password |
| PG-02 | Overview | `/overview` | All roles | Role-specific summary and next actions |
| PG-03 | Courses | `/courses` | All roles | Browse course cards; create or edit courses |
| PG-04 | Assignments | `/assignments` | Instructor, Student | Assignments with due dates and monitor status |
| PG-05 | Writing Workspace | `/writing` | Student | Write, save, preview and submit; see the signal and events |
| PG-06 | Coding Lab | `/coding` | Student | Edit a project, run a simulated runner, see a live preview |
| PG-07 | Integrity Review | `/integrity` | Instructor, Administrator | Cases with band, explanation and review state |
| PG-08 | Coding Sessions | `/sessions` | Instructor | Record, capture and save simulated coding sessions |
| PG-09 | Replay Library | `/replay` | Student | Recorded sessions with progress and sort options |
| PG-10 | Replay Player | `/replay/[id]` | Student | Play a session step by step, with captions and a personal code copy |
| PG-11 | Reports | `/reports` | Instructor | Charts and a per-assignment summary; CSV export |
| PG-12 | Users & Roles | `/users` | Administrator | Account directory; add, view, deactivate, reactivate |
| PG-13 | Audit Log | `/audit` | Administrator | Searchable activity history with CSV export |
| PG-14 | Activity | `/activity` | Administrator, Student | Institution charts, or personal activity |
| PG-15 | Privacy & Settings | `/settings` | Administrator | Consent switches, retention setting, security status notes |
| System | Not found and error | Any | Everyone | A card with a way back to the overview |

### 10.1 Standard page layout

1. **Page heading:** title, one-line description, actions on the right.
2. **Notice (when needed):** a banner about demo limits or advisory scoring.
3. **KPI row (when needed):** three or four summary cards.
4. **Toolbar:** search and filters.
5. **Main content:** a table, card grid or two-column layout.
6. **Fine print:** a short note about the data or the rules.

### 10.2 Writing workspace (PG-05)

- **Left column:** a document editor with a toolbar (bold, italic, underline, heading, lists, undo, redo), a title field, a writing area, and a footer with word count and Preview, Save draft and Submit. Submit is the amber primary action. Assignment details sit below.
- **Right column:** the advisory signal (score out of 100, band chip, reasons), a "How this works" link, a drafting timeline with counts and times, and the student explanation card.
- **On phones:** the side column stacks below the editor.

### 10.3 Coding lab (PG-06)

- **Left:** project selector, file list and a task brief with a checklist.
- **Centre:** code editor on an ink background, with line numbers, syntax colors and a Run button.
- **Bottom:** console with Terminal, Output and Problems tabs.
- **Right (1240px and wider):** live web preview with Desktop and Phone views.

---

## 11. Key user flows

**Sign in:** choose a demo role or enter credentials. Wrong or inactive accounts get an inline alert. Success shows a toast and opens the Overview.

**Write and submit (Student):** open the Writing Workspace and choose an assignment. Write and press Save draft. Press Submit. Fewer than 40 words shows a warning. Confirm in the dialog, and a toast reports that the signal does not change the grade. Optionally add an explanation.

**Review a case (Instructor):** open Integrity Review and select a case. Read the score, reasons, events and explanation. Choose a decision. Final decisions need a note of at least 10 characters. The decision is saved, the history updates, and the student can see it.

**Record and replay a session:** the instructor starts a simulated recording with a title and course, captures steps or adds explanation markers, and finishes. Students are notified. The student opens the Replay Library, chooses a session, and plays, pauses or jumps through steps. The student may save a personal copy of the code without changing the instructor's version.

**Create a course or assignment:** press New, fill in the required fields, and submit. Missing fields are named next to each field. On success the dialog closes, a toast confirms, and the new item appears.

---

## 12. States and feedback

| State | How it is shown |
|---|---|
| Empty list | Centred message with an icon and, where useful, the action that fills it. Filtered lists add Clear filters |
| Loading | Pages render at once because data is local. No spinner |
| Validation error | Field error next to the field, plus an error summary for multiple problems. Dialog stays open |
| Sign-in error | Inline alert with `role="alert"` in crimson |
| Permission denied | Warning banner in the shell; the page is not shown |
| Record not found | "Session not found" card with a Back to library button |
| Storage unavailable | Warning banner on the Administrator overview and a status line in Privacy & Settings |
| Page not found | Card with a link back to the overview |
| Unexpected error | Card with Try again and Back to overview |
| Demo content | Sample tags on charts, notices on simulated features, a demo badge in the sidebar |

---

## 13. Content and voice

These rules come from the copy guidance in the installed skills (frontend-design, taste-skill).

- **Name things the way the person would.** "Integrity review," not "signal ingestion." "Replay," not "playback subsystem."
- **Buttons are a verb and an object.** "Save changes," "Create course," "Submit explanation." Never "OK," "Submit" alone or "Continue" with no object.
- **The same name runs through the flow.** The button says "Submit," the confirm says "Submit writing," and the toast says "Writing submitted." Do not switch words between steps.
- **Errors say what happened and how to fix it.** No apology, no "Oops." Good: "Add at least 40 words to submit." Avoid: "Something went wrong."
- **Empty states invite action.** Say what will appear here and how to start it.
- **Qualify automated results.** Use "advisory," "simulated," "not a detector," "not evidence of misconduct."
- **Show time zones.** Times read "Asia/Manila" where the deadline matters.
- **Active voice, short sentences, sentence case.**

| Instead of | Use |
|---|---|
| Submit | Submit writing |
| Something went wrong. | Couldn't save the draft. Check your connection and try again. |
| No data | No assignments match these filters. |
| Signal flagged | Review suggested. A person will review it. |
| Are you sure you want to delete this? | Discard this recording? Its checkpoints will be lost. |

---

## 14. Accessibility

**Target:** WCAG 2.2 Level AA.

### 14.1 Contrast of the brand palette

Ratios are calculated from the hex values with the WCAG relative-luminance formula. Pass or fail for each pair was checked with the contrast script from the Apple design skill.

| Foreground | Background | Ratio | Result | Allowed use |
|---|---|---|---|---|
| Ink `#030712` | White `#ffffff` | 20.1:1 | Pass | All body text |
| White `#ffffff` | Ink `#030712` | 20.1:1 | Pass | Text on dark surfaces |
| Ink `#030712` | Amber `#f5ab29` | 10.3:1 | Pass | Primary buttons, amber chips |
| Ink `#030712` | Accent hover `#E0991F` | 8.4:1 | Pass | Primary button hover |
| Crimson `#a60212` | White `#ffffff` | 8.0:1 | Pass | Error and danger text |
| White `#ffffff` | Crimson `#a60212` | 8.0:1 | Pass | Danger button text |
| Crimson `#a60212` | Crimson tint `#FBEAEA` | 6.8:1 | Pass | Elevated-signal chip, error banner |
| Ink soft `#4B5563` | White `#ffffff` | 7.6:1 | Pass | Secondary text |
| Ink soft `#4B5563` | Surface muted `#F3F4F6` | 6.9:1 | Pass | Secondary text on hover rows and notices |
| Ink soft `#4B5563` | Amber tint `#FEF3DC` | 6.9:1 | Pass | Secondary text on info banners |
| Ink `#030712` | Amber tint `#FEF3DC` | 18.3:1 | Pass | Text on the active navigation item |
| Muted `#6B7280` | White `#ffffff` | 4.8:1 | Pass | Captions, hints, table headers |
| Muted `#6B7280` | Canvas `#F9FAFB` | 4.6:1 | Pass | Captions on the page background |
| Muted `#6B7280` | Surface muted `#F3F4F6` | 4.4:1 | **Fail** | Use ink soft instead |
| Muted `#6B7280` | Amber tint `#FEF3DC` | 4.4:1 | **Fail** | Use ink soft instead |
| Muted-light `#9CA3AF` | Ink `#030712` | 7.9:1 | Pass | Secondary text on dark surfaces |
| Amber `#f5ab29` | White `#ffffff` | 2.0:1 | **Fail** | Not for text or focus on white |
| Crimson `#a60212` | Ink `#030712` | 2.5:1 | **Fail** | Not for text on dark surfaces |
| Border `#E5E7EB` | White `#ffffff` | Below 3:1 | **Fail** as a control edge | Decoration only |
| Muted-light `#9CA3AF` | White `#ffffff` | Below 3:1 | **Fail** as a control edge | Not for borders or icons on white |
| Control border `#6B7280` | White `#ffffff` | 4.8:1 | Pass (3:1 needed) | Input, checkbox and switch outlines |
| Focus ink `#030712` | White `#ffffff` | 20.1:1 | Pass (3:1 needed) | Focus ring on light surfaces |
| Focus amber `#f5ab29` | Ink `#030712` | 10.3:1 | Pass (3:1 needed) | Focus ring on dark surfaces |

Rule from the table: **muted text is only for white and canvas.** Everything placed on a tint uses ink soft.

### 14.2 Status

| Area | Status | Notes |
|---|---|---|
| Landmarks and headings | Met | Navigation, top bar, main content; one H1 per page |
| Skip link | Met | First focusable item |
| Focus visibility | Met by design | Two-tone ring for light and dark surfaces; check in the rendered app |
| Dialog focus | Met | Focus trapped while open, returned on close |
| Keyboard use of search and editors | Met | Arrows, Enter, Escape, Tab handled |
| Text contrast | Met by palette | All pairs in 14.1 marked Pass are safe as used |
| Labels | Partly met | Most controls labelled; a few fields lack a linked label |
| Error identification | Partly met | Most forms report errors with toasts only, not next to fields |
| Status messages | Partly met | Toasts are announced; word count and replay captions are not |
| Target size | Partly met | Replay timeline ticks and some switches fall below 24px; phone targets must reach 44px |
| Reduced motion | Met | Shortened when the system asks |
| Popover keyboard behavior | Partly met | Notifications and account menu do not close on Escape or outside click |
| Charts and progress bars | Partly met | No text alternative or progress role |

### 14.3 Pre-delivery checklist

Adapted from the pre-delivery checklist in the ui-ux-pro-max skill. Run it before any screen ships.

- [ ] Tested at 375px, 768px, 1024px and 1440px, and in landscape on a phone
- [ ] Reduced motion on, and text set to the largest system size, with no layout breakage
- [ ] Every interactive element has a visible pressed state that does not shift the layout
- [ ] Phone touch targets are at least 44×44px; desktop targets at least 24×24px
- [ ] Icons are SVG from one family; decorative icons are hidden from assistive technology
- [ ] Icon-only buttons have an accessible name and announce pressed or expanded state
- [ ] Every colored status also has a text label
- [ ] Form errors appear next to their field, with an error summary when there are several
- [ ] Focus order matches visual order; sticky bars do not hide focused elements
- [ ] Every drag or swipe interaction has a button or keyboard alternative
- [ ] Modal and drawer scrims keep the content behind them readable as context
- [ ] Button names and the toast or dialog title that follow them use the same words

---

## 15. Known issues to fix

Ordered by impact:

1. **Editing a user does not save.** The email field is not read, so the Save button does nothing and shows no error.
2. **Add user fails silently** when name or email is empty.
3. **Hidden mobile navigation stays reachable** by keyboard because it is only moved off screen.
4. **Notifications and account menu** do not close on Escape or outside click, and do not trap focus.
5. **Most form errors are toasts only.** Errors should appear next to the field, with an error summary for multiple problems.
6. **Forms close without a warning** when a person presses Escape after typing.
7. **Replay progress saves only on jumps.** Scrubbing and playback are not saved, and the replay analytics setting is not checked.
8. **Administrators can reach assignment results** from search, but the Assignments page is not in their navigation.
9. **Replay timeline ticks** are smaller than the 24px minimum, and phone targets are below 44px.
10. **Placeholder text in the writing area** must use the muted color on white, not a lighter grey.
11. **Captions and progress** are not announced to screen readers.
12. **Brand migration:** the code still uses the previous fonts and navy palette, and the logo tile needs redrawing.

---

## 16. Open questions

1. **Success and info colors.** The palette has no green or blue. The ink-chip approach for success is proposed. Is it acceptable, or should a fifth color be added?
2. **Sidebar.** Ink background, or white for a lighter feel?
3. **Code font.** Is Geist Mono acceptable?
4. **Font pairing.** Both fonts are sans-serif. Is a clear visual difference achieved through weight and size, or should one font change?
5. **Dark theme.** With ink as the text color, a dark theme is practical. In scope for this capstone, or light only?
6. **Logo.** Confirm the final mark: ink tile, white "P", amber check.
7. Should administrators have read access to the assignment, writing and replay pages for oversight?
8. Should the "Replay" button in the course detail open the student player, an instructor preview, or the library?
9. Should replay progress be saved only when the replay consent switch is on?
10. Should CSV exports from the audit log also create an audit entry, as the other exports do?

---

## Appendix A. How this document was checked

**Skills used**

| Skill | What it contributed |
|---|---|
| anthropics/skills: frontend-design | Copy rules (verb-and-object buttons, one name per action, no all-caps labels), the warning against generic defaults, and the line-length guidance |
| Leonxlnx/taste-skill | Copy hierarchy and "say what happens" rules. Its marketing-page layout rules were not applied, because Provenance is an app |
| nextlevelbuilder/ui-ux-pro-max-skill | Pre-delivery checklist (section 14.3), 44px phone touch targets, semantic token approach, error-summary pattern |
| pbakaus/impeccable | Design mode (Operate), "one memorable element," and the rule that brand choices are kept |
| emilkowalski/skills: emil-design-eng | Motion decision by frequency, no animation on keyboard actions, popovers scale from trigger, `transform` and `opacity` only |
| emilkowalski/skills: apple-design | Immediate pressed feedback, drag and direct manipulation rules |
| dickwu/apple-design-skill | The contrast script used for every pair in section 14.1 |

**Tool results**

- The ui-ux-pro-max design-system search returned a navy and Crimson Pro palette with a newsletter layout. It does not fit Provenance or the new brand, so its colors and layout were not applied. Its checklist items were.
- The contrast script found that the first draft's canvas (`#F3F4F6`) failed for muted text, and that muted text on the amber tint also failed. Both are corrected above.

**Not verified**

- The app was not rendered. Focus rings, pressed states and motion are specified but not seen.
- Instrument Sans and Geist were not tested together on a rendered page.
- The Apple skill's Apple-specific guidance (Liquid Glass, iOS sizing) does not apply to this web app and was not used.
