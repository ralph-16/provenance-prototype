/* ============================================================
   Writing workspace (PG-05) — signal, timeline, explanation
   ============================================================ */
function ensureDraft(userId, assignmentId) {
  if (!state.drafts[userId]) state.drafts[userId] = {};
  if (!state.drafts[userId][assignmentId]) state.drafts[userId][assignmentId] = newDraft('', { title: '' });
  return state.drafts[userId][assignmentId];
}
function computeSignal(draft) {
  const words = countWords(draft.text);
  const t = draft.tracker || {};
  if (words === 0) {
    return { score: 0, reasons: ['No draft yet. Start writing to see the advisory signal.'] };
  }
  let score = 0;
  const reasons = [];
  const ratio = clamp((t.pastedWords || 0) / Math.max(words, 1), 0, 1);
  if (ratio >= 0.15) {
    score += Math.round(ratio * 45);
    reasons.push('Pasted text makes up ' + Math.round(ratio * 100) + '% of the draft.');
  } else {
    reasons.push('Pasted text makes up a small part of the draft.');
  }
  if (words >= 40 && (t.activeMs || 0) < 25000) {
    score += 25;
    reasons.push('The first 40 or more words appeared in under 25 seconds of active typing.');
  } else if (words >= 40 && (t.activeMs || 0) < 60000) {
    score += 12;
    reasons.push('The draft reached 40 words in under a minute of active typing.');
  } else {
    reasons.push('The draft was typed over more than a minute of active typing.');
  }
  if ((t.copyCount || 0) > 0) {
    score += Math.min(20, t.copyCount * 10);
    reasons.push('Text was copied from the draft ' + t.copyCount + ' ' + plural(t.copyCount, 'time') + '.');
  } else {
    reasons.push('No copied text was recorded.');
  }
  if ((t.deletions || 0) >= 5) reasons.push('The draft shows ' + t.deletions + ' deletions, so the writer revised while typing.');
  return { score: clamp(score, 0, 100), reasons: reasons.slice(0, 4) };
}
function signalBodyHTML(sig) {
  return '<div class="signal-score-row"><div class="signal-score"><span class="kpi-value">' + sig.score + '</span><span class="secondary">/ 100</span></div>' + bandChip(sig.score) + '</div>' +
    '<ul class="signal-reasons">' + sig.reasons.map(r => '<li>' + icon('info', 'icon-sm') + '<span>' + esc(r) + '</span></li>').join('') + '</ul>';
}
function writingTimelineHTML(draft) {
  if (!draft.timeline || !draft.timeline.length) {
    return '<div class="empty-state">' + icon('clock') + '<h3 class="card-title">No drafts saved yet</h3><p>Save a draft to add a word count and time to this timeline. The text is never written to storage.</p></div>';
  }
  const items = draft.timeline.slice().reverse().map(t => ({ title: 'Draft saved at ' + t.words + ' ' + plural(t.words, 'word'), meta: fmtShort(t.at) + ' · Asia/Manila', tone: '' }));
  return timelineHTML(items);
}
function writingDetailsHTML(a) {
  if (!a) return '';
  const c = getCourse(a.courseId);
  const uid = state.session.userId;
  return '<section class="card"><div class="card-head"><div><h2 class="card-title">Assignment details</h2><p class="small secondary">' + esc(c ? c.code + ' · ' + c.title : '') + '</p></div>' + flowStatusChip(assignmentStatusFor(a, uid)) + '</div>' +
    '<div class="writing-details"><div><p class="label secondary">Due</p><p>' + esc(fmtDue(a.dueAt)) + '</p></div>' +
    '<div><p class="label secondary">Advisory monitoring</p><p>' + monitorChip(a.monitor) + '</p></div></div>' +
    '<p class="mt-3">' + esc(a.instructions) + '</p>' +
    '<div class="btn-row mt-3"><button type="button" class="btn btn-secondary btn-sm" data-action="open-monitor-details" data-id="' + esc(a.id) + '">View monitor details</button></div></section>';
}
function writingExplanationHTML(uid, assignmentId) {
  const c = caseForStudentAssignment(uid, assignmentId);
  if (!c) {
    return '<div class="subheading">' + chip('No review yet', 'chip-neutral') + '</div><p class="secondary mt-2">If an instructor asks for context, you can add an explanation here. It stays on the record.</p>' +
      '<button type="button" class="btn btn-secondary mt-3" disabled aria-describedby="explain-why">Add context</button>' +
      '<p class="small secondary mt-2" id="explain-why">Adding context opens when an instructor asks for it.</p>';
  }
  let html = '<div class="subheading">' + reviewChip(c.state) + '</div>';
  if (c.explanation) {
    html += '<div class="explanation-box"><p>' + esc(c.explanation.text) + '</p><p class="small secondary mt-2">Added ' + esc(fmtShort(c.explanation.at)) + ' · Asia/Manila</p></div>';
  } else {
    html += '<p class="secondary mt-2">No context added yet. Your explanation stays on the record and your instructor can read it.</p>';
  }
  html += '<div class="btn-row mt-3"><button type="button" class="btn btn-secondary btn-sm" data-action="open-explanation" data-case="' + esc(c.id) + '">' + (c.explanation ? 'Edit explanation' : 'Add context') + '</button></div>';
  if (c.decision) {
    const instructor = courseInstructor(getCourse(c.courseId));
    html += '<div class="decision-box ' + (c.decision === 'Clear flag' ? 'is-cleared' : 'is-followup') + '">' +
      '<p class="label">Review decision</p><p class="mt-1"><strong>' + esc(c.decision) + '</strong></p>' +
      '<p class="small mt-2' + (c.decision === 'Clear flag' ? ' secondary' : '') + '">' + esc(c.note) + '</p>' +
      '<p class="small mt-2' + (c.decision === 'Clear flag' ? ' secondary' : '') + '">Recorded by ' + esc(instructor ? instructor.name : 'your instructor') + '.</p></div>';
  }
  return html;
}
function assignmentReturnPath() {
  return ui.assignmentReturn && ui.assignmentReturn.indexOf('/courses/') === 0 ? ui.assignmentReturn : '/assignments';
}
function assignmentBackHTML() {
  const path = assignmentReturnPath();
  const courseId = path !== '/assignments' ? decodeURIComponent(path.split('/')[2] || '') : '';
  const course = courseId ? getCourse(courseId) : null;
  const label = course ? 'Back to ' + (course.code || 'course') : (path !== '/assignments' ? 'Back to course' : 'Back to My assignments');
  return '<a class="btn btn-secondary" href="#' + esc(path) + '">' + esc(label) + '</a>';
}
function assignmentWorkspaceMissing() {
  return pageHeading('Assignment', 'This assignment is not available for your role or term.', '<a class="btn btn-secondary" href="#/assignments">Back to My assignments</a>', 'assignment-missing-title') +
    '<div class="card system-card">' + icon('alert-circle') + '<h2 class="section-title">Assignment not found</h2><p>The assignment may belong to another term, or it is not part of your courses.</p><a class="btn btn-secondary" href="#/assignments">Go back to My assignments</a></div>';
}
function writingPage(role, opts) {
  const o = opts || {};
  const uid = state.session.userId;
  const isOther = !!o.other;
  let a = null;
  if (o.assignmentId) a = getAssignment(o.assignmentId);
  const writing = o.assignmentId
    ? (isOther ? (a ? [a] : []) : workspaceAssignmentsFor(uid, 'Essay'))
    : writingAssignmentsFor(uid);
  if (o.assignmentId && (!a || !writing.some(x => x.id === a.id))) return assignmentWorkspaceMissing();
  if (!o.assignmentId && !writing.length) {
    return pageHeading('Writing workspace', 'Draft, save, preview and submit your writing.', '', 'writing-page-title') +
      '<div class="card"><div class="empty-state">' + icon('edit') + '<h2 class="card-title">No open writing assignments</h2><p>When an instructor publishes writing work, choose it here to start a draft.</p><a class="btn btn-secondary" href="#/assignments">Open My assignments</a></div></div>';
  }
  if (o.assignmentId) ui.writing.assignmentId = a.id;
  else if (!ui.writing.assignmentId || !writing.some(x => x.id === ui.writing.assignmentId)) ui.writing.assignmentId = writing[0].id;
  if (!a) a = getAssignment(ui.writing.assignmentId);
  const draft = ensureDraft(uid, a.id);
  const words = countWords(draft.text);
  const sig = computeSignal(draft);
  const latest = draft.timeline && draft.timeline.length ? draft.timeline[draft.timeline.length - 1] : null;
  const heading = isOther
    ? pageHeading('Assignment', 'Read the details and submit your work. Your text stays in page memory.', o.assignmentId ? assignmentBackHTML() : '', 'writing-page-title')
    : pageHeading('Writing workspace', 'Draft, save, preview and submit your writing.', o.assignmentId ? assignmentBackHTML() : '', 'writing-page-title');
  const topBanner = '<div class="banner banner-neutral">' + icon('shield') + '<p>Your writing stays in page memory. Typed, pasted and copied text is never written to browser storage. <strong>Save draft</strong> records only a word count and a time.</p></div>';
  const toolbarBtn = (cmd, iconName, label) => '<button type="button" class="icon-btn" data-action="writing-format" data-cmd="' + cmd + '" aria-label="' + label + '">' + icon(iconName, 'icon-sm') + '</button>';
  const main = '<div class="writing-main">' +
    '<section class="card editor-card" aria-label="Draft editor">' +
      '<div class="editor-top">' +
        '<div class="field"><label for="writing-assignment">Assignment' + reqMark(true) + '</label><select class="select" id="writing-assignment" name="writing-assignment">' + writing.map(x => '<option value="' + esc(x.id) + '"' + (x.id === a.id ? ' selected' : '') + '>' + esc(x.title) + ' · ' + esc(getCourse(x.courseId) ? getCourse(x.courseId).code : '') + '</option>').join('') + '</select></div>' +
        '<div class="field"><label for="writing-title" id="writing-title-label">Draft title</label><input class="writing-title-input" id="writing-title" name="writing-title" type="text" placeholder="Untitled draft" value="' + esc(draft.title) + '"></div>' +
      '</div>' +
      '<div class="editor-toolbar" role="toolbar" aria-label="Formatting tools">' +
        toolbarBtn('bold', 'bold', 'Bold selected text') + toolbarBtn('italic', 'italic', 'Italicize selected text') + toolbarBtn('underline', 'underline', 'Underline selected text') +
        toolbarBtn('formatBlock', 'heading', 'Apply heading style') + toolbarBtn('insertUnorderedList', 'list', 'Apply bulleted list') + toolbarBtn('undo', 'undo', 'Undo edit') + toolbarBtn('redo', 'redo', 'Redo edit') +
      '</div>' +
      '<div id="writing-editor" class="writing-area" contenteditable="true" role="textbox" aria-multiline="true" aria-labelledby="writing-title-label" aria-describedby="writing-editor-help" data-placeholder="Start writing here. Your text stays in page memory and is never stored in this browser." spellcheck="true"></div>' +
      '<p class="sr-only" id="writing-editor-help">Use the toolbar or standard keyboard shortcuts to format. Your writing is never stored in this browser.</p>' +
      '<div class="editor-error" id="writing-error-wrap" hidden><p class="field-error" id="writing-error">' + icon('alert-circle', 'icon-sm') + '<span></span></p></div>' +
      '<div class="editor-foot"><div class="editor-foot-meta" id="writing-meta"><span id="writing-count" class="label">' + words + ' ' + plural(words, 'word') + '</span> · <span id="writing-saved" class="small">' + (latest ? 'Last saved draft: ' + latest.words + ' ' + plural(latest.words, 'word') + ' at ' + fmtShort(latest.at) : 'No draft saved yet') + '</span></div>' +
        '<div class="editor-foot-actions"><button type="button" class="btn btn-secondary" data-action="writing-preview">Preview draft</button><button type="button" class="btn btn-secondary" data-action="writing-save">Save draft</button><button type="button" class="btn btn-primary" data-action="writing-submit">Submit writing</button></div>' +
      '</div>' +
    '</section>' +
    '<div id="writing-assignment-details">' + writingDetailsHTML(a) + '</div>' +
  '</div>';
  const side = isOther ? '' : '<aside class="writing-side" aria-label="Advisory signal, draft timeline and explanation">' +
    '<section class="card" aria-labelledby="signal-heading"><div class="card-head"><h2 class="card-title" id="signal-heading">Advisory signal</h2><a class="text-link small" href="#" data-action="open-how-signals">How this works</a></div>' +
      '<div id="signal-body">' + signalBodyHTML(sig) + '</div>' +
      '<p class="small secondary mt-3">Advisory only. This is not a detector and not evidence of misconduct. It never changes your grade, blocks a submission or creates a finding.</p>' +
    '</section>' +
    '<section class="card" aria-labelledby="timeline-heading"><div class="card-head"><h2 class="card-title" id="timeline-heading">Drafting timeline</h2></div><div id="writing-timeline">' + writingTimelineHTML(draft) + '</div></section>' +
    '<section class="card" aria-labelledby="explanation-heading"><div class="card-head"><h2 class="card-title" id="explanation-heading">Student explanation</h2></div><div id="writing-explanation">' + writingExplanationHTML(uid, a.id) + '</div></section>' +
  '</aside>';
  return heading + '<div class="page-stack">' + topBanner + '<div class="writing-layout' + (isOther ? ' is-single' : '') + '">' + main + side + '</div></div>';
}

/* ============================================================
   Integrity review (PG-07)
   ============================================================ */
function integrityPage() {
  const my = casesForCurrentRole();
  const open = my.filter(c => !isFinalState(c.state));
  const heading = pageHeading('Integrity review', 'Read the advisory signal, the drafting events and the student\'s context. A person makes each review decision.', '', 'integrity-title');
  return heading + '<div class="page-stack">' +
    '<div class="kpi-grid">' +
      kpiCard('Cases in view', my.length, 'label', 'Across your role scope', 'flag') +
      kpiCard('Open cases', open.length, 'label', 'Not yet cleared or closed', 'clock') +
      kpiCard('Awaiting review', my.filter(c => c.state === 'Awaiting review').length, 'label', 'Ready for a person', 'eye') +
      kpiCard('Follow-up required', my.filter(c => c.state === 'Follow-up required').length, 'label', 'Decision recorded', 'alert-circle') +
    '</div>' +
    '<div class="card">' +
      '<div class="toolbar" role="search" aria-label="Filter integrity cases">' +
        '<div class="field"><label for="integrity-search">Search cases</label><input class="input" id="integrity-search" type="search" placeholder="Search by student, case or assignment" value="' + esc(ui.integrity.q) + '"></div>' +
        '<div class="field field-select"><label for="integrity-band">Signal band</label><select class="select" id="integrity-band"><option value="all">All signals</option><option value="low"' + (ui.integrity.band === 'low' ? ' selected' : '') + '>Low signal</option><option value="review"' + (ui.integrity.band === 'review' ? ' selected' : '') + '>Review suggested</option><option value="elevated"' + (ui.integrity.band === 'elevated' ? ' selected' : '') + '>Elevated signal</option></select></div>' +
        '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="integrity-clear"' + (ui.integrity.q || ui.integrity.band !== 'all' ? '' : ' hidden') + '>Clear filters</button></div>' +
      '</div>' +
      '<p class="small toolbar-meta" id="integrity-count"></p>' +
      '<div id="integrity-list" class="mt-3">' + integrityTableHTML() + '</div>' +
    '</div>' +
  '</div>';
}
function filteredCases() {
  const q = ui.integrity.q.trim().toLowerCase();
  return casesForCurrentRole().filter(c => {
    const st = caseStudent(c); const a = caseAssignment(c);
    const hay = (c.id + ' ' + (st ? st.name : '') + ' ' + (a ? a.title : '')).toLowerCase();
    return (!q || hay.includes(q)) && (ui.integrity.band === 'all' || bandFor(c.score).key === ui.integrity.band);
  });
}
function integrityTableHTML() {
  const list = filteredCases().slice().sort((a, b) => b.score - a.score);
  if (!list.length) {
    return '<div class="empty-state">' + icon('flag') + '<h2 class="card-title">No cases match these filters.</h2><p>Clear the search or choose another signal band to see more cases.</p><button type="button" class="btn btn-secondary" data-action="integrity-clear-filters">Clear filters</button></div>';
  }
  return '<div class="table-wrap" tabindex="0" role="region" aria-label="Integrity cases table"><table class="data-table"><thead><tr><th scope="col">Case</th><th scope="col">Student</th><th scope="col">Assignment</th><th scope="col">Advisory signal</th><th scope="col">Review state</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
    list.map(c => {
      const st = caseStudent(c); const a = caseAssignment(c); const course = getCourse(c.courseId);
      return '<tr><td class="mono cell-nowrap">' + esc(c.id) + '</td>' +
        '<td><p class="cell-main">' + esc(st ? st.name : 'Student') + '</p></td>' +
        '<td><p class="cell-main">' + esc(a ? a.title : 'Assignment') + '</p><p class="small cell-sub">' + esc(course ? course.code + ' · ' + course.title : '') + '</p></td>' +
        '<td><div class="subheading">' + bandChip(c.score) + '<span class="small secondary">' + c.score + ' / 100</span></div></td>' +
        '<td>' + reviewChip(c.state) + '</td>' +
        '<td><div class="cell-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-case" data-id="' + esc(c.id) + '">Open case</button></div></td></tr>';
    }).join('') + '</tbody></table></div>' +
    '<p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>';
}

/* ============================================================
   Users and roles (PG-12)
   ============================================================ */
function usersPage() {
  const heading = pageHeading('Users and roles', 'Manage accounts: add a user, edit an account, deactivate or reactivate access.', '<button type="button" class="btn btn-primary" data-action="user-add">' + icon('plus', 'icon-sm') + 'Add user</button>', 'users-title');
  return heading + '<div class="page-stack"><div class="card">' +
    '<div class="toolbar" role="search" aria-label="Filter users">' +
      '<div class="field"><label for="users-search">Search users</label><input class="input" id="users-search" type="search" placeholder="Search by name, email or unit" value="' + esc(ui.users.q) + '"></div>' +
      '<div class="field field-select"><label for="users-role">Role</label><select class="select" id="users-role"><option value="all">All roles</option>' + ['Administrator', 'Instructor', 'Student'].map(r => '<option value="' + r + '"' + (ui.users.role === r ? ' selected' : '') + '>' + r + '</option>').join('') + '</select></div>' +
      '<div class="field field-select"><label for="users-status">Status</label><select class="select" id="users-status"><option value="all">All statuses</option><option value="active"' + (ui.users.status === 'active' ? ' selected' : '') + '>Active</option><option value="inactive"' + (ui.users.status === 'inactive' ? ' selected' : '') + '>Inactive</option></select></div>' +
      '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="users-clear"' + (ui.users.q || ui.users.role !== 'all' || ui.users.status !== 'all' ? '' : ' hidden') + '>Clear filters</button></div>' +
    '</div>' +
    '<p class="small toolbar-meta" id="users-count"></p>' +
    '<div id="users-list" class="mt-3">' + usersTableHTML() + '</div>' +
  '</div></div>';
}
function filteredUsers() {
  const q = ui.users.q.trim().toLowerCase();
  return state.users.filter(u => {
    const hay = (u.name + ' ' + u.email + ' ' + (u.unit || '') + ' ' + u.role).toLowerCase();
    return (!q || hay.includes(q)) &&
      (ui.users.role === 'all' || u.role === ui.users.role) &&
      (ui.users.status === 'all' || (ui.users.status === 'active' ? u.active : !u.active));
  });
}
function statusAccountChip(active) { return active ? chip('Active', 'chip-ink', 'check') : chip('Inactive', 'chip-neutral'); }
function usersTableHTML() {
  const list = filteredUsers();
  if (!list.length) {
    return '<div class="empty-state">' + icon('users') + '<h2 class="card-title">No users match these filters.</h2><p>Clear the search or choose another role or status to see more accounts.</p><button type="button" class="btn btn-secondary" data-action="users-clear-filters">Clear filters</button></div>';
  }
  return '<div class="table-wrap" tabindex="0" role="region" aria-label="Users table"><table class="data-table"><thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col">Unit or programme</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
    list.map(u => '<tr><td><div class="avatar-name"><span class="avatar" aria-hidden="true">' + esc(initials(u.name)) + '</span><span class="name-stack"><span class="cell-main">' + esc(u.name) + '</span><span class="small secondary cell-sub">' + esc(u.email) + '</span></span></div></td>' +
      '<td>' + roleChip(u.role) + '</td><td>' + statusAccountChip(u.active) + '</td><td>' + esc(u.unit || '—') + '</td>' +
      '<td><div class="cell-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-user" data-id="' + esc(u.id) + '">View user</button></div></td></tr>').join('') +
    '</tbody></table></div><p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>';
}

/* ============================================================
   Audit log (PG-13)
   ============================================================ */
function auditPage() {
  const action = '<button type="button" class="btn btn-primary" id="audit-export" data-action="export-audit">' + icon('download', 'icon-sm') + 'Export audit CSV</button>';
  const heading = pageHeading('Audit log', 'Search the activity history and export the events that match your filters. All times show Asia/Manila.', action, 'audit-title');
  const roles = ['Administrator', 'Instructor', 'Student', 'System'];
  const cats = ['Account', 'Review', 'Privacy', 'Submission', 'Course', 'Recording', 'Assignment'];
  return heading + '<div class="page-stack"><div class="card">' +
    '<div class="toolbar" role="search" aria-label="Filter audit events">' +
      '<div class="field"><label for="audit-search">Search audit events</label><input class="input" id="audit-search" type="search" placeholder="Search by actor, action, target or ID" value="' + esc(ui.audit.q) + '"></div>' +
      '<div class="field field-select"><label for="audit-role">Role</label><select class="select" id="audit-role"><option value="all">All roles</option>' + roles.map(r => '<option value="' + r + '"' + (ui.audit.role === r ? ' selected' : '') + '>' + r + '</option>').join('') + '</select></div>' +
      '<div class="field field-select"><label for="audit-category">Action area</label><select class="select" id="audit-category"><option value="all">All action areas</option>' + cats.map(c => '<option value="' + c + '"' + (ui.audit.category === c ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></div>' +
      '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="audit-clear"' + (ui.audit.q || ui.audit.role !== 'all' || ui.audit.category !== 'all' ? '' : ' hidden') + '>Clear filters</button></div>' +
    '</div>' +
    '<div class="subheading"><p class="small toolbar-meta" id="audit-count"></p><span class="small secondary" id="audit-export-note" hidden>No events match these filters, so there is nothing to export.</span></div>' +
    '<div id="audit-list" class="mt-3">' + auditTableHTML() + '</div>' +
  '</div></div>';
}
function filteredAudit() {
  const q = ui.audit.q.trim().toLowerCase();
  return termAudit().filter(e => {
    const hay = (e.id + ' ' + e.actor + ' ' + e.action + ' ' + e.target + ' ' + e.detail + ' ' + e.category + ' ' + e.role).toLowerCase();
    return (!q || hay.includes(q)) && (ui.audit.role === 'all' || e.role === ui.audit.role) && (ui.audit.category === 'all' || e.category === ui.audit.category);
  });
}
function auditTableHTML() {
  const list = filteredAudit();
  if (!list.length) {
    return '<div class="empty-state">' + icon('list') + '<h2 class="card-title">No audit events match these filters.</h2><p>Clear the search or choose another role or action area to see more events.</p><button type="button" class="btn btn-secondary" data-action="audit-clear-filters">Clear filters</button></div>';
  }
  return '<div class="table-wrap" tabindex="0" role="region" aria-label="Audit events table"><table class="data-table"><thead><tr><th scope="col">Time (Asia/Manila)</th><th scope="col">Event ID</th><th scope="col">Term</th><th scope="col">Actor</th><th scope="col">Action</th><th scope="col">Target</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
    list.map(e => '<tr><td class="cell-nowrap"><span class="cell-main">' + esc(fmtDateTime(e.at)) + '</span><br><span class="small secondary">Asia/Manila</span></td>' +
      '<td class="mono cell-nowrap">' + esc(e.id) + '</td>' +
      '<td>' + esc(termLabel(termById(e.termId))) + '</td>' +
      '<td><p class="cell-main">' + esc(e.actor) + '</p><p class="small cell-sub">' + esc(e.role) + '</p></td>' +
      '<td>' + esc(e.action) + '</td><td>' + esc(e.target) + '</td>' +
      '<td><div class="cell-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-audit-event" data-id="' + esc(e.id) + '">View event</button></div></td></tr>').join('') +
    '</tbody></table></div><p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>';
}
