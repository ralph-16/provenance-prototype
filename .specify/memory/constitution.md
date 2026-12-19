<!--
Sync Impact Report
- Version change: template (unversioned) -> 1.0.0
- Modified principles: all template placeholders replaced with project principles
- Added sections: Additional Constraints; Development Workflow
- Removed sections: none
- Follow-up TODOs: none
-->

# Provenance Prototype Constitution

## Core Principles

### I. Preserve Existing Behavior (NON-NEGOTIABLE)

Every existing screen, role, action, dialog, storage rule, validation rule and business rule MUST remain intact. A layout change MUST NOT remove a feature, change business logic, add a feature, or change what data is stored. The prototype's advisory-signal rule MUST stay advisory: it never changes a grade, blocks a submission or creates a finding.

### II. Single-File Self-Contained Prototype

The deliverable MUST remain one HTML file with inline CSS and JavaScript. It MUST NOT add a backend, real authentication, email, payments, analytics or new external services. The only external request MUST remain the single Google Fonts stylesheet for Instrument Sans, Geist and Geist Mono.

### III. Design System Fidelity

Visual values MUST come from `DESIGN.md` tokens and `UIUX.md` behavior. Use Instrument Sans for headings, Geist for body text and Geist Mono for code. Use the ink, amber and crimson palette; do not add green, blue or navy. Keep the 258px desktop sidebar, 268px mobile drawer and the 620/940/980/1080/1240px breakpoints unless a documented layout problem requires a change.

### IV. Accessibility WCAG 2.2 AA

Every change MUST keep WCAG 2.2 AA: text contrast, visible focus, keyboard operation, focus trap and return in dialogs, labelled controls, status text labels, polite live regions, reduced-motion support, 44px phone touch targets and 24px desktop targets. Decorative icons MUST be hidden from assistive technology.

### V. Responsive Verification

Every layout change MUST be checked at 375px, 768px, 1024px and 1440px, plus phone landscape. Pages MUST NOT overflow horizontally. Tables, dialogs, forms and navigation MUST remain usable at each width. Phone dialogs MUST remain bottom sheets.

### VI. Evidence-Based Layout Changes

Each layout change MUST name the problem it solves and MUST be verified with a screenshot, DOM measurement or automated check. `DESIGN.md` and `UIUX.md` MUST describe the resulting layout and the problem solved. Unverified claims MUST be reported as unverified.

## Additional Constraints

- Source files: `provenance/outputs/provenance-prototype.html` is the deliverable; `provenance/src/` holds the build parts; `provenance/backup/2026-12-17-layout-redesign/` holds the pre-change backup.
- Source documents: `DESIGN.md` is the visual and technical design source; `UIUX.md` is the behavior, flow, responsive and accessibility source.
- Layout review: `provenance/layout-review.md` lists the problems LR-01 to LR-08 that this change must solve.
- No new routes, data, roles, services or features.
- Do not overwrite the user's existing files during Spec Kit initialization.

## Development Workflow

1. Run Spec Kit constitution, specify, plan, tasks, implement and converge steps in order.
2. Rewrite `DESIGN.md` and `UIUX.md` from the approved spec and plan before implementation.
3. Implement in `provenance/src/`, rebuild the single HTML file, and keep the backup untouched.
4. Run the existing functional suites, contrast audit, copy audit, responsive checks and new layout checks.
5. Repeat implement and converge until converge reports `Converged`.

## Governance

This constitution supersedes conflicting layout practices for this change. Amendments require a documented reason, a version bump and review of affected documents. Versioning follows semantic versioning: MAJOR for incompatible principle changes, MINOR for new or expanded principles, PATCH for clarifications. Every implementation review MUST check compliance with this constitution and report any exception.

**Version**: 1.0.0 | **Ratified**: 2026-12-17 | **Last Amended**: 2026-12-17
