# Handoff 03 — UI/UX Critic to Frontend Developer

- **From:** UI/UX Critic
- **To:** Frontend Developer
- **Status:** Changes requested — review cycle 1 of 3
- **Reviewed artifact:** `provenance/outputs/provenance-prototype.html`
- **Sources:** `UIUX.md`, `DESIGN.md`, `provenance/plan.md`, `provenance/handoff/02-developer.md`

## Findings

| ID | Severity | Location | Source | Evidence | Required fix |
|---|---|---|---|---|---|
| CR-01 | Major | `provenance/src/style.css` `.replay-step-chip` | UIUX.md §14.1 contrast; §7.3 status colors | Contrast audit on Student `#/replay/rs103`: step buttons rendered white text on a white card, ratio 1.00:1; only the current step was readable. | Style the step buttons for the light card: ink text, white surface, control border; keep the amber tint for the current step. |
| CR-02 | Major | `provenance/src/js/03-overlays.js` `closeDialog` | UIUX.md §8.2 focus return | After editing a user and choosing Discard changes in the nested confirm, `document.activeElement` was `<main id="main-content">`, not the Add user trigger. | Remember the parent dialog trigger when a parent closes under a confirm, and focus it when the last dialog closes. |
| CR-03 | Major | `provenance/src/js/05a-actions.js` `signout` | UIUX.md §5.1 drawer closes on page change | On a 375px viewport, signing out from the open drawer left the drawer and scrim open; the scrim intercepted clicks on the next page. | Close the drawer on sign out before changing route. |
| CR-04 | Minor | `provenance/src/style.css` `.nav-link` at ≤940px | UIUX.md §6 phone touch targets | Drawer navigation links measured 40px high at 375px; the requirement is 44px. | Set a 44px minimum height for drawer navigation links. |
| CR-05 | Minor | `provenance/src/style.css` `.toast-region` | UIUX.md §8.2 bottom sheet; §8.4 toast | Phone screenshot of Add user showed the sign-in toast covering the primary Add user button in the bottom sheet. | Put toasts below the dialog layer so an open sheet is not covered. |
| CR-06 | Minor | `provenance/src/js/02-data.js` seed audit `AU-1076` | Data coherence; UIUX.md §12 | Seed audit entry named `u7 · Rina Domingo`, but no such user exists in the seeded Users list. | Point the entry at the seeded inactive account `u4 · Prof. Marco Salazar`. |

## Checks that passed in cycle 1

- All 15 pages plus system states render for permitted roles; role denials show the §5.5 banner without page content.
- No horizontal page overflow at 375, 620, 768, 940, 941, 1024, 1080, 1240 or 1440px; sidebar is 258px at ≥941px and the drawer is 268px at ≤940px.
- Closed drawer is inert, `aria-hidden="true"`, off screen and skipped by Tab.
- Dialog sizes 480/640/840, focus trap, Escape/backdrop/close, unsaved-input confirm and phone bottom sheet work.
- Design tokens match DESIGN.md and UIUX.md; fonts, logo, icon family and single Google Fonts link pass.
- Copy audit passes: no banned phrases, no all-caps display text, verb-and-object buttons, same words through flows.
- No duplicate IDs on any role page; no console or page errors in the functional suites.

## Requests to the Developer

1. Fix CR-01 to CR-06.
2. Re-run the contrast script, dialog/focus checks, phone drawer checks, admin flows and responsive sweep.
3. Return Handoff 04 with the fix locations and fresh evidence.
