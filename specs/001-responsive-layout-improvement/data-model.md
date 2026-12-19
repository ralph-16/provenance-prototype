# Data Model: Responsive Layout Improvement

**Feature**: [spec.md](./spec.md)
**Date**: 2026-12-17

## Summary

No data entity, field, relationship, validation rule or storage rule changes. The layout uses the existing demo data. This document records the entities that the layout must keep intact.

## Existing Entities (unchanged)

| Entity | Key fields | Used by |
|---|---|---|
| User | id, name, email, role, active, unit | Sign in, Users and roles, role-scoped navigation, search, audit |
| Course | id, code, title, term, description, instructorId, roster, announcements | Courses, course detail, assignments, reports, coding sessions |
| Assignment | id, courseId, title, instructions, dueAt, monitor, submissions | Assignments, assignment detail, writing workspace, reports |
| Submission | studentId, submittedAt, words, caseId | Assignment detail, integrity review, reports |
| Writing draft | assignmentId, title, text (page memory only), timeline, saved word count and time | Writing workspace |
| Integrity case | id, assignmentId, studentId, score, state, events, explanation, decision | Integrity review, case dialog, reports, student explanation |
| Coding session | id, courseId, title, summary, recordedAt, duration, steps | Coding sessions, replay library, replay player |
| Replay progress | userId, sessionId, step index | Replay player, My activity |
| Notification | id, role/user, title, body, read, target | Top bar bell, notifications popover |
| Audit event | id, at, actor, role, action, target, detail, category | Audit log, institution activity, overview |
| Settings | consent switches, retention period, replay consent | Privacy and settings, replay saving, storage status |

## Layout-only attributes

These attributes are added to the rendered DOM for layout and accessibility. They are not stored and do not change business data.

| Attribute | Where | Purpose |
|---|---|---|
| `data-label` | Each `td` in a data table | Visible field label in stacked phone cards; matches the column header text. |
| `role="table"`, `role="rowgroup"`, `role="row"`, `role="columnheader"`, `role="cell"` | Data tables | Preserve table semantics when CSS changes display at phone width. |
| `has-actions` class | Data table whose last header is "Actions" | Enables the sticky action column at 621–940px only. |

## Invariants

- Writing text is never written to `localStorage`.
- A writing signal stays advisory and never changes a grade, blocks a submission or creates a finding.
- Role-scoped data and navigation stay the same.
- No new entity, field, route or storage key is added.
