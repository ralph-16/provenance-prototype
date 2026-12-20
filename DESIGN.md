---
name: Provenance
description: Academic-integrity and learning workspace for higher education, where every writing signal is advisory.
colors:
  ink: "#171717"
  ink-soft: "#4B5563"
  muted: "#6B7280"
  white: "#ffffff"
  amber: "#f5ab29"
  amber-hover: "#E0991F"
  amber-tint: "#FEF3DC"
  red: "#B71C1C"
  red-hover: "#8E1414"
  crimson: "#a60212"
  crimson-tint: "#FBEAEA"
  canvas: "#F9FAFB"
  surface-muted: "#F3F4F6"
  border: "#E5E7EB"
  control-border: "#6B7280"
  muted-light: "#9CA3AF"
typography:
  page-title:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0em"
  page-title-phone:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
  section-heading:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
  card-heading:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.3
  kpi-value:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  body-phone-input:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
  small-print:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  button: "8px"
  card: "12px"
  login-card: "16px"
  dialog: "16px"
  chip: "999px"
spacing:
  base: "4px"
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
layout:
  sidebar-width: "258px"
  sidebar-collapsed-width: "72px"
  drawer-width: "268px"
  writing-side-compact: "280px"
  writing-side-wide: "320px"
  lab-rail-tablet: "260px"
  lab-rail-wide: "280px"
  breakpoints:
    phone: "620px"
    drawer: "940px"
    login-split: "980px"
    writing-split: "980px"
    writing-wide: "1080px"
    lab-preview: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.red-hover}"
    textColor: "{colors.white}"
    rounded: "{rounded.button}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "40px"
  button-danger:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "40px"
  button-icon:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "40px"
    width: "40px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "0 12px"
    height: "40px"
  chip-low:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "2px 10px"
  chip-review-suggested:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "2px 10px"
  chip-elevated:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "2px 10px"
  nav-item-active:
    backgroundColor: "{colors.amber-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0 12px"
    height: "40px"
---

# Design System: Provenance

## Overview

**Creative North Star: "The Marked Paper"**

Provenance is a workspace where people finish work: review a case, write an essay, record a session, manage accounts. The screen is a page that someone has marked with a pencil. Ink carries the reading, red carries the next action, amber marks a warning, and crimson marks the one thing that needs a person now. Nothing else decorates the page.

Mode is **Operate**. Scanability, consistency and the real usage scene lead. Ambition shows as precision and restraint, not ornament. The product rule shapes the look: a writing signal is advisory. It never changes a grade, blocks a submission or creates a finding on its own. The interface must look like a helper, never like a judge.

**Key characteristics**

- Ink and white do most of the work. Red marks the action and fills every badge. Amber marks a warning. Crimson marks danger and nothing else. Badge labels and icons carry each state.
- Instrument Sans for headings, Geist for body and UI, Geist Mono for code. Both main fonts are sans-serif, so weight, size and tracking carry the hierarchy.
- White on white in the default light theme: white cards on a white canvas, thin borders, soft ink-tinted shadow. Dark mode is an opt-in theme on ink and gray surfaces.
- Sentence case everywhere. No all-caps labels, no eyebrow text.
- Every status also has a word. Color never carries meaning alone.
- No imagery. No photographs, no illustrations, no emoji.
- The prototype is one self-contained HTML file. It has no backend and no real service.

## Colors

A five-color brand on near-white paper: ink, amber, red, white and crimson. The neutrals and tints between them are derived, and are not part of the brand palette.

### Primary

- **Red** (`#B71C1C`): the primary action fill and the badge fill. It sits on buttons, status chips, the demo badge and the logo. White text sits on it at 6.6:1.
- **Red hover** (`#8E1414`): the primary button on hover. White text sits on it at 9.3:1.
- **Amber** (`#f5ab29`): the active navigation tint, warning banners, progress fills and focus edge on dark surfaces. Amber is a fill, never text or an outline on white. Ink text sits on it at 9.2:1.
- **Amber hover** (`#E0991F`): the amber fill on hover. Ink text on it is 8.4:1.

### Neutral

- **Ink** (`#171717`): soft neutral black. Primary text, and the panels of the dark theme (sidebar, code editor, console, replay player and sign-in brand panel). 17.9:1 on white. In the light theme those panels are white.
- **White** (`#ffffff`): cards, dialogs, inputs, and text on ink and crimson.
- **Canvas** (`#ffffff`): the page background behind cards. The light theme canvas is white so light mode has no dark blocks; the dark theme canvas is ink `#171717`.
- **Surface muted** (`#F3F4F6`): hover rows, toolbars, notice cards.
- **Border** (`#E5E7EB`): decorative dividers and card edges only. It falls below 3:1 on white, so it never outlines a control.
- **Control border** (`#6B7280`): the outline of inputs, checkboxes and switches. It is 4.8:1 on white, above the 3:1 minimum.
- **Ink soft** (`#4B5563`): secondary text on any light surface, including tints. 7.6:1 on white.
- **Muted** (`#6B7280`): captions and hints, on white or canvas only.
- **Muted light** (`#9CA3AF`): secondary text on ink. 7.9:1 there, and never on white.
- **Amber tint** (`#FEF3DC`): active navigation background and info banners.
- **Crimson tint** (`#FBEAEA`): error banners and the elevated-signal chip background.

### Secondary

- **Crimson** (`#a60212`): errors, danger buttons and destructive actions, plus danger text and banners. 8.0:1 on white, 6.8:1 on crimson tint. Never on ink, where it is 2.5:1.

### Named rules

**The Amber Is A Fill Rule.** Amber is a fill for the active navigation tint, warning banners, progress fills and the dark-surface focus edge. It is not text and not a focus ring on white, where it is about 2:1.

**The Muted Stays On Paper Rule.** Muted `#6B7280` is for white and canvas only, at 4.8:1 and 4.6:1. On the amber tint or on surface muted it is 4.4:1 and fails. Use ink soft on any tinted surface.

**The Crimson Means Stop Rule.** Crimson is for errors, danger buttons and destructive actions. It never marks success, and it never sits on ink.

**The Red Badge Rule.** Every badge and status chip uses the brand red `#B71C1C` fill with white text, including the demo badge, chart tags and count badges. The label and its icon carry the meaning, so badge color never stands alone.

**The Light Mode Stays White Rule.** The default light theme uses no dark blocks. The sidebar, sign-in brand panel, code editor, console, replay player, code view and toast use the panel tokens: `--color-panel-bg` (`#ffffff`), `--color-panel-text` (`#171717`), `--color-panel-muted` (`#4B5563`) and `--color-panel-border` (`#E5E7EB`). Fills that were ink become amber: avatar, switch, active step number, search marker. Badges and chips use the brand red. Ink stays on text, icons and the logo tile only.
Why: the user wants an all-white light mode that keeps the brand palette.
<!-- 2026-12-19: "turn it into white no more dark colors on the light mode but gave a theme button if i wanr dark mode same bramding same colors" -->

**The Theme Button Rule.** A theme button in the top bar, and one in the top-right corner of the sign-in page, switches between light and dark. Dark mode is the `html[data-theme="dark"]` block in `provenance/src/style.css` and keeps the same brand colors: ink, amber, red, white and crimson. In dark mode the primary button keeps the brand red `#B71C1C` and hovers to the lighter `#C62828`, so the hover stays visible on the ink surface. The choice stays in page memory and is not written to `localStorage`. JavaScript sets `theme-color` and `color-scheme` on each switch; `color-scheme: light` sits on `:root` for the first paint.
Why: the user wants dark mode on demand while light stays the default; project storage rules limit what may be saved in the browser.
<!-- 2026-12-19: same user request -->

## Typography

**Display font:** Instrument Sans (fallback system-ui, sans-serif), at 600 and 700.
**Body font:** Geist (fallback system-ui, sans-serif), at 400, 500 and 600.
**Label-mono font:** Geist Mono for the code editor, the terminal, IDs and timestamps. No display or body role.

Instrument Sans is geometric and quiet. Geist is a small, sturdy text face. Both are sans-serif, so they must be told apart by weight, size and tracking, not by style. Instrument Sans takes the wordmark, page titles and every heading. Geist takes body text, labels, buttons, tables and navigation. Geist Mono only appears where the person reads code or an exact value. All three fonts load through one Google Fonts stylesheet.

### Hierarchy

- **Page title** (Instrument Sans 700, 28px desktop and 24px phone, line-height 1.2): the single H1 of every page.
- **KPI value** (Instrument Sans 700, 30px desktop and 26px phone, line-height 1.1): the number on a summary card.
- **Section heading** (Instrument Sans 600, 18px, line-height 1.3): a band of content inside a page.
- **Card heading** (Instrument Sans 600, 15px, line-height 1.3): the title of one card or dialog.
- **Body** (Geist 400, 14px, line-height 1.55; 16px on phone inputs so the phone does not zoom): running text, tables, lists.
- **Button label** (Geist 600, 13px, line-height 1.2): every button and tab.
- **Label and metadata** (Geist 500, 12px, line-height 1.4): field labels, chip text, table headers, timestamps.
- **Small print** (Geist 400, 12px, line-height 1.5): the fine print under content.
- **Code** (Geist Mono 400, 12px, line-height 1.6): editor, terminal, IDs, timestamps in code views.

Keep running text under about 72 characters per line. Weight carries the hierarchy first, size second, color third.

### Named rules

**The Sentence Case Rule.** Labels, headings and buttons use sentence case. No all-caps and no eyebrow text above a heading, unless the small label tells the person something, such as the role a page belongs to.

**The Two Sans Rule.** Because both fonts are sans-serif, never rely on the family alone to separate two levels. Change weight or size as well.

## Layout

A 4px base, with steps at 4, 8, 12, 16, 24, 32 and 48. Component gaps use 8 or 12. Card padding is 16, and 12 on phones. Section gaps are 24 or 32. Page padding is 24px on desktop and 16px on phones. Page content fills the main column beside the sidebar. It has no 1280px cap.

The app shell has a sticky 258px sidebar and a sticky white top bar with a thin border. From 941px the sidebar is visible by default and collapses to a 72px icon-only rail from a header toggle. Icons stay clickable, labels stay available to screen readers, and titles show page names on hover and focus. The collapse state stays in page memory. At 940px and narrower the sidebar becomes a 268px drawer that slides in from the left over an ink scrim at about 45% opacity, and the top bar wraps onto two rows on phones.

Patterns: card grids go 1 column on phones, 2 on tablets, 3 on desktop. The KPI row is 2 columns on phones and 4 on desktop. Split layouts stack on narrow screens. The writing workspace adds a 280px side column from 980px and a 320px side column from 1080px. The replay player fills the main column beside the sidebar. The coding lab moves its live preview beside the code at 1240px and widens its file rail to 280px. Coding assignments and the replay player have Editor or Replay and Project files tabs with a project folder list and read-only preview.

A term bar sits under the top bar in the shell. It holds a Term label and one dropdown; each option shows academic year, semester and status, for example "AY 2026–2027 · 1st semester · Current". The replay player fills the page beside the sidebar with the term bar hidden. It holds two ink panes, the student's editor on the left and the instructor's editor on the right, each with its console and, for HTML and CSS sessions, a web viewer below the editor. In the instructor pane the editor and its time controls share one framed player box, with the control bar attached to the bottom edge of the frame, like a video player. Icon-only controls for Back 10 sec, Play/Pause and Forward 10 sec sit on the left of the time slider, with a time readout on the right. The controls have no border or fill: they show only the icon on a transparent background with a round hover highlight. The time slider covers the session in seconds, has a visible playhead, and holds clickable section markers at each step start, like a video player. No section label, section description or caption is shown above the slider. From 1080px the panes sit side by side. Below 1080px a two-tab switcher (My code / Instructor's code) shows one pane at a time, and the tabs are 44px high with keyboard support. A student assignment workspace opens from My assignments by assignment type: Essay opens the writing workspace, Coding opens the coding lab, and Other shows details and submission only.

Breakpoints:

| Width | What changes |
|---|---|
| 620px and below | Drawer navigation, two-row top bar, full-width buttons, bottom-sheet dialogs, 16px inputs, 44px touch targets, stacked table cards, 4-column Writing toolbar, compact sign-in brand, one-row term bar, stacked list rows with full-width buttons, Coding lab editor before the file rail |
| 621 to 940px | Single-row top bar, two-column grids, sticky table action column, short search placeholder, page heading and actions on one row, wider first table column, wrapping card headings, 260px Coding lab rail at 941px and wider |
| 941px and above | Sticky sidebar, 24px page padding, scroll cues hidden, Coding lab file rail 260px |
| 980px and above | Login page splits into two columns; Writing workspace goes two-column with a 280px side column |
| 1080px and above | Writing workspace side column grows to 320px; replay editor panes sit side by side with the student on the left and the instructor on the right (below 1080px a two-tab switcher shows one pane); three-column card grids |
| 1240px and above | Coding lab file rail grows to 280px; live preview beside the code; three-column replay library |

Test at 375px, 768px, 1024px and 1440px, and in landscape on a phone.

### Layout changes and problems solved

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
| LR-09 | A term bar under the top bar holds a Term label and one dropdown for every role; the option text includes status. Past terms show a read-only banner, and the term bar is hidden inside the replay player. | People need to see which academic year and semester they are viewing, and past records must not change, without repeating the same selector on each page. |
| LR-10 | Student navigation removes the separate Writing workspace and Coding lab items; My assignments opens the matching workspace by assignment type. | Two workspace pages duplicated the assignment flow and hid the type of work. |
| LR-11 | The Replay player fills the main column beside the sidebar, with student and instructor panes side by side from 1080px and a two-tab switcher below 1080px. Time controls and clickable section markers sit on the progress line. | A single step-by-step view did not let students practise alongside the recording, and the centered player with a side column wasted space. |
| LR-12 | Courses carry a section; Students and instructors and My students list subject, section, instructor and students for the selected term. | Instructors could not see students per section with the subject, and past-semester sections were hidden behind the global term bar. |
| LR-13 | The time slider and time controls sit in the instructor pane below its editor; instructor code types with a caret and status; seeking updates the code; the web viewer appears only for HTML and CSS sessions; editors, consoles and viewers have 8px outer margins. | Controls sat apart from the code, code appeared all at once, scrubbing did not match the code, and JavaScript sessions showed an empty web viewer. |
| LR-14 | The Administrator overview leads with four KPI cards, then Advisory signal bands and Review cases by state charts, then the Review queue, Next actions with storage status, Students by section and Recent audit events. | The old overview had four plain number cards, no visual comparison, and a Local storage KPI that told an administrator little about the selected term. |
| LR-15 | Replay controls are icon-only buttons for Back 10 sec, Play/Pause and Forward 10 sec with no border or fill, on the left of a continuous time slider with clickable section markers and a visible playhead, plus a time readout on the right. The Go to timestamp field, section label and section captions are removed. | A video-player style slider and section markers give direct jumps. The replay has no audio or subtitles, so a section label or captions are not needed. |
| LR-16 | Coding assignments and the replay player have Editor or Replay and Project files tabs with a folder list and read-only preview. | Students needed to see the project files without leaving the coding or replay context. |
| LR-17 | Duplicate term selectors are removed from My courses, Students and instructors / My students, the course form and the Assignments toolbar. New courses use the selected term. | Two term selectors on one page could disagree or make the current scope unclear. |
| LR-18 | The desktop sidebar toggles between 258px and a 72px icon-only rail. Page content fills the main column with no 1280px cap. | The fixed sidebar and narrow content cap left unused space on wide screens. Icons alone keep navigation available. |
| LR-19 | Phone: the term bar is one row, list rows stack their chips and full-width buttons under the text, and the Coding lab editor comes before the project and files rail. Tablet: the page heading and its buttons share one row, table cells use 12px side padding and the first column keeps a 210px minimum width, and the fixed action column uses tighter padding. Card headings wrap. | On phones the term bar and list rows wasted lines and pushed actions down, and the Coding lab rail pushed the editor below the fold. On tablets the heading buttons dropped below the title and long table titles wrapped one word per line. |

## Elevation & Depth

Almost flat. Depth comes from a white card on the canvas and from one soft shadow, not from stacked layers. There is no glass effect, no gradient and no blur except the scrim behind the drawer.

**Shadow vocabulary**

- `0 1px 2px rgba(23,23,23,0.06)`: every white card on the canvas. An ink tint, not a black one.
- `0 12px 32px rgba(23,23,23,0.18)`: dialogs, popovers and the open drawer. Nothing else uses this value.

In the dark theme, the code editor, terminal and replay player are flat ink surfaces on the ink canvas. In the light theme they are white panels with a thin panel border and no extra shadow.

Popovers grow from their trigger: notifications scale from the bell, and the account menu from the account button. Dialogs stay centred and fade in with a small rise. Toasts enter and leave from the bottom edge.

## Shapes

Corners are softly curved: 8px on buttons and inputs, 12px on cards, 16px on the login card and on dialogs. On phones, dialogs are bottom sheets with 16px top corners only. Chips are full pills. Stacked phone table rows use the card radius and shadow.

Borders are 1px and thin. Decorative edges use `#E5E7EB`; anything the person must find or operate uses `#6B7280`.

Focus is a two-tone ring that always shows an ink edge on a light surface (`0 0 0 2px #ffffff, 0 0 0 4px #171717`, 17.9:1) and an amber edge on a dark surface (`0 0 0 2px #171717, 0 0 0 4px #f5ab29`, 9.2:1). Amber is never the ring on white.

The logo is the Provenance mark: a red left half (`#B71C1C`) and an amber right top quarter, with no background. Icons are one line family on a 24px grid, 1.5 to 1.7 stroke, rounded ends, always SVG and never emoji. Decorative icons sit beside visible text and are hidden from assistive technology. Icon-only buttons always have an accessible name.

## Components

**Buttons** are quiet by default and red only once per section. Primary: red fill, white text, 8px radius, 40px tall on desktop and 44px on phone. Secondary: white fill, ink text, control border. Ghost: no border, ink-soft text. Danger: crimson fill, white text, always confirmed first. Icon: 40px square on desktop and 44px on phone. Hover darkens primary to `#8E1414` and gives secondary a surface-muted fill. Pressed responds on pointer down with `scale(0.97)` for 100ms. Disabled is 40% opacity with no pointer events, and the reason is written nearby, so the disabled state is never the only signal.

**Chips** carry every status, always with a word. Advisory bands: low (0 to 29) is surface muted with ink-soft text, "Low signal"; review suggested (30 to 59) is amber with ink text; elevated (60 to 100) is crimson tint with crimson text, "Elevated signal". Review states: "No review yet" and "Awaiting review" neutral, "Needs context" amber, "Explanation received" neutral with an info icon, "Cleared" an ink chip with white text and a check icon, "Follow-up required" crimson with white text.

**Cards** are white on the canvas, 12px radius, 16px padding, 1px `#E5E7EB` edge and the low shadow. A card holds one idea, with an optional Instrument Sans 600 heading at 15px. Cards in the same grid share one row height. KPI cards keep a 132px minimum height and clamp their footnote to two lines. Course cards keep a 200px minimum height and clamp the title to two lines and the description to three lines, so cards in one row line up.

**Inputs** are white, 40px tall with 8px radius, 12px horizontal padding, a `#6B7280` outline, and a label above the field that is linked to it. Placeholder text is never the label. Help text sits below the field. Errors sit next to the field in crimson with an icon, and say what happened and how to fix it. With several errors, a summary at the top lists each one, links to its field, and takes focus. Phone inputs are 16px text and at least 44px high.

**Navigation** lists only the pages of the current role. The active item has `aria-current="page"`, ink bold text and an amber tint background, with no amber left marker. A header toggle collapses the desktop sidebar to a 72px icon rail. Icons stay clickable, hidden labels stay in the accessibility tree, and titles give each link a visible tooltip when collapsed.

**Dialogs** come in three widths: slim 480px for confirmations, default 640px for forms, wide 840px for detail views. The header and footer stay fixed while the body scrolls, and the primary action sits at the bottom right. On phones every dialog becomes a bottom sheet with full-width footer buttons. The close button, Escape and a backdrop click all close it, and focus returns to the trigger. A form with unsaved input asks before closing.

**Tables** show a sticky header and scroll inside their own box at tablet width. At 621–940px, tables with an action column keep that column sticky on the right with a surface background and a left divider. At 620px and narrower, each row becomes a stacked card with a visible label for each value; the table keeps its header and cell roles for assistive technology, and the "Scroll sideways" hint is hidden. The Role settings table has no action column, so it does not use the sticky action column.

**Writing toolbar** is a single row of 40px icon buttons on desktop. At 620px and narrower it becomes a balanced 4-column grid (4 buttons on the first row, 3 on the second) with 44px buttons. The draft title field is at least 44px high on phones.

**Sign-in brand panel** is a full-height panel on desktop: white with an amber top accent in the light theme, ink in the dark theme. Behind its content sits a campus gate photograph, embedded as a WebP data URI in `style.css` and held under a wash (86% white in light mode, 84% ink in dark mode) so the brand text stays readable. At 620px and narrower it is a compact header with smaller padding, gaps and statement type, so the form and all three demo account buttons fit at 375×812.

**Top bar search** shows "Search courses, people, work" at 941px and wider and "Search" at 940px and narrower. The accessible label stays "Search Provenance".

**Coding lab file rail** is 260px wide at 941–1239px and 280px at 1240px and wider, so the project selector shows the full project name.

**Term bar** sits below the top bar on white with a thin border. It holds a Term label and one dropdown. Each option shows academic year, semester and status (Current, Past or Upcoming) as text, with no green. Status chips elsewhere use text labels: ink with a check for Current, neutral with a lock for Past, amber with a clock for Upcoming. Past terms show a neutral read-only banner. Courses, My courses, Students, My students and custom forms do not repeat the term selector.

**Assignment type chips** label Essay, Coding and Other in tables and in the assignment detail dialog. The assignment form has a type selector (Essay, Coding, Other). It also has Courses and Sections checkbox lists. The assignment goes to every chosen section of each chosen course.

**Assignment tabs** sit above the assignment list on the Assignments page. Students see Upcoming, Past due and Completed; Instructors see Open, Due soon and Closed. Each tab shows its count. Tabs share the amber underline style, use tab roles and support Left, Right, Home and End keys. On the course page Assignments tab, Instructors and Administrators see Upcoming and Past due groups sorted by due date, using the same group heading as the Student due date groups.

**Course sections** carry a section name such as "Section A". Course cards show the code, section and title. A course opens as its own page at `#/courses/<id>`, with Posts, Assignments and Members tabs and no dialog. On the Students and instructors (Administrator) and My students (Instructor) pages each section card shows the subject, section, instructor, term and a student roster table. Those pages use the top term dropdown and have no selector of their own. A new course uses the selected term; editing keeps its term. On phones the roster tables become labelled stacked cards.

**Administrator overview** uses the shared KPI cards and chart styles. A bar chart shows advisory signal bands (ink for low, amber for review suggested, crimson for elevated), and another shows students by section. Review cases by state use progress bars with ink, amber or crimson fills. Every chart has a text alternative and visible labels. The Review queue and Next actions with the local storage status line sit below in the split layout; charts stack in one column on phones.

**Replay player** is a full-page flat panel beside the sidebar (white in the light theme, ink in the dark theme), with the term bar hidden. The header holds the session title, session meta (course, steps, duration, language and instructor), progress saving chip, Save code copy button and a link back to the Replay Library. **Workspace tabs** above the panes switch between Replay and Project files. Project files shows the session's project folder list with README and step files, plus a read-only preview; choosing a file keeps the current time and playback state. **Replay panes** fill the player: the student pane on the left and the instructor pane on the right, side by side from 1080px and with a two-tab switcher below 1080px. Each pane has a monospace editor on a white surface, then its console and, when the session language is HTML or CSS, a web viewer below it. In the instructor pane, the editor and its time controls sit in one framed player box, with the timeline and control bar attached to the bottom edge of the frame. Icon-only buttons for Back 10 sec, Play or Pause replay and Forward 10 sec sit on the left of the time slider, and a time readout sits on the right. The buttons have no border and a transparent background; only the icon shows, in the panel text color, with a round hover highlight. The time slider is a range input in seconds with a visible playhead and clickable section markers at each step start; markers have labels with section number, time and title. No section label, section description or caption is shown above the slider. Dragging the slider seeks to the exact second and updates the code without changing the playing state. Previous and next step buttons are removed. Each editor, console and web viewer has an 8px outer margin inside its pane. The student pane is always editable. The instructor pane is read-only during playback; playback types its code character by character with a small "Instructor is typing…" status and a blinking caret that only animates opacity. While paused the instructor code can be edited, and Play resets it with the notice "Your edits were reset to the instructor's code." The session language is shown in the header and on the Replay library card. Focus inside the replay player uses `--focus-ring-panel`: the ink ring in the light theme and the amber ring in the dark theme.

**Coding workspace tabs** sit above the coding lab. Editor shows the lab. Project files shows the project folder list and a read-only preview. Choosing a file updates the preview and keeps focus on the chosen file. Tabs share the amber underline style, use tab roles and support Left, Right, Home and End keys.

**Charts** use ink as the main series, amber as the second, and crimson only for elevated or problem values, with a text summary.

## Motion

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

## Do's and Don'ts

### Do

- **Do** use semantic tokens from the frontmatter, never a raw hex value in a component.
- **Do** give every status a text label, and an icon where it helps.
- **Do** put the primary action in amber with ink text, one per section or dialog.
- **Do** use the ink focus ring on light surfaces and the amber ring on dark surfaces.
- **Do** name a button with a verb and an object, and reuse the same words in the dialog and the toast. "Submit writing" leads to "Writing submitted."
- **Do** keep the disabled reason as text near the control.
- **Do** animate `transform` and `opacity` for movement and state changes, use named color and border transitions under 150ms for hover feedback, and name the properties in every transition.
- **Do** keep phone touch targets at 44×44px and desktop targets at least 24×24px.
- **Do** mark simulated features, with the demo badge and a notice.
- **Do** keep table labels visible in stacked phone cards and keep table roles for assistive technology.

### Don't

- **Don't** use amber for text or as a focus ring on white.
- **Don't** put crimson on ink.
- **Don't** use muted `#6B7280` on the amber tint or on surface muted. Use ink soft.
- **Don't** use `#E5E7EB` or `#9CA3AF` for a control edge or an icon on white.
- **Don't** show status by color alone, or add a green success color. Success is an ink chip with white text and a check icon.
- **Don't** use all-caps labels, emoji icons, photographs or illustrations.
- **Don't** write `transition: all`, or animate width, height, top, left or max-width.
- **Don't** use a spinner. Data is local, so pages render at once.
- **Don't** let a writing signal look like a verdict. Use "advisory", "simulated" and "a person will review it".
- **Don't** hide a row action behind sideways scrolling on a phone.

## Technical Design

### Architecture

Provenance is a single-page front-end prototype. One HTML file contains the document head, inline CSS, shell markup and inline JavaScript. There is no backend, build framework, package runtime or database. The only external request is the Google Fonts stylesheet for Instrument Sans, Geist and Geist Mono.

The source is split into parts for editing and rebuilt into one file:

| Source part | Role |
|---|---|
| `provenance/src/head.html` | Document head, meta tags and font link |
| `provenance/src/style.css` | Design tokens, base styles, components, overlays, the sign-in background photo and responsive rules |
| `provenance/src/body-markup.html` | Skip link, sign-in root, app shell, top bar, search, dialog/popover roots and live regions |
| `provenance/src/js/01-core.js` | Helpers, icons, formatting, storage helpers |
| `provenance/src/js/02-data.js` | Demo data, seed state and storage keys |
| `provenance/src/js/03-overlays.js` | Toasts, focus trap, dialogs, popovers, drawer, global search |
| `provenance/src/js/04a-templates.js` | Overview, courses, course sections and students, and assignments templates |
| `provenance/src/js/04b-templates.js` | Writing, integrity review, users and audit templates |
| `provenance/src/js/04c-templates.js` | Coding lab, sessions, replay, reports, activity, settings and system states |
| `provenance/src/js/05a-actions.js` | Filters (including courses and students), writing actions, replay player actions and CSV helpers |
| `provenance/src/js/05b-dialogs.js` | Dialog builders and form handlers |
| `provenance/src/js/06-app.js` | Shell rendering, routing, event wiring and boot |

The built deliverable is `provenance/outputs/provenance-prototype.html`. The pre-change backup is in `provenance/backup/2026-12-17-layout-redesign/`. Do not edit the built file directly.

### Routing and access

Routes use hash paths: `#/`, `#/overview`, `#/courses`, `#/students` (Students and instructors for Administrators, My students for Instructors), `#/assignments`, `#/assignments/<id>` (Student assignment workspace), `#/integrity`, `#/sessions`, `#/replay`, `#/replay/<id>`, `#/reports`, `#/users`, `#/audit`, `#/activity` and `#/settings`. The old `#/writing` and `#/coding` hashes redirect to `#/assignments`. A Student assignment workspace renders by assignment type: Essay opens the writing editor and advisory side column, Coding opens the coding lab, Other shows details and submission. Unknown paths show the Page not found state. Each route declares allowed roles. If the signed-in role is not allowed, the shell shows the access-denied banner and hides the page content. This is an interface rule, not a security boundary.

### State and storage

Demo data is seeded in memory. `localStorage` stores only the session, settings, edited user list and the selected term id. Writing text and student code stay in page memory; typed, pasted and copied text is never stored. If storage is blocked, the prototype keeps working in the tab and shows the storage warning on the Administrator overview and in Privacy and settings.

Academic terms are seeded in memory (`id`, `academicYear`, `semester`, `startDate`, `endDate`; status is derived as Current, Past or Upcoming). The current term comes from today's date in Asia/Manila; an Administrator override and term edits stay in memory. Courses, assignments, cases, sessions, audit events and notifications carry a `termId`. Courses also carry a `section`, and sessions carry a `language` (JavaScript, Python, Java, HTML or CSS). An assignment carries `courseIds`, a list of the course sections it targets. The assignment form picks one or more courses and one or more sections, and the assignment goes to every matching course section. Lists, filters, search, reports and CSV exports read all target courses. The top term dropdown is the only term selector and filters every list, KPI, search result and CSV export by the selected term. User accounts and roles are not term-bound. A new course uses the selected term; editing keeps its term. Past terms are read-only: the route shows a neutral banner and mutating actions are blocked.

### Rendering and overlays

Pages render synchronously from templates into `#main-content`. Dialogs render into `#dialog-root` with a focus trap, Escape handling, backdrop close, dirty-form confirmation and focus return. Popovers render into `#popover-root` and close on Escape, outside click or item choice. Toasts announce through a polite live region. The mobile drawer uses a scrim and closes on scrim tap, Escape or navigation.

### Table enhancement helper

A layout-only helper `enhanceTables(root)` runs after page render, dialog open and filter updates. It reads each `.data-table` header row and:

- sets `role="table"`, `role="rowgroup"`, `role="row"`, `role="columnheader"` and `role="cell"` so table semantics stay when CSS changes display at phone width;
- sets `data-label` on each body cell from its column header, used by the stacked card labels;
- adds `has-actions` when the last header is "Actions", used to scope the sticky action column at tablet width.

The helper does not change data, validation or business logic.

### Responsive implementation

- **Phone (≤620px)**: stacked table cards, 4-column Writing toolbar, 44px controls, compact sign-in brand, drawer navigation, two-row top bar, bottom-sheet dialogs, a one-row term bar, list rows that stack their chips and full-width buttons under the text, and a Coding lab that shows the editor before the project and files rail.
- **Tablet (621–940px)**: single-row top bar, sticky action column on tables with actions, short search placeholder, two-column grids, page heading and action buttons on one row, table cells with 12px side padding and a 210px minimum width for the first column, tighter padding in the fixed action column, and wrapping card headings.
- **Desktop (≥941px)**: sticky 258px sidebar that toggles to a 72px icon rail, 24px page padding, scroll cues hidden, Coding lab rail 260px. Content fills the main column with no max-width cap.
- **Writing workspace (≥980px)**: two columns with a 280px side column; at ≥1080px the side column grows to 320px.
- **Replay player**: full width beside the sidebar with the term bar hidden. Replay and Project files tabs sit above the panes. At ≥1080px the student pane sits on the left and the instructor pane on the right; each has its editor above its console and, for HTML and CSS sessions, its web viewer. In the instructor pane the controls and timeline sit at the bottom edge of the editor frame. Below 1080px a two-tab switcher (My code / Instructor's code) shows one pane, with 44px tabs and Left/Right/Home/End keys; play controls are in the Instructor's code pane. Section markers and time controls are 44px targets on phones. Editors, consoles and viewers have 8px outer margins.
- **Coding lab (≥1240px)**: Editor and Project files tabs above the lab; file rail 280px, live preview beside the code, three-column replay library.

### Accessibility

Target WCAG 2.2 Level AA. The prototype provides a skip link, landmarks, one H1 per page, labelled controls, visible two-tone focus rings, dialog focus trap and return, keyboard search and editor support, polite live regions for toasts, writing word count and the replay typing status, text labels for every status, reduced-motion support and 44px phone targets. Contrast is checked with the palette table in `UIUX.md`. Each replay pane has an accessible name and labelled editor, console and viewer. Section markers are buttons with section, time and title labels, and the range input keeps a text value. Replay, Coding workspace and replay pane tabs use tab roles with arrow-key support. The desktop sidebar toggle reports expanded state and gives the collapsed rail link titles. Focus inside the replay player uses `--focus-ring-panel`: the ink ring in the light theme and the amber ring in the dark theme. With reduced motion on, replay playback jumps to the recorded checkpoint instead of typing and the typing caret stops blinking.

### Verification

The current build is checked with the project's smoke and feature browser scripts plus static scans. In this pass, the rebuild check reports that the built HTML matches `provenance/src/`, the inline script parses with no error, and headless Chromium screenshots at 390×844 and 768×1024 cover the overviews, assignments table, course page, replay library, replay player and Coding lab. Earlier browser passes cover multi-course assignment creation and rows, the replay control box without a section label and with borderless icon-only buttons, replay play/pause, Back 10 sec, Forward 10 sec, slider and section-marker seeking, and removal of previous/next buttons; Replay and Coding Project files tabs with file selection, focus and preserved replay time; the single term dropdown, absent duplicate term selectors and course creation in the selected term; sidebar collapse to a clickable 72px rail and expand; mobile drawer open and close; full-width content and replay player at 1440px and 1920px; 44px phone controls; no horizontal overflow at 375, 768 and 1920; and no page errors. Earlier passes checked role access, consent and storage, past terms, course sections and rosters, the Administrator overview dashboard, rendered contrast, reduced motion, typing status, conditional web viewer and pane margins. The original separate Playwright suites named in `specs/001-responsive-layout-improvement/quickstart.md` are not present in this environment; see `UIUX.md` §16 for current verification and limits.
