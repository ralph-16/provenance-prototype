---
name: Provenance
description: Academic-integrity and learning workspace for higher education, where every writing signal is advisory.
colors:
  ink: "#030712"
  ink-soft: "#4B5563"
  muted: "#6B7280"
  white: "#ffffff"
  amber: "#f5ab29"
  amber-hover: "#E0991F"
  amber-tint: "#FEF3DC"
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
components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.amber-hover}"
    textColor: "{colors.ink}"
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
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "2px 10px"
  chip-review-suggested:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "2px 10px"
  chip-elevated:
    backgroundColor: "{colors.crimson-tint}"
    textColor: "{colors.crimson}"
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

Provenance is a workspace where people finish work: review a case, write an essay, record a session, manage accounts. The screen is a page that someone has marked with a pencil. Ink carries the reading, amber carries the next action, and crimson marks the one thing that needs a person now. Nothing else decorates the page.

This document is the target brand. The code in the project still loads Inter, Crimson Pro and JetBrains Mono on the earlier navy palette, so treat every value here as the value to move to. The source of truth for behavior stays the code in `app/`, `components/`, `views/`, `lib/` and `app/globals.css`.

Mode is **Operate**. Scanability, consistency and the real usage scene lead. Ambition shows as precision and restraint, not as ornament. The product rule shapes the look: a writing signal is advisory. It never changes a grade, blocks a submission or creates a finding on its own. The interface must look like a helper, never like a judge.

**Key Characteristics:**

- Ink and white do most of the work. Amber marks the action. Crimson marks danger and elevated signals, and nothing else.
- Instrument Sans for headings, Geist for body and UI, Geist Mono for code. Both main fonts are sans-serif, so weight, size and tracking carry the hierarchy.
- White cards on a soft canvas, thin borders, soft ink-tinted shadow.
- Sentence case everywhere. No all-caps labels, no eyebrow text.
- Every status also has a word. Color never carries meaning alone.
- No imagery. No photographs, no illustrations, no emoji.

## Colors

A four-color brand on near-white paper: ink, amber, white and crimson. The neutrals and tints between them are derived, and are not part of the brand palette.

### Primary

- **Amber** (`#f5ab29`): the primary action fill, the active navigation marker and warning chips. Amber is a fill, never text or an outline on white. Ink text sits on it at 10.3:1.
- **Amber hover** (`#E0991F`): the primary button on hover. Ink text on it is 8.4:1.

### Neutral

- **Ink** (`#030712`): primary text, and dark surfaces such as the code editor, the terminal, the replay player and, if approved, the sidebar. 20.1:1 on white.
- **White** (`#ffffff`): cards, dialogs, inputs, and text on ink and crimson.
- **Canvas** (`#F9FAFB`): the page background behind cards.
- **Surface muted** (`#F3F4F6`): hover rows, toolbars, notice cards.
- **Border** (`#E5E7EB`): decorative dividers and card edges only. It falls below 3:1 on white, so it never outlines a control.
- **Control border** (`#6B7280`): the outline of inputs, checkboxes and switches. It is 4.8:1 on white, above the 3:1 minimum.
- **Ink soft** (`#4B5563`): secondary text on any light surface, including tints. 7.6:1 on white.
- **Muted** (`#6B7280`): captions and hints, on white or canvas only.
- **Muted light** (`#9CA3AF`): secondary text on ink. 7.9:1 there, and never on white.
- **Amber tint** (`#FEF3DC`): active navigation background and info banners.
- **Crimson tint** (`#FBEAEA`): error banners and the elevated-signal chip background.

### Secondary

- **Crimson** (`#a60212`): errors, destructive actions, elevated signals and follow-up required. 8.0:1 on white, 6.8:1 on crimson tint. Never on ink, where it is 2.5:1.

### Named Rules

**The Amber Is A Fill Rule.** Amber is a fill for actions, markers and warning chips. It is not text and not a focus ring on white, where it is about 2:1.

**The Muted Stays On Paper Rule.** Muted `#6B7280` is for white and canvas only, at 4.8:1 and 4.6:1. On the amber tint or on surface muted it is 4.4:1 and fails. Use ink soft on any tinted surface.

**The Crimson Means Stop Rule.** Crimson is for errors, destructive actions and elevated signals. It never marks success, and it never sits on ink.

## Typography

**Display Font:** Instrument Sans (fallback system-ui, sans-serif), at 600 and 700.
**Body Font:** Geist (fallback system-ui, sans-serif), at 400, 500 and 600.
**Label-Mono Font:** Geist Mono for the code editor, the terminal, IDs and timestamps. No display or body role.

Instrument Sans is geometric and quiet. Geist is a small, sturdy text face. Both are sans-serif, so they must be told apart by weight, size and tracking, not by style. Instrument Sans takes the wordmark, page titles and every heading. Geist takes body text, labels, buttons, tables and navigation. Geist Mono only appears where the person reads code or an exact value. Both main fonts load through `next/font/google`.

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

### Named Rules

**The Sentence Case Rule.** Labels, headings and buttons use sentence case. No all-caps and no eyebrow text above a heading, unless the small label tells the person something, such as the role a page belongs to.

**The Two Sans Rule.** Because both fonts are sans-serif, never rely on the family alone to separate two levels. Change weight or size as well.

## Layout

A 4px base, with steps at 4, 8, 12, 16, 24, 32 and 48. Component gaps use 8 or 12. Card padding is 16, and 12 on phones. Section gaps are 24 or 32. Page padding is 24px on desktop and 16px on phones. Maximum content width is 1280px.

The app shell has a sticky 258px sidebar and a sticky white top bar with a thin border. From 941px the sidebar is always visible. At 940px and narrower it becomes a 268px drawer that slides in from the left over an ink scrim at about 45% opacity, and the top bar wraps onto two rows.

Patterns: card grids go 1 column on phones, 2 on tablets, 3 on desktop. The KPI row is 2 columns on phones and 4 on desktop. Split layouts stack on narrow screens. The writing workspace adds a 320px side column from 1080px. The coding lab moves its live preview beside the code at 1240px.

Breakpoints:

| Width | What changes |
|---|---|
| 620px and below | Drawer navigation, two-row top bar, full-width buttons, bottom-sheet dialogs, 16px inputs, 44px touch targets |
| 621 to 940px | Single-row top bar, two-column grids, narrower file rail in the editor |
| 941px and above | Sticky sidebar, 24px page padding, scroll cues hidden |
| 980px and above | Login page splits into two columns |
| 1080px and above | Writing workspace and replay player go two-column; three-column card grids |
| 1240px and above | Coding lab preview beside the code; three-column replay library |

Test at 375px, 768px, 1024px and 1440px, and in landscape on a phone.

## Elevation & Depth

Almost flat. Depth comes from a white card on the canvas and from one soft shadow, not from stacked layers. There is no glass effect, no gradient and no blur except the scrim behind the drawer.

**Shadow Vocabulary**

- `0 1px 2px rgba(3,7,18,0.06)`: every white card on the canvas. An ink tint, not a black one.
- `0 12px 32px rgba(3,7,18,0.18)`: dialogs, popovers and the open drawer. Nothing else uses this value.

The dark code editor, terminal and replay player are flat ink surfaces. They sit on the canvas with no extra shadow.

Popovers grow from their trigger: notifications scale from the bell, and the account menu from the account button. Dialogs stay centred and fade in with a small rise. Toasts enter and leave from the bottom edge.

## Shapes

Corners are softly curved: 8px on buttons and inputs, 12px on cards, 16px on the login card and on dialogs. On phones, dialogs are bottom sheets with 16px top corners only. Chips are full pills.

Borders are 1px and thin. Decorative edges use `#E5E7EB`; anything the person must find or operate uses `#6B7280`.

Focus is a two-tone ring that always shows an ink edge on a light surface (`0 0 0 2px #ffffff, 0 0 0 4px #030712`, 20.1:1) and an amber edge on a dark surface (`0 0 0 2px #030712, 0 0 0 4px #f5ab29`, 10.3:1). Amber is never the ring on white.

The logo is a proposed ink tile with a white serif "P" and an amber check. Icons are one line family on a 24px grid, 1.5 to 1.7 stroke, rounded ends, always SVG and never emoji. Decorative icons sit beside visible text and are hidden from assistive technology. Icon-only buttons always have an accessible name.

## Components

**Buttons** are quiet by default and amber only once per section. Primary: amber fill, ink text, 8px radius, 40px tall on desktop and 44px on phone. Secondary: white fill, ink text, control border. Ghost: no border, ink-soft text. Danger: crimson fill, white text, always confirmed first. Icon: 40px square on desktop and 44px on phone. Hover darkens primary to `#E0991F` and gives secondary a surface-muted fill. Pressed responds on pointer down with `scale(0.97)` for 100ms. Disabled is 40% opacity with no pointer events, and the reason is written nearby, so the disabled state is never the only signal.

**Chips** carry every status, always with a word. Advisory bands: low (0 to 29) is surface muted with ink-soft text, "Low signal"; review suggested (30 to 59) is amber with ink text; elevated (60 to 100) is crimson tint with crimson text, "Elevated signal". Review states: "No review yet" and "Awaiting review" neutral, "Needs context" amber, "Explanation received" neutral with an info icon, "Cleared" an ink chip with white text and a check icon, "Follow-up required" crimson with white text.

**Cards** are white on the canvas, 12px radius, 16px padding, 1px `#E5E7EB` edge and the low shadow. A card holds one idea, with an optional Instrument Sans 600 heading at 15px.

**Inputs** are white, 40px tall with 8px radius, 12px horizontal padding, a `#6B7280` outline, and a label above the field that is linked to it. Placeholder text is never the label. Help text sits below the field. Errors sit next to the field in crimson with an icon, and say what happened and how to fix it. With several errors, a summary at the top lists each one, links to its field, and takes focus.

**Navigation** lists only the pages of the current role. The active item has `aria-current="page"`, an amber left marker, ink bold text and an amber tint background.

**Dialogs** come in three widths: slim 480px for confirmations, default 640px for forms, wide 840px for detail views. The header and footer stay fixed while the body scrolls, and the primary action sits at the bottom right. On phones every dialog becomes a bottom sheet with full-width footer buttons. The close button, Escape and a backdrop click all close it, and focus returns to the trigger. A form with unsaved input asks before closing.

**Tables** scroll inside their own box with a sticky header, and show a "scroll sideways" hint on narrow screens. Charts use ink as the main series, amber as the second, and crimson only for elevated or problem values, with a text summary.

## Do's and Don'ts

### Do:

- **Do** use semantic tokens from the frontmatter, never a raw hex value in a component.
- **Do** give every status a text label, and an icon where it helps.
- **Do** put the primary action in amber with ink text, one per section or dialog.
- **Do** use the ink focus ring on light surfaces and the amber ring on dark surfaces.
- **Do** name a button with a verb and an object, and reuse the same words in the dialog and the toast. "Submit writing" leads to "Writing submitted."
- **Do** keep the disabled reason as text near the control.
- **Do** animate `transform` and `opacity` only, and name the properties in the transition.
- **Do** keep phone touch targets at 44×44px and desktop targets at least 24×24px.
- **Do** mark simulated features, with the demo badge and a notice.

### Don't:

- **Don't** use amber for text or as a focus ring on white.
- **Don't** put crimson on ink.
- **Don't** use muted `#6B7280` on the amber tint or on surface muted. Use ink soft.
- **Don't** use `#E5E7EB` or `#9CA3AF` for a control edge or an icon on white.
- **Don't** show status by color alone, or add a green success color. Success is an ink chip with white text and a check icon.
- **Don't** use all-caps labels, emoji icons, photographs or illustrations.
- **Don't** write `transition: all`, or animate width, height, top or left.
- **Don't** use a spinner. Data is local, so pages render at once.
- **Don't** let a writing signal look like a verdict. Use "advisory", "simulated" and "a person will review it".
