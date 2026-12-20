# Provenance: UI/UX Fundamentals

A guide to the look, structure, flows, responsive behavior and accessibility of the Provenance prototype. The visual tokens and technical design are in `DESIGN.md`.

**Source of truth for behavior:** `provenance/outputs/provenance-prototype.html`, built from `provenance/src/`. The prototype is a front-end demonstration with fictional data in browser storage. It has no backend.

---

## 0. Design direction

- **Mode: Operate.** Provenance is a workspace where people complete tasks: review cases, write, record, manage accounts. Scanability, consistency and the real usage scene come first. Ambition shows as precision and restraint.
- **One memorable element.** The red primary button, set against ink and white, is the single strong visual move. Everything else stays quiet.
- **Font pairing.** Instrument Sans and Geist are both sans-serif. They must be told apart by weight, size and tracking, not by style.
- **Advisory, never accusatory.** Every writing signal is a helper, never a verdict.

---

## 1. Product summary

Provenance is a learning and academic-integrity workspace for higher education. It is a front-end demonstration with no backend. All data is fictional and stored in the browser.

The rule that shapes every screen: **a writing signal is advisory.** It never changes a grade, blocks a submission or creates a finding on its own. A person reviews it, and the student can respond.

---

## 2. Users and roles

| Role | Goal | Main areas |
|---|---|---|
| **Administrator** | Oversee the institution, manage users, read the audit log, set privacy controls | Overview, Courses, Students and instructors, Users and roles, Integrity review, Institution activity, Audit log, Privacy and settings |
| **Instructor** | Set work, review advisory signals, record coding sessions, export reports | Overview, My courses, My students, Assignments, Integrity review, Coding sessions, Reports |
| **Student** | Write and submit, practise code, replay sessions, see own activity | Overview, My courses, My assignments, Replay library, My activity. Each assignment in My assignments opens its workspace by type: Essay opens the writing editor, Coding opens the coding lab, Other shows details and submission. |

Each role sees only its own navigation and data. Access is checked in the interface only. This is a prototype rule, not a security boundary.

---

## 3. Design principles

1. **Advisory, never accusatory.** Every signal shows a score with plain-language reasons and a disclaimer.
2. **Data minimization.** Writing events store counts and timing. Typed, pasted and copied text is never stored.
3. **Human decides.** Instructors make review decisions. Student explanations stay on the record.
4. **Honest about demo status.** A visible demo badge and clear notices mark simulated features.
5. **Role-scoped by default.** Navigation, search and data all filter by role.
6. **Restrained color.** Ink and white do most of the work. Red marks the action. Amber marks a warning. Crimson marks danger, and nothing else.
7. **Accessible by construction.** Visible focus, labelled controls, semantic landmarks, reduced-motion support and 44px phone targets.

---

## 4. Visual foundations

### 4.1 Color

**Brand palette**

| Name | Hex | Role | Text use |
|---|---|---|---|
| Ink | `#171717` | Primary text, dark surfaces (sidebar, code editor, terminal, replay player, sign-in brand panel) | Text on white and amber |
| Red | `#B71C1C` | Primary action fill, all badges and chips, logo left half | White text on red at 6.6:1. Never red text on white |
| Amber | `#f5ab29` | Active navigation tint, warning banners, progress fill, logo right quarter | Never as text on white. Fill only, with ink text |
| White | `#ffffff` | Cards, dialogs, inputs, text on ink, red and crimson | Body text on light surfaces |
| Crimson | `#a60212` | Errors, danger buttons, destructive actions | Text on white and tints. Never on ink |

**Derived neutrals and tints**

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
| Accent hover | `#E0991F` | Amber hover for the active marker and warning chips. Keeps ink text |
| Red hover | `#8E1414` | Primary button hover. Keeps white text |

**How colors map to meaning**

| Meaning | Treatment |
|---|---|
| Primary action | Red fill, white text |
| Badges and status chips | Red fill, white text, label and icon |
| Secondary action | White fill, ink text, control border |
| Danger | Crimson fill with white text, or crimson text on white |
| Warning | Amber chip with ink text |
| Active navigation | Ink bold text, amber tint background |
| Success | No green in the palette. Ink chip with white text and a check icon |
| Info | Neutral chip with ink-soft text and an info icon |
| Elevated advisory signal | Crimson text on crimson tint |
| Review suggested | Amber chip with ink text |
| Low advisory signal | Neutral chip with ink-soft text |

Status is never shown by color alone. Every chip and banner also has a text label, and most have an icon.

**Contrast rules**

- Amber is a fill, never a text or outline color on white. Amber on white is about 2:1.
- Red is a button and badge fill, always with white text at 6.6:1. Red never sets small text on white. Crimson carries danger text.
- Crimson is text or fill on white and tints, never on ink. Crimson on ink is about 2.5:1.
- Muted `#6B7280` is for white and canvas only. On the amber tint it falls below 4.5:1. Use ink soft on any tinted surface.
- `#E5E7EB` and `#9CA3AF` are not for controls or icons on white. They fall below 3:1. Use them only for decoration, and use the control border for anything the person has to find or operate.

### 4.2 Semantic tokens

Components use these names, not raw hex values.

| Token | Value | Maps to |
|---|---|---|
| `--color-text` | `#171717` | Ink |
| `--color-text-secondary` | `#4B5563` | Ink soft |
| `--color-text-muted` | `#6B7280` | Muted (white and canvas only) |
| `--color-text-on-dark` | `#ffffff` | White |
| `--color-text-on-dark-muted` | `#9CA3AF` | Muted-light on ink (7.9:1) |
| `--color-surface` | `#ffffff` | White |
| `--color-canvas` | `#F9FAFB` | Canvas |
| `--color-surface-muted` | `#F3F4F6` | Surface muted |
| `--color-dark` | `#171717` | Ink |
| `--color-action` | `#f5ab29` | Amber |
| `--color-action-hover` | `#E0991F` | Accent hover |
| `--color-action-text` | `#171717` | Ink on amber |
| `--color-action-solid` | `#B71C1C` | Red (primary button fill and badge fill) |
| `--color-action-solid-hover` | `#8E1414` | Red hover |
| `--color-action-solid-text` | `#ffffff` | White on red |
| `--color-accent-tint` | `#FEF3DC` | Amber tint |
| `--color-danger` | `#a60212` | Crimson |
| `--color-danger-tint` | `#FBEAEA` | Crimson tint |
| `--color-danger-text` | `#ffffff` | White on crimson |
| `--color-border` | `#E5E7EB` | Decorative line |
| `--color-border-control` | `#6B7280` | Control outline |
| `--color-focus-light` | `#171717` | Ink focus edge on light surfaces |
| `--color-focus-dark` | `#f5ab29` | Amber focus edge on dark surfaces |

### 4.3 Typography

| Role | Font | Weights | Use |
|---|---|---|---|
| Headings | **Instrument Sans** | 600, 700 | Page titles, section and card headings, dialog titles, the wordmark |
| Body and UI | **Geist** | 400, 500, 600 | Body text, labels, buttons, tables, navigation |
| Code | **Geist Mono** | 400, 500 | Code editor, terminal, IDs, timestamps |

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

- **Sentence case everywhere.** No all-caps labels or eyebrows. Use a small label above a heading only when it tells the person something.
- **Measure.** Keep running text under about 72 characters per line.
- **Weight carries the hierarchy.** Because both fonts are sans-serif, separate levels by weight and size first, and color second.

### 4.4 Spacing and layout

Use a 4px base with steps at 4, 8, 12, 16, 24, 32 and 48. Component gaps use 8 or 12. Card padding uses 16 (12 on phones). Section gaps use 24 or 32. Page padding is 24px on desktop and 16px on phones.

| Pattern | Behavior |
|---|---|
| Card grid | 1 column on phones, 2 on tablets and wide phones, 3 on desktop |
| KPI row | 2 columns on phones, 4 on desktop |
| Split layout | Stacked on narrow screens, main column plus side column on desktop |
| Essay workspace | Editor plus a 280px side column from 980px; 320px from 1080px |
| Replay player | Full-page player that fills the page beside the sidebar. From 1080px the student editor is on the left and the instructor editor is on the right; each has its console below the editor and a web viewer only for HTML and CSS sessions. A time slider with section markers, icon-only time controls and a time readout sit at the bottom of the instructor editor frame. Below 1080px the editors use a two-tab switcher. Replay and Project files tabs sit above the panes |
| Coding lab | File rail, editor, live preview and console; rail 260px at 941–1239px and 280px at 1240px; preview moves beside the code at 1240px. Editor and Project files tabs sit above the workspace; on phones the editor comes before the file rail |
| Content width | Fills the main column beside the sidebar; pages keep 24px desktop and 16px phone padding |

### 4.5 Shape, elevation and focus

| Property | Value |
|---|---|
| Radius: buttons and inputs | 8px |
| Radius: cards | 12px |
| Radius: login card | 16px |
| Radius: dialogs | 16px (top corners only on phone sheets) |
| Radius: chips | Pill |
| Card edge | White card on canvas, with a soft ink-tinted shadow `0 1px 2px rgba(23,23,23,0.06)` |
| Overlay shadow | `0 12px 32px rgba(23,23,23,0.18)` for dialogs, popovers and the open drawer |
| Focus on light surfaces | `0 0 0 2px #ffffff, 0 0 0 4px #171717` |
| Focus on dark surfaces | `0 0 0 2px #171717, 0 0 0 4px #f5ab29` |

Amber is not a focus ring on white. It is about 2:1 there, below the 3:1 minimum for non-text indicators. The ink ring on white is 20:1.

### 4.6 Logo, icons and imagery

- **Logo:** the Provenance mark. It has a red left half (`#B71C1C`) and an amber right top quarter, with no background.
- **Icons:** one consistent line family (24px grid, 1.5 to 1.7 stroke, rounded ends). Use SVG, never emoji. Decorative icons beside visible text are hidden from assistive technology. Icon-only buttons always have an accessible name.
- **Imagery:** the sign-in brand panel shows one photograph of the campus gate, held behind a wash (86% white in light mode, 84% ink in dark mode) so the brand text stays readable. There are no other photographs or illustrations.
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
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Anything entering or responding |

**Behavior**

- **Pressed feedback is immediate.** A button responds on pointer down, not on release: `transform: scale(0.97)` for 100ms.
- **Popovers scale from their trigger.** Notifications and the account menu grow from the bell or the account button. **Dialogs stay centred** and fade with a small rise.
- **Toasts enter and leave from the same edge** (the bottom).
- **Animate only `transform` and `opacity` for movement and state changes.** Hover colors and borders may change in under 150ms with named properties. Never animate width, height, top, left or max-width, and never use `transition: all`.
- **Reduced motion.** When the operating system asks for it, use fades or instant changes, and keep the replay player's progress visible.

---

## 5. Layout and navigation

### 5.1 App shell

**Desktop (941px and wider)**

```text
+-----------------+-----------------------------------------------+
| Logo            | Page title           [Search]   [Bell] [User] |
| Demo badge      +-----------------------------------------------+
|                 |                                               |
| Navigation      |  Page heading and actions                     |
| (role-specific) |  KPIs / toolbar / content                     |
|                 |                                               |
| User button     |                                               |
+-----------------+-----------------------------------------------+
```

- The sidebar is sticky, 258px wide, and visible by default. It has a white background with ink text in the light theme, and an ink background with white text in the dark theme. The active item uses the amber tint.
- A toggle in the sidebar header collapses it to a 72px icon-only rail. Icons stay clickable, labels remain available to screen readers, and hover and focus titles show each page name. The toggle expands the rail again. The state stays in page memory.
- The top bar is sticky, white in the light theme and ink in the dark theme, with a thin border and the current page name, search, the theme button, notifications and the account menu. The theme button switches between light and dark, and the sign-in page has the same button in its top-right corner. The choice stays in page memory.
- Page content fills the main column beside the sidebar. It does not use a 1280px cap. Desktop padding is 24px and phone padding is 16px.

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

- The sidebar becomes a drawer, 268px wide, that slides in from the left over an ink scrim at about 45% opacity. It closes when the person taps the scrim, presses Escape or changes page.
- The top bar wraps onto two rows on phones and stays on one row on tablets.
- Below the top bar, a term bar holds a Term label and one dropdown. The chosen option shows the academic year, semester and status, for example "AY 2026–2027 · 1st semester · Current". Administrators can pick any term. Instructors and Students can pick only terms where they have records. A past term shows a neutral banner: "This term is past. Records are read-only." The term bar is hidden while the Replay player is open, so the player fills the page under the top bar.

### 5.2 Navigation order

Navigation lists only the pages the current role may use:

- **Administrator:** Overview, Courses, Students and instructors, Users and roles, Integrity review, Institution activity, Audit log, Privacy and settings
- **Instructor:** Overview, My courses, My students, Assignments, Integrity review (with an open-case count), Coding sessions, Reports
- **Student:** Overview, My courses, My assignments, Replay library, My activity. Writing workspace and Coding lab are no longer separate navigation items. Old `#/writing` and `#/coding` hashes redirect to `#/assignments`.

The active page has `aria-current="page"`, ink bold text and an amber tint background. There is no amber left marker.

### 5.3 Global search

- A search field in the top bar, starting at 2 characters.
- Shows up to 8 results: courses, assignments, people (administrators only), submissions and sessions, filtered by role.
- Arrow keys move through results, Enter opens one, and Escape clears the field. No animation on these keyboard actions.
- Choosing a course, assignment or submission opens its detail dialog. Other results go to their page.
- Placeholder: "Search courses, people, work" at 941px and wider; "Search" at 940px and narrower. The accessible label is always "Search Provenance".

### 5.4 Notifications and account menu

- **Bell:** opens notifications for the current role. Unread items show a crimson dot. Choosing one marks it read and opens its page or record.
- **Account menu:** shows the name, email and role, then four actions: Role settings, Reset demo data (with confirmation), About this demo, and Sign out.

### 5.5 Access rule

If someone opens a page their role cannot use, the shell shows a warning banner: "This page isn't available for your role." The address stays the same, and the page content is not shown. No server error code is returned.

---

## 6. Breakpoints

| Width | What changes |
|---|---|
| Up to 620px (phone) | Drawer navigation, two-row top bar, full-width buttons, bottom-sheet dialogs, 16px inputs, 44px touch targets, stacked table cards, 4-column Writing toolbar, compact sign-in brand, one-row term bar, stacked list rows with full-width buttons, Coding lab editor before the file rail |
| 621 to 940px (tablet) | Single-row top bar, two-column grids, sticky table action column, short search placeholder, narrower Coding lab rail, page heading and actions on one row, wider first table column, wrapping card headings |
| 941px and wider (desktop) | Sticky sidebar, 24px page padding, scroll cues hidden, Coding lab file rail 260px |
| 980px and wider | Login page splits into two columns; Writing workspace goes two-column with a 280px side column |
| 1080px and wider | Writing workspace side column grows to 320px; replay editors sit side by side with the student on the left and the instructor on the right (below 1080px a two-tab switcher shows My code or Instructor's code); three-column card grids |
| 1240px and wider | Coding lab file rail 280px; live preview beside the code; three-column replay library |

Test at 375px, 768px, 1024px and 1440px, in portrait and landscape on phones.

---

## 7. Components

### 7.1 Core components

| Component | Purpose | Notes |
|---|---|---|
| Page heading | Title, one-line description, action buttons | Every page starts with one |
| KPI card | One metric, a label and an optional footnote | Summaries on most pages |
| Card | Container for a section | White, thin border, optional title |
| Data table | Table with a sticky header | Scrolls at tablet width with a sticky action column; becomes labelled stacked cards at phone width |
| Toolbar | Search box, filter dropdowns and a Clear button | Clear appears only when a filter is active |
| Empty state | Icon, title, message, optional action | Every list has one |
| Timeline | Ordered events with dots and times | Drafting events, case history, replay steps |
| Progress bar | Thin bar showing completion | Amber fill on a light track; percentage in text |
| Avatar | Initials in an ink circle with white text | Decorative; the name is always shown as text |
| Course card | Clickable course summary with subject, section, instructor and student count | Opens the course detail dialog |
| Section card | Subject, section, instructor, term and student roster | Shown on Students and instructors and My students; roster table stacks on phones |
| Code view | Read-only code block | Ink background; scrolls inside its own box |
| Tabs | Terminal, Output and Problems; Editor and Project files; Replay and Project files | Active tab has an amber underline. Tab labels are nouns, and arrow keys, Home and End move between tabs |
| Switch | On and off setting | On track in ink, off track in a light grey with a control border |

### 7.2 Data tables

- **Desktop (941px and wider):** the table fits the content width. The header is sticky inside the table box. The "Scroll sideways" hint is hidden.
- **Tablet (621–940px):** the table scrolls sideways inside its box. The "Scroll sideways" hint shows. Tables with an action column keep the last action column sticky on the right with a surface background and a left divider. The Role settings table has no action column, so it does not use the sticky column.
- **Phone (620px and narrower):** each row becomes a card with a surface background, border, radius and card shadow. Each value has a visible label above it from the column header. The action button fills the card width. The "Scroll sideways" hint is hidden. The table keeps its header and cell roles for assistive technology.

### 7.3 Buttons

| Type | Look | Use |
|---|---|---|
| Primary | Red fill, white text | The main action in a section or dialog |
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

**Replay transport icons.** Back 10 sec, Play or Pause, and Forward 10 sec in the replay control bar are icon-only buttons with no border and a transparent background. They show only the icon, in the panel text color, with a round panel hover highlight.

### 7.4 Status chips

**Advisory signal bands**

| Band | Score | Treatment | Label |
|---|---|---|---|
| Low | 0 to 29 | Red fill, white text, info icon | "Low signal" |
| Review suggested | 30 to 59 | Red fill, white text, search icon | "Review suggested" |
| Elevated | 60 to 100 | Red fill, white text, alert icon | "Elevated signal" |

**Review states**

| State | Label | Treatment |
|---|---|---|
| No review yet | "No review yet" | Red fill, white text |
| Awaiting review | "Awaiting review" | Red fill, white text |
| Needs context | "Needs context" | Red fill, white text, clock icon |
| Explanation received | "Explanation received" | Red fill, white text, info icon |
| Cleared | "Cleared" | Red fill, white text, check icon |
| Follow-up required | "Follow-up required" | Red fill, white text, flag icon |

Every badge and chip uses the brand red fill with white text. The label and its icon carry the state, so color never stands alone. Other chips cover role (Administrator, Instructor, Student), assignment type (Essay, Coding, Other), assignment state (Open, Due soon, Submitted, Closed), monitor state (Advisory on, Off) and term state (Current, Past, Upcoming). Term chips use text labels, with no green: Current has a check, Past has a lock and Upcoming has a clock. The demo badge, chart tags and count badges use the same red.

### 7.5 Banners and notices

- **Info banner:** amber tint, ink text, for general guidance.
- **Warning banner:** amber tint with an amber left edge, for limits and permission problems.
- **Error banner:** crimson tint, crimson text, for failed actions.
- **Neutral banner:** surface muted, ink-soft text, for explanatory notes.
- **Notice card:** a white box with a title and a short paragraph, used for disclosures.

### 7.6 Charts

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
| Wide | 840px | Assignment and case detail; checkpoint lists; previews |

On phones, every dialog becomes a bottom sheet with full-width footer buttons.

**Closing:** the close button, Escape and a click on the backdrop all close a dialog. Focus stays inside while it is open and returns to the trigger when it closes. Forms that hold unsaved input ask before closing.

**Main dialogs**

| Dialog | Purpose | Size |
|---|---|---|
| Course form | Create or edit a course, including its section. New courses use the term in the top dropdown; no term field | Default |
| Assignment detail | Type chip, instructions, due date, monitor disclosure, submissions | Wide |
| Assignment form | Create or edit, including the type (Essay, Coding, Other), the courses and sections it goes to, and the monitor switch | Default |
| Academic term form | Create or edit a term: academic year, semester, start date, end date | Default |
| Case review | Advisory signal, events, explanation, review decision | Wide |
| Student explanation | Add context to a submission (minimum 20 characters) | Default |
| User detail | View and edit an account; deactivate or reactivate | Default |
| Add user | Create a demo account | Default |
| Audit event | Show one log entry | Default |
| Session checkpoints | Steps of a recorded session | Wide |
| Start recording | Title, course and language for a simulated recording | Default |
| Capture checkpoint | Save a step with title, type, note and code | Wide |
| Draft preview | Read-only view of the draft | Wide |
| How signals work | Explain the scoring rules | Default |
| Monitor details | What is and is not recorded | Default |
| Role settings | What each role can do | Wide |
| About this demo | Limits of the prototype | Default |
| Confirm | Yes or no for destructive actions | Slim |

### 8.2 Drawers, popovers and other overlays

| Overlay | Where | Behavior |
|---|---|---|
| Mobile navigation drawer | Phone and tablet | Slides in from the left. Closes on scrim tap, Escape or navigation |
| Notifications popover | Top bar | Grows from the bell. Closes on choosing an item, pressing the bell, Escape or an outside click |
| Account menu | Top bar or sidebar | Grows from the account button. Closes on Sign out, Escape or an outside click |
| Search results | Top bar | Opens under the search field. Closes on Escape or on choosing a result |
| Toast | Bottom centre | Ink background, white text, shown for 3.4 seconds. Polite announcement |
| Snippet panel | Code editor | Opens with Ctrl+Space or Cmd+Space, no animation. Enter inserts, Escape closes |

### 8.3 Feedback messages

- **Toasts** confirm saves, warn and report errors. They fade without a close button. A success toast uses the same words as the button that caused it.
- **Inline alerts** on the sign-in page explain wrong or inactive accounts.
- **Field errors** sit next to the field they describe.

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
| Course | Course code, section and title are required; the same code and section cannot repeat in one term. A new course uses the selected term from the term bar; editing keeps its term |
| Assignment | Title, instructions, type (Essay, Coding, Other) and due date are required. Monitor on by default for new assignments |
| Academic term | Academic year, semester, start date and end date are required. The end date cannot be before the start date |
| Writing submit | At least 40 words |
| Student explanation | At least 20 characters |
| Final review decision ("Clear flag" or "Follow-up required") | Reviewer note of at least 10 characters, visible to the student |
| Recording step | Title is required |
| Session | Title, course and language are required before recording starts |

### 9.3 Filters

Every list uses the same filter pattern: a search box and one or more dropdowns, updated live. A Clear button appears when at least one filter is active. Empty results show the empty state with a Clear filters button.

---

## 10. Pages

| ID | Page | Path | Who | Purpose |
|---|---|---|---|---|
| PG-01 | Sign in | `#/` | Everyone | Choose a demo account or sign in with email and password |
| PG-02 | Overview | `#/overview` | All roles | Role-specific summary and next actions; for Administrators, KPI cards, term charts, review queue and next actions |
| PG-03 | Courses | `#/courses` | All roles | Browse course sections for the selected term, including past semesters; create or edit courses |
| PG-03b | Course page | `#/courses/<id>`, `#/courses/<id>/assignments`, `#/courses/<id>/members` | All roles | One course with Posts, Assignments and Members tabs. Opens from My courses in place of the old course detail dialog. The course code, section, description, term, instructor and student count sit together under the title with no summary card. Edit course opens the course form. For Instructors and Administrators, the Assignments tab groups work under Upcoming and Past due and sorts each group by due date |
| PG-03a | Students and instructors | `#/students` | Administrator, Instructor | Subject, section, instructor and students per section for the selected term; past semesters open from the top term dropdown |
| PG-04 | Assignments / My assignments | `#/assignments` | Instructor, Student | Assignments with type chip, due dates and monitor status for the selected term. For Students, tabs split work into Upcoming, Past due and Completed, and Upcoming groups assignments by due date. For Instructors, tabs split work into Open, Due soon and Closed. Opening an assignment goes to `#/assignments/<id>`, and the Back button returns to the course page when the assignment was opened from a course |
| PG-05 | Essay workspace | `#/assignments/<id>` (Essay) | Student | Write, save, preview and submit; see the signal and events. Old `#/writing` redirects to `#/assignments` |
| PG-06 | Coding workspace | `#/assignments/<id>` (Coding) | Student | Coding lab with Editor and Project files tabs, project rail, simulated runner and live preview. Old `#/coding` redirects to `#/assignments` |
| PG-06a | Other assignment | `#/assignments/<id>` (Other) | Student | Assignment details and submission only |
| PG-07 | Integrity review | `#/integrity` | Instructor, Administrator | Cases with band, explanation and review state |
| PG-08 | Coding sessions | `#/sessions` | Instructor | Record, capture and save simulated coding sessions |
| PG-09 | Replay library | `#/replay` | Student | Recorded sessions with progress and sort options |
| PG-10 | Replay player | `#/replay/<id>` | Student | Full-page split screencast with Replay and Project files tabs: student editor left and instructor editor right, each with a console and, for HTML and CSS sessions, a web viewer below; icon controls for Back 10 sec, Play/Pause and Forward 10 sec sit on the left of the time slider with section markers, attached to the bottom of the instructor editor frame |
| PG-11 | Reports | `#/reports` | Instructor | Charts and a per-assignment summary; CSV export |
| PG-12 | Users and roles | `#/users` | Administrator | Account directory; add, view, deactivate, reactivate |
| PG-13 | Audit log | `#/audit` | Administrator | Searchable activity history with CSV export |
| PG-14 | Activity | `#/activity` | Administrator, Student | Institution charts, or personal activity |
| PG-15 | Privacy and settings | `#/settings` | Administrator | Academic terms section, consent switches, retention setting, security status notes |
| System | Not found and error | Any | Everyone | A card with a way back to the overview |
| System | Access denied | Any role-restricted path | Everyone | Warning banner; page content hidden |
| System | Session not found | `#/replay/<bad-id>` | Student | Card with a link back to the Replay library |
| System | Assignment not found | `#/assignments/<bad-id>` | Student | Card with a link back to My assignments |

**Academic term scope:** the shell shows one Term dropdown for every role. Data is filtered by the selected term: courses, rosters, assignments, cases, sessions, replay library and progress, reports and KPIs, activity, audit events, notifications and search. The reports CSV includes section, academic year and semester columns; the audit CSV includes academic year and semester columns. User accounts and roles are not term-bound; the student and instructor lists per section use the selected term. The Courses, Students and instructors and My students pages do not repeat the term selector; they use the top dropdown. New courses use the selected term, and editing keeps the course term. The current term comes from today's date in Asia/Manila; an Administrator can override it. Past terms are read-only.

### 10.1 Standard page layout

1. **Page heading:** title, one-line description, actions on the right.
2. **Notice (when needed):** a banner about demo limits or advisory scoring.
3. **KPI row (when needed):** three or four summary cards.
4. **Toolbar:** search and filters.
5. **Main content:** a table, card grid or two-column layout.
6. **Fine print:** a short note about the data or the rules.

### 10.2 Sign in (PG-01)

- **Desktop (980px and wider):** two columns. The left panel holds the logo, statement, explanatory copy and footer note over a photograph of the campus gate, with a wash so the text stays readable (86% white in light mode, 84% ink in dark mode). The right side holds the sign-in card with email, password, show/hide, primary sign-in button and three demo account buttons.
- **Phone (620px and narrower):** the brand panel becomes a compact header with smaller padding, gaps and statement type. The card follows with 16px padding. All three demo account buttons fit at 375×812 without scrolling.
- **Tablet (621–979px):** the brand panel sits above the card in one column.

### 10.3 Essay workspace (PG-05, assignment type Essay)

- **Left column:** a document editor with an assignment selector, a draft title field, a toolbar (bold, italic, underline, heading, bulleted list, undo, redo), a writing area, and a footer with word count, last saved draft, Preview draft, Save draft and Submit writing. Submit is the red primary action. Assignment details sit below the editor.
- **Right column:** the advisory signal (score out of 100, band chip, reasons), a "How this works" link, a drafting timeline with counts and times, and the student explanation card.
- **At 980px and wider:** the side column sits beside the editor, 280px wide at 980–1079px and 320px at 1080px and wider.
- **Below 980px:** the side column stacks below the editor and assignment details. The page description says "The advisory signal is simulated and advisory." and does not promise "beside".
- **On phones:** the toolbar is a 4-column grid (4 + 3) with 44px buttons. The draft title field is at least 44px high. The writing area uses 16px text.
- **Other assignments (PG-06a):** the same editor and submission rules, without the signal, timeline or explanation columns. The heading is "Assignment" and the Back button returns to the course page or to My assignments.
- **Rules kept:** the 40-word minimum, advisory wording, the monitor switch and disclosure, and the same button and toast wording as before.

### 10.4 Coding lab (PG-06, assignment type Coding)

- **Workspace tabs:** Editor and Project files sit above the lab and share one row. The Editor tab shows the coding lab. The Project files tab shows a folder list on the left and a read-only file preview on the right. Choosing a file updates the preview and keeps focus on the chosen file. Tabs use Left, Right, Home and End keys and are 44px high on phones.
- **Left rail:** project selector, file list and a task brief with a checklist. The rail is 260px wide at 941–1239px and 280px at 1240px and wider, so the project selector shows the full project name.
- **Centre:** code editor on an ink background, with line numbers, syntax colors and a Run project button.
- **Bottom:** console with Terminal, Output and Problems tabs.
- **Right (1240px and wider):** live web preview with Desktop and Phone views.
- **On phones:** file buttons are at least 44px high. The editor comes first, then the project and files rail, then the console and preview, in one column.
- **Entry:** a Coding assignment in My assignments opens this workspace at `#/assignments/<id>`. The Back button returns to the course page when the assignment was opened from a course, and to My assignments otherwise.

### 10.5 Replay player (PG-10)

- **Full-page layout:** the replay player panel (white in the light theme, ink in the dark theme) fills the main column beside the sidebar. The term bar is hidden, and the player stretches from below the top bar to the bottom of the viewport. The session title, instructor name, progress saving chip, Save code copy button and Go back to Replay Library link sit in the player header.
- **Workspace tabs:** Replay and Project files sit above the panes. Replay shows the split player. Project files shows a project folder for the session, derived from its steps, with README and step files. Choosing a file updates the read-only preview and does not change the current time or playback state. The tabs use Left, Right, Home and End keys.
- **Split layout:** the player holds two panes. The left pane is the student's own editor, with the student's console and, for HTML and CSS sessions, the web viewer below the editor. The right pane is the instructor's editor, with the instructor's console and, for HTML and CSS sessions, the web viewer below the editor. Each editor, console and web viewer has a small outer margin inside its pane. The student's pane is always editable and runnable, including during playback.
- **Language and web viewer:** each session has a language (JavaScript, Python, Java, HTML or CSS). The web viewer shows only when the session language is HTML or CSS. JavaScript sessions show the console only. The language appears in the player header and on the replay card.
- **Instructor pane:** playback types the recorded code out from the checkpoints in sequence, character by character with short pauses at line breaks. A small "Instructor is typing…" indicator with a blinking caret shows while the code is typed, and the editor scrolls to the newest line. While paused the student can edit and run the instructor's code. Pressing Play resets the instructor's code to the recorded state at the current step and shows the notice "Your edits were reset to the instructor's code." A "Copy to my editor" button copies the instructor's code into the student's editor.
- **Time and transport controls:** the instructor editor and its playback controls share one framed player box, like a video player. The frame has a white surface, a thin border, rounded corners and a card shadow. It holds the editor tabs, the file path and the code editor, and the control bar is attached to the bottom edge of the same frame with a top border. From left to right the control bar holds Back 10 sec, Play or Pause replay, Forward 10 sec, the time slider and a time readout such as "7:12 / 18:00". The transport buttons are 44px icon-only buttons with no border and a transparent background. They show only the icon, in the panel text color, with a round hover highlight. The slider track is thicker with a visible playhead, and Back and Forward are disabled at the start and end. The Go to timestamp field and its Go button are removed. The previous and next step buttons are removed.
- **Timeline and sections:** the time slider covers the whole session in seconds and has a visible playhead on the progress line. Each session step is a clickable section marker at its start, labelled with its section number, time and title, for example "Section 3 · 7:12 · Split the text into words". Hovering or focusing a marker shows that label, and pressing it jumps to the section start. The range input over the line supports dragging and arrow keys; dragging seeks to the exact second and updates the instructor code immediately without changing whether playback is running. There is no section label, section description or caption text in the control box, because the replay has no audio and no video subtitles. The only text above the control bar is the "Instructor is typing…" status, which shows while playback types. The player opens at the saved section, and the time readout, slider and instructor code stay in sync. The top of the player holds only the session header, notice, tabs and panes. There is no session steps side column.
- **Personal code copy:** the Save code copy button saves the code for the current step as a text file. Your copy does not change the instructor's version.
- **Recording language:** Start recording asks for a session title, a course and a language. The language is saved with the session.
- **At 1080px and wider:** the student pane sits on the left and the instructor pane sits on the right. Each pane has its editor above its console and, for HTML and CSS sessions, its web viewer. In the instructor pane the time slider and playback controls sit inside the same frame as the editor, at its bottom edge, between the editor and the console.
- **Below 1080px:** a two-tab switcher (My code / Instructor's code) shows one editor at a time, with its console and viewer below it. Tabs are 44px high and support Left/Right/Home/End keys.
- **Reduced motion:** playback jumps to the recorded checkpoint instead of typing, and the typing caret stops blinking.
- **On phones:** timeline markers, time controls and tabs are at least 44px high. The editor tabs (My code / Instructor's code) show one pane at a time, so play controls are inside the Instructor's code pane; they are always in the DOM for the active pane. Replay and Project files tabs stay visible above the editors. The page does not scroll sideways. Student edits stay in page memory; instructor data is never changed.

### 10.6 Students and instructors by section (PG-03a)

- **Who sees it:** Administrators open Students and instructors. Instructors open My students and see only the sections they teach. Students do not see this page.
- **Each section card:** shows the subject (course code and title), the section chip, the instructor, the term label and the student count. A table below lists each student with name, email and programme or year. On phones the table becomes labelled stacked cards.
- **Term:** the page has no Term dropdown of its own. It uses the selected term from the top bar, including past semesters, and shows the past-term read-only banner when that term is past.
- **Search:** filters sections by subject, section, instructor, student name or student email.
- **Course cards and dialog:** course cards show code, section and title. The course page shows the title, then the code and section label, description, term, instructor and student count together under the title, with no separate summary card. Its Members tab holds the instructor and the student roster table. Students see names and programme, without email.
- **My assignments (Student):** three tabs, Upcoming, Past due and Completed, each with a count. Upcoming lists open work grouped under due date headings in Asia/Manila time, with Today and Tomorrow labels. Past due lists unsubmitted work whose due date has passed. Completed lists submitted work. Search and the Course dropdown filter all three tabs. Tabs use Left, Right, Home and End keys.
- **Assignments (Instructor):** three tabs, Open, Due soon and Closed, each with a count. Open lists work due in more than three days, Due soon lists work due within three days and Closed lists work whose due date has passed. The Open and Due soon tabs sort by the nearest due date first, and Closed sorts the most recent due date first. Search and the Course dropdown filter all three tabs. Tabs use Left, Right, Home and End keys.
- **Course Assignments tab:** for Instructors and Administrators, assignments sit under Upcoming and Past due headings, sorted by due date. Upcoming holds work whose due date has not passed, nearest first. Past due holds work whose due date has passed, most recent first. The group heading shows the count. Students keep the plain list. Recorded sessions stay below.
- **Course form:** course code, section and title are required. A new course uses the selected term from the top bar; editing keeps the course term. The same code and section cannot be added twice in one term. My courses shows the same fields and no term selector in its toolbar.

### 10.7 Administrator overview dashboard (PG-02)

- **Order:** summary first, then comparisons, then detail. The Administrator overview follows this order so people can scan the term, see where review work sits and open the record that needs action.
- **KPI cards:** four cards show Active users (with the active role breakdown), Course sections (with students and instructors in the selected term), Open review cases (with the open state breakdown) and Submissions (with the assignment count). User accounts stay institution-wide; the other three cards follow the selected term.
- **Advisory signal bands:** a bar chart shows how many cases in the selected term fall in the Low, Review suggested and Elevated bands. Amber marks review suggested and crimson marks elevated. The chart says that bands are advisory and simulated, not a finding, and links to Integrity review.
- **Review cases by state:** horizontal progress bars show the count and share for each review state present in the selected term, such as Awaiting review, Needs context, No review yet and Cleared. A person reviews each case.
- **Students by section:** a bar chart shows roster entries for each course section in the selected term and links to Students and instructors. The note says one student can appear in more than one section.
- **Detail and actions:** the Review queue lists open cases by advisory score with Open case actions. Next actions holds Create course, Add user and Open privacy and settings, plus the Local storage status line. The storage warning banner still appears here when storage is blocked.
- **Empty and past terms:** terms with no cases or sections show empty states inside the chart cards and do not divide by zero. A past term keeps the read-only banner and shows its own figures. A term with no cases shows no chart bars.
- **Accessibility:** each bar chart has a text alternative with the full counts, each review state bar has a progressbar role and text value, and every chart uses text labels as well as color. Charts stack to one column on phones and fit at 375px without horizontal scrolling.

---

## 11. Key user flows

**Sign in:** choose a demo role or enter credentials. Wrong or inactive accounts get an inline alert. Success shows a toast and opens the Overview.

**Work on an assignment (Student):** open My assignments and pick a tab: Upcoming, Past due or Completed. Upcoming work is grouped by due date. Choose an assignment. An Essay assignment opens the writing workspace, a Coding assignment opens the coding lab, and an Other assignment shows details and submission only. When the assignment was opened from a course page, the Back button returns to that course's Assignments tab. In the writing editor, write and press Save draft, then Submit writing. Fewer than 40 words shows a warning. Confirm in the dialog, and a toast reports that the signal does not change the grade. Optionally add an explanation.

**Change term (any role):** use the single Term dropdown in the shell term bar. The data, KPIs and lists change to the selected term. Instructors and Students see only terms where they have records; Administrators see all terms, including past semesters. A past term shows the read-only banner and blocks record changes. An Administrator can create, edit, close and set the current term in the Academic terms section of Privacy and settings.

**View students by section (Instructor or Administrator):** open My students or Students and instructors. Pick the term in the top dropdown, including a past semester. Each section card shows the subject, section, instructor and the student list. Use the search field to find a student, subject or section.

**Review a case (Instructor):** open Integrity review and select a case. Read the score, reasons, events and explanation. Choose a decision. Final decisions need a note of at least 10 characters. The decision is saved, the history updates, and the student can see it.

**Record and replay a session:** the instructor starts a simulated recording with a title, course and language, captures steps or adds explanation markers, and finishes. Students are notified. The student opens the Replay library and chooses a session. In the full-page replay player the student edits and runs their own code on the left, plays the instructor's code on the right, can edit the instructor's code while paused, can copy it to their own editor, and can save a personal code copy. Play and pause, go back or forward 10 seconds, drag the time slider or click a section marker to jump. The Project files tab shows the session's project folder and read-only file preview without losing the current time. The instructor's session never changes.

**Open project files for coding work:** in a coding assignment, switch to Project files above the lab to browse the project folder and preview each file. Switch back to Editor to keep coding with the same file selected.

**Create a course or assignment:** press New, fill in the required fields, and submit. A course needs a code, section and title; the same code and section cannot repeat in one term. A new course goes into the term selected in the top bar. Missing fields are named next to each field. On success the dialog closes, a toast confirms, and the new item appears.

**Find a record on a phone:** open a list page. Each row is a labelled card. Read the values and press the row action without scrolling sideways.

**Use a table on a tablet:** scroll the data columns sideways. The action column stays visible on the right.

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
| Storage unavailable | Warning banner on the Administrator overview and a status line in Privacy and settings |
| Page not found | Card with a link back to the overview |
| Unexpected error | Card with Try again and Back to overview |
| Demo content | Sample tags on charts, notices on simulated features, a demo badge in the sidebar |

---

## 13. Content and voice

- **Name things the way the person would.** "Integrity review," not "signal ingestion." "Replay," not "playback subsystem."
- **Buttons are a verb and an object.** "Save changes," "Create course," "Submit explanation." Never "OK," "Submit" alone or "Continue" with no object.
- **The same name runs through the flow.** The button says "Submit writing," the confirm says "Submit writing," and the toast says "Writing submitted." Do not switch words between steps.
- **Errors say what happened and how to fix it.** No apology, no "Oops." Good: "Add at least 40 words to submit." Avoid: "Something went wrong."
- **Empty states invite action.** Say what will appear here and how to start it.
- **Qualify automated results.** Use "advisory," "simulated," "not a detector," "not evidence of misconduct."
- **Show time zones.** Times use Philippine time. Do not show the "Asia/Manila" label in the interface.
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

Ratios are calculated from the hex values with the WCAG relative-luminance formula.

| Foreground | Background | Ratio | Result | Allowed use |
|---|---|---|---|---|
| Ink `#171717` | White `#ffffff` | 17.9:1 | Pass | All body text |
| White `#ffffff` | Ink `#171717` | 17.9:1 | Pass | Text on dark surfaces |
| Ink `#171717` | Amber `#f5ab29` | 9.2:1 | Pass | Primary buttons, amber chips |
| Ink `#171717` | Accent hover `#E0991F` | 7.5:1 | Pass | Primary button hover |
| Crimson `#a60212` | White `#ffffff` | 8.0:1 | Pass | Error and danger text |
| White `#ffffff` | Crimson `#a60212` | 8.0:1 | Pass | Danger button text |
| Crimson `#a60212` | Crimson tint `#FBEAEA` | 6.8:1 | Pass | Elevated-signal chip, error banner |
| Ink soft `#4B5563` | White `#ffffff` | 7.6:1 | Pass | Secondary text |
| Ink soft `#4B5563` | Surface muted `#F3F4F6` | 6.9:1 | Pass | Secondary text on hover rows and notices |
| Ink soft `#4B5563` | Amber tint `#FEF3DC` | 6.9:1 | Pass | Secondary text on info banners |
| Ink `#171717` | Amber tint `#FEF3DC` | 16.3:1 | Pass | Text on the active navigation item |
| Muted `#6B7280` | White `#ffffff` | 4.8:1 | Pass | Captions, hints, table headers |
| Muted `#6B7280` | Canvas `#F9FAFB` | 4.6:1 | Pass | Captions on the page background |
| Muted `#6B7280` | Surface muted `#F3F4F6` | 4.4:1 | **Fail** | Use ink soft instead |
| Muted `#6B7280` | Amber tint `#FEF3DC` | 4.4:1 | **Fail** | Use ink soft instead |
| Muted-light `#9CA3AF` | Ink `#171717` | 7.1:1 | Pass | Secondary text on dark surfaces |
| Amber `#f5ab29` | White `#ffffff` | 2.0:1 | **Fail** | Not for text or focus on white |
| Crimson `#a60212` | Ink `#171717` | 2.3:1 | **Fail** | Not for text on dark surfaces |
| Border `#E5E7EB` | White `#ffffff` | Below 3:1 | **Fail** as a control edge | Decoration only |
| Muted-light `#9CA3AF` | White `#ffffff` | Below 3:1 | **Fail** as a control edge | Not for borders or icons on white |
| Control border `#6B7280` | White `#ffffff` | 4.8:1 | Pass (3:1 needed) | Input, checkbox and switch outlines |
| Focus ink `#171717` | White `#ffffff` | 17.9:1 | Pass (3:1 needed) | Focus ring on light surfaces |
| Focus amber `#f5ab29` | Ink `#171717` | 9.2:1 | Pass (3:1 needed) | Focus ring on dark surfaces |

Rule from the table: **muted text is only for white and canvas.** Everything placed on a tint uses ink soft.

### 14.2 Status

| Area | Status | Notes |
|---|---|---|
| Landmarks and headings | Met | Navigation, top bar, main content; one H1 per page |
| Skip link | Met | First focusable item |
| Focus visibility | Met | Two-tone ring for light and dark surfaces |
| Dialog focus | Met | Focus trapped while open, returned on close |
| Keyboard use of search and editors | Met | Arrows, Enter, Escape, Tab handled |
| Text contrast | Met | All pairs in 14.1 marked Pass are safe as used; rendered contrast audit has 0 violations |
| Labels | Met | Controls have linked labels or accessible names |
| Error identification | Met | Field errors next to fields, with an error summary for multiple problems |
| Status messages | Met | Toasts, word count and the replay typing status are announced |
| Target size | Met | Phone targets are at least 44px; desktop targets are at least 24px |
| Reduced motion | Met | Shortened when the system asks; replay playback jumps to the checkpoint and the typing caret stops blinking |
| Popover keyboard behavior | Met | Notifications and account menu close on Escape and outside click |
| Charts and progress bars | Met | Text alternatives and progress roles are present |
| Table semantics | Met | Stacked phone tables keep table, row and cell roles and visible labels |

### 14.3 Pre-delivery checklist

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
- [ ] Stacked phone table cards show a label for every value and keep table roles
- [ ] Tablet tables keep the action column visible while the data scrolls
- [ ] Replay player: instructor code types with a caret and typing status; Play/Pause, Back 10 sec and Forward 10 sec work and show as icons only, with no border; the slider and section markers jump to the matching code; no previous/next buttons, timestamp field or section label remain; the web viewer shows only for HTML and CSS sessions
- [ ] Replay and Coding workspaces: Project files tabs open, select files, keep focus and preserve replay time; tabs use arrow keys
- [ ] One Term dropdown in the shell; Courses, My courses, Students, My students and the course form have no duplicate term selectors
- [ ] Desktop sidebar collapses to a clickable 72px icon rail and expands again; page sections fill the main column without a 1280px cap

---

## 15. Layout changes and problems solved

| ID | Change | Problem it solves |
|---|---|---|
| LR-01 | At ≤620px, data tables become labelled stacked cards and the scroll hint hides. | Phone tables scrolled sideways (Users 702 vs 315; Assignments 856 vs 315) and clipped status chips and row actions. |
| LR-02 | At 621–940px, tables with actions keep the last action column sticky on the right. | Tablet tables clipped the action button (Users 742 vs 700; Audit 727 vs 700; Integrity 753 vs 700). |
| LR-03 | The Writing workspace goes two-column at 980px with a 280px side column; 320px at 1080px. Writing copy no longer promises "beside" below 980px. | At 1024px the advisory signal started at 1270px, below the editor and assignment details (editor bottom 1246px), and the copy was inaccurate. |
| LR-04 | At ≤620px, the Writing toolbar is a 4-column grid (4 + 3) with 44px buttons; the draft title field is 44px high. | The toolbar wrapped 6 + 1, leaving Redo alone, and the title field was 40px high. |
| LR-05 | At ≤620px, Coding file buttons and Replay step buttons are 44px high. | Both were 40px high, below the 44px phone target. |
| LR-06 | At ≤620px, the sign-in brand block uses smaller padding, gaps and type. | The brand block was 236px tall and the third demo account fell below the 812px viewport. |
| LR-07 | At ≤940px, the top bar search placeholder reads "Search"; at 941px and wider it keeps the full hint. | At 768px the placeholder clipped to "Search courses, people, w". |
| LR-08 | The Coding lab file rail is 260px at 941–1239px and 280px at 1240px and wider. | The project selector clipped "Reading response formatter" to "Reading response format". |
| LR-09 | A term bar under the top bar shows one Term label and dropdown for every role; the option text includes status, and past terms show a read-only banner. | People need to see which academic year and semester they are viewing, and past records must not change, without repeating the same selector on each page. |
| LR-10 | Student navigation removes Writing workspace and Coding lab. My assignments opens the matching workspace by assignment type. | Two separate workspace pages duplicated the assignment flow and hid the type of work. |
| LR-11 | Replay player fills the page beside the sidebar, with student on the left and instructor on the right, console below each editor, and session steps as markers on the timeline. Below 1080px a two-tab switcher shows one pane with 44px tabs. | A single step-by-step code view did not let students practise alongside the recording, and the centered player with a side column wasted space. |
| LR-12 | Courses carry a section. Students and instructors (Administrator) and My students (Instructor) list subject, section, instructor and students for the selected term. Course cards and dialogs show the section and roster table. | Instructors could not see their students per section with the subject, and past-semester sections and rosters were hidden behind the global term bar. |
| LR-13 | The time slider and playback controls sit inside the instructor pane below its editor. The instructor code types character by character with a blinking caret and "Instructor is typing…" status; moving the slider stops playback and updates the code at once. The web viewer shows only for HTML and CSS sessions, and each editor, console and viewer has an 8px outer margin. | Controls sat apart from the code they control, code appeared all at once, scrubbing did not match the code, and JavaScript sessions showed an empty web viewer. |
| LR-14 | The Administrator overview leads with four KPI cards, then two chart cards (Advisory signal bands and Review cases by state), then the Review queue, Next actions with storage status, Students by section and Recent audit events. | The old overview had four plain number cards, no visual comparison, and a Local storage KPI that told an administrator little about the selected term. |
| LR-15 | Replay controls are icon-only buttons for Back 10 sec, Play/Pause and Forward 10 sec with no border or fill, on the left of a time slider with clickable section markers and a visible playhead, and a time readout on the right. The Go to timestamp field, section label and section captions are removed. | Step buttons only moved one checkpoint at a time. A video-player style slider and section markers give direct jumps, and the replay has no audio or subtitles, so a section label or caption adds no value. |
| LR-16 | Coding assignments and the replay player have Editor or Replay and Project files tabs with a folder list and read-only preview. | Students needed to see the project files without leaving the coding or replay context. |
| LR-17 | Duplicate term selectors are removed from My courses, Students and instructors / My students, the course form and the Assignments toolbar. New courses use the selected term. | Two term selectors on one page could disagree or make the current scope unclear. |
| LR-18 | The desktop sidebar toggles between 258px and a 72px icon-only rail. Page content fills the main column without a 1280px limit. | The fixed drawer and narrow content cap left unused space on wide screens; icons alone keep navigation available. |
| LR-19 | Phone: the term bar is one row, list rows stack their chips and full-width buttons under the text, and the Coding lab editor comes before the project and files rail. Tablet: the page heading and its buttons share one row, table cells use 12px side padding and the first column keeps a 210px minimum width, and the fixed action column uses tighter padding. Card headings wrap. | On phones the term bar and list rows wasted lines and pushed actions down, and the Coding lab rail pushed the editor below the fold. On tablets the heading buttons dropped below the title and long table titles wrapped one word per line. |

---

## 16. Verification and limits

**Verified in the current build:** the built HTML matches `provenance/src/` (rebuild check reports identical) and the inline script parses with no error. In this pass, headless Chromium screenshots at 390×844 and 768×1024 cover the Administrator, Instructor and Student overviews, the Instructor assignments table, the course page, the replay library, the replay player and the Coding lab. Screenshots from earlier passes cover multi-course assignments (form checkboxes, table row with two course codes and combined roster count, student list with no duplicates), the replay control box (no section label, icon-only buttons with no border or fill), the single term dropdown, sidebar collapse and the mobile drawer. Earlier browser checks cover replay play/pause, Back 10 sec, Forward 10 sec, slider and section marker seeking, Replay and Coding Project files tabs, course creation, content filling the main column at 1440px and 1920px, 44px phone controls, no horizontal overflow at 375, 768 and 1920, and no page errors.

**Not re-run in this pass:** no full Playwright suite ran. The original separate Playwright suites listed in `specs/001-responsive-layout-improvement/quickstart.md` are not present in this environment. Largest-system-text scaling and screen-reader interaction were not tested with assistive technology. Real phone and tablet hardware was not tested.

**Limits of the prototype:** no backend, no real authentication, no real file storage, no real AI or detector. Access is checked in the interface only. Charts marked "Sample" use fictional sample data; the Administrator overview charts use the current demo cases and course sections. Writing text stays in page memory and is never stored.
