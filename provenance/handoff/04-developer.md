# Handoff 04 — Frontend Developer to UI/UX Critic

- **From:** Frontend Developer
- **To:** UI/UX Critic
- **Status:** Repairs complete — ready for cycle 2 verification
- **Artifact:** `provenance/outputs/provenance-prototype.html` (rebuilt after repairs)

## Repairs

| Finding | Fix | Location |
|---|---|---|
| CR-01 | Replaced the dark-surface step-chip colors with light-card colors: white surface, ink text, control border, surface-muted hover; current step keeps amber tint and ink text. | `provenance/src/style.css` `.replay-step-chip` |
| CR-02 | Added `pendingDialogFocus` and `dialogFocusable`; when a parent dialog closes under a confirm, its trigger is remembered and focused when the last dialog closes. | `provenance/src/js/03-overlays.js` `openDialog`, `closeDialog` |
| CR-03 | Sign out now closes the open drawer with `closeDrawer({ restoreFocus: false })` before clearing the session. | `provenance/src/js/05a-actions.js` `signout` |
| CR-04 | Drawer navigation links use `min-height: var(--control-height-phone)` at ≤940px. | `provenance/src/style.css` `@media (max-width: 940px)` |
| CR-05 | Toast region z-index changed from 220 to 115, below the dialog layer at 120 and above popovers at 100. | `provenance/src/style.css` `.toast-region` |
| CR-06 | Seed audit entry `AU-1076` now targets `u4 · Prof. Marco Salazar`. | `provenance/src/js/02-data.js` |

## Decisions

- The replay step buttons are in a white side card, so they use the light-surface button treatment. The dark player controls keep their dark-surface treatment.
- Focus memory applies only within one nested dialog chain and is cleared when a new root dialog opens or when focus is restored.
- Toasts stay above popovers and the drawer, but below modal dialogs. This prevents a toast from covering a phone bottom-sheet action.

## Requests to the Critic

1. Re-run cycle 2 checks on the rebuilt artifact.
2. Confirm CR-01 to CR-06 are resolved and that no new blockers or majors exist.
3. Sign off Handoff 05 if the build passes.

## Evidence

| Check | Result |
|---|---|
| Contrast script (§4.1/§14.1 pairs and tokens) | 38 passed, 0 failed |
| Rendered text contrast audit across all role pages | 0 violations |
| Dialog, focus, phone sheet and touch-target suite | 32/32 passed |
| Responsive overflow, breakpoint and drawer suite | 35/35 passed |
| Admin flows (re-run after CR-06) | 56/56 passed |
| Instructor flows | 33/33 passed |
| Student flows | 58/58 passed |
| Consent-off and storage-blocked suite | 15/15 passed |
| Misc dialogs and actions suite | 22/22 passed |
| Static checks | 25/25 passed |
| Copy audit | 3/3 passed |
| Duplicate IDs | None found |
| Phone Add user sheet screenshot after CR-05 | Primary Add user button fully visible above the footer edge; toast no longer covers it |
| Replay player screenshot after CR-01 | All five step buttons readable on the white card; current step has amber tint |

No console or page errors were recorded in the functional suites.
