/* ============================================================
   Dialog builders and handlers (all use openDialog / openConfirm)
   ============================================================ */
function formFooter(formId, primaryLabel, cancelLabel, extraLeft) {
  return (extraLeft ? '<div class="footer-left">' + extraLeft + '</div>' : '') +
    '<button type="button" class="btn btn-secondary" data-dialog-close>' + esc(cancelLabel || 'Cancel editing') + '</button>' +
    '<button type="submit" form="' + esc(formId) + '" class="btn btn-primary">' + esc(primaryLabel) + '</button>';
}
function closeFooter(label) {
  return '<button type="button" class="btn btn-secondary" data-dialog-close>' + esc(label || 'Close dialog') + '</button>';
}
function trackDirty(api, form) {
  let dirty = false;
  form.addEventListener('input', () => { dirty = true; });
  form.addEventListener('change', () => { dirty = true; });
  api.layer._cfg.isDirty = () => dirty;
  return { mark: () => { dirty = true; } };
}

/* ============================================================
   Sign in
   ============================================================ */
function showSignInError(message) {
  const alert = $('#signin-alert'), text = $('#signin-alert-text');
  if (!alert || !text) return;
  text.textContent = message;
  alert.hidden = false;
}
function signInAs(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const pass = String(password || '');
  if (!cleanEmail || !pass) { showSignInError('Enter your email address and password to sign in.'); return; }
  const u = state.users.find(x => x.email.toLowerCase() === cleanEmail);
  if (!u || u.password !== pass) { showSignInError('Email and password do not match an account. Check both fields and try again.'); return; }
  if (!u.active) { showSignInError('This account is inactive. Contact an administrator to reactivate it.'); return; }
  const alert = $('#signin-alert'); if (alert) alert.hidden = true;
  state.session = { userId: u.id, role: u.role };
  persistState();
  closeSearch({ clear: true });
  closePopover({ restoreFocus: false });
  if (location.hash === '#/overview') renderRoute({ focusMain: true });
  else location.hash = '#/overview';
  showToast('Signed in as ' + u.role + '.');
}
function setupSignIn() {
  const form = $('#signin-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    signInAs(form.elements.email.value, form.elements.password.value);
  });
}

/* ============================================================
   Reference dialogs: role settings, about, how signals work, monitor details
   ============================================================ */
function openRoleSettingsDialog() {
  const me = currentRole();
  const rows = [
    { role: 'Administrator', pages: 'Overview, Courses, Students and instructors, Users and roles, Integrity review, Institution activity, Audit log, Privacy and settings', actions: 'Add and edit users, deactivate or reactivate accounts, read the audit log, save privacy settings, review integrity cases.' },
    { role: 'Instructor', pages: 'Overview, My courses, My students, Assignments, Integrity review, Coding sessions, Reports', actions: 'Create courses and assignments, record sessions, review cases and save a decision, export report CSV.' },
    { role: 'Student', pages: 'Overview, My courses, My assignments, Replay library, My activity. Each assignment opens its workspace by type: Essay opens writing, Coding opens the coding lab, Other shows details and submission.', actions: 'Write and submit, save drafts, add context to a review, practise code, replay sessions and copy the instructor\'s code to your own editor.' }
  ];
  openDialog({
    id: 'role-permissions', size: 'wide', title: 'Role settings', subtitle: 'What each role can open and do. ' + (me ? 'Your current role: ' + me + '.' : ''),
    body: '<p class="secondary measure">Access is checked in the interface.</p>' +
      '<div class="table-wrap mt-3" tabindex="0" role="region" aria-label="Role permissions table"><table class="data-table role-perm-table"><thead><tr><th scope="col">Role</th><th scope="col">Pages and areas</th><th scope="col">Main actions</th></tr></thead><tbody>' +
      rows.map(r => '<tr' + (r.role === me ? ' class="role-highlight"' : '') + '><td>' + roleChip(r.role) + (r.role === me ? '<p class="small secondary mt-1">Your current role</p>' : '') + '</td><td>' + esc(r.pages) + '</td><td>' + esc(r.actions) + '</td></tr>').join('') +
      '</tbody></table></div><p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>',
    footer: closeFooter()
  });
}
function openAboutDemoDialog() {
  openDialog({
    id: 'about', size: 'default', title: 'About Provenance', subtitle: 'Learning and academic-integrity workspace',
    body: '<p class="measure">Provenance is a learning and academic-integrity workspace for higher education.</p>' +
      '<hr class="divider-line"><ul class="list-plain">' +
      '<li>' + icon('activity', 'icon-sm') + '<span><strong>Signals are advisory.</strong> The writing signal is not a detector, is not evidence of misconduct, and never changes a grade, blocks a submission or creates a finding.</span></li>' +
      '<li>' + icon('lock', 'icon-sm') + '<span><strong>Storage is limited.</strong> Only the signed-in role, settings and the edited user list use local storage. Writing text, explanations and replay progress stay in page memory.</span></li>' +
      '<li>' + icon('eye', 'icon-sm') + '<span><strong>Role scope.</strong> Access is checked in the interface.</span></li>' +
      '</ul>',
    footer: closeFooter()
  });
}
function openHowSignalsDialog() {
  openDialog({
    id: 'how-signals', size: 'default', title: 'How signals work', subtitle: 'Advisory, and always reviewed by a person',
    body: '<div class="banner banner-info">' + icon('info') + '<p><strong>Advisory only.</strong> This is not a detector and not evidence of misconduct. The signal never changes a grade, blocks a submission or creates a finding.</p></div>' +
      '<h3 class="card-title mt-4">Score bands</h3><div class="list-rows mt-2">' +
      '<div class="list-row"><div class="row-main">' + bandChip(0) + '</div><div class="row-side small secondary">0 to 29 of 100</div></div>' +
      '<div class="list-row"><div class="row-main">' + bandChip(30) + '</div><div class="row-side small secondary">30 to 59 of 100</div></div>' +
      '<div class="list-row"><div class="row-main">' + bandChip(60) + '</div><div class="row-side small secondary">60 to 100 of 100</div></div>' +
      '</div>' +
      '<h3 class="card-title mt-4">What it counts</h3><ul class="list-plain mt-2">' +
      '<li>' + icon('check', 'icon-sm') + '<span>Word count, pasted words, copy events, active typing time and deletions.</span></li>' +
      '<li>' + icon('check', 'icon-sm') + '<span>Pasted share can add up to 45 points. Reaching 40 words in under 25 seconds can add up to 25. Copied text can add up to 20.</span></li>' +
      '<li>' + icon('check', 'icon-sm') + '<span>The total is capped at 100 and shown with plain-language reasons.</span></li>' +
      '</ul>' +
      '<h3 class="card-title mt-4">What it never reads or stores</h3><ul class="list-plain mt-2">' +
      '<li>' + icon('lock', 'icon-sm') + '<span>It does not judge the quality, authorship or meaning of the writing. It does not store typed, pasted or copied text in browser storage.</span></li>' +
      '<li>' + icon('check', 'icon-sm') + '<span>A person reads the context before any decision. The student can add an explanation, and it stays on the record.</span></li>' +
      '</ul>',
    footer: closeFooter()
  });
}
function openMonitorDetailsDialog(assignmentId) {
  const a = getAssignment(assignmentId);
  if (!a) return;
  const c = getCourse(a.courseId);
  openDialog({
    id: 'monitor-details', size: 'default', title: 'Monitor details', subtitle: (c ? c.code + ' · ' : '') + a.title,
    body: '<div class="subheading">' + monitorChip(!!a.monitor) + flowStatusChip(assignmentStaffStatus(a)) + '</div>' +
      '<p class="secondary mt-3">' + (a.monitor ? 'Advisory monitoring is on for this assignment. The writing workspace calculates an advisory signal from counts and timing only.' : 'Advisory monitoring is off for this assignment. The workspace still counts words, but no advisory signal is calculated.') + '</p>' +
      '<hr class="divider-line"><div class="grid-2">' +
      '<div><h3 class="card-title">What is recorded</h3><ul class="list-plain mt-2"><li>' + icon('check', 'icon-sm') + '<span>Word count when a draft is saved.</span></li><li>' + icon('check', 'icon-sm') + '<span>Time of the save, shown in Asia/Manila.</span></li><li>' + icon('check', 'icon-sm') + '<span>Counts of pasted words, copy events, deletions and active typing time.</span></li></ul></div>' +
      '<div><h3 class="card-title">What is not recorded</h3><ul class="list-plain mt-2"><li>' + icon('lock', 'icon-sm') + '<span>Typed, pasted or copied text in browser storage.</span></li><li>' + icon('lock', 'icon-sm') + '<span>Keystrokes, cursor movement or time spent away from the page.</span></li><li>' + icon('lock', 'icon-sm') + '<span>Grades. The signal never changes a grade.</span></li></ul></div></div>' +
      '<div class="banner banner-neutral mt-4">' + icon('info') + '<p>The signal is advisory. It is not a detector and not evidence of misconduct. A person reviews it, and the student can respond.</p></div>',
    footer: closeFooter()
  });
}

/* ============================================================
   Course detail and course form (PG-03)
   ============================================================ */
function openCourseDialog(courseId) {
  const c = getCourse(courseId);
  if (!c) return;
  const role = currentRole();
  const inst = courseInstructor(c);
  const assignments = assignmentsForCourse(c.id);
  const sessions = state.sessions.filter(s => s.courseId === c.id);
  const rosterStudents = (c.roster || []).map(getUser).filter(Boolean);
  const sec = courseSection(c);
  const roleCanOpenAssignments = role !== 'Administrator';
  const showEmail = role !== 'Student';
  const rosterHTML = rosterStudents.length
    ? '<div class="table-wrap mt-2" tabindex="0" role="region" aria-label="Students in ' + esc(c.code + ' ' + sec) + '"><table class="data-table"><thead><tr><th scope="col">Student</th>' + (showEmail ? '<th scope="col">Email</th>' : '') + '<th scope="col">Programme or year</th></tr></thead><tbody>' +
      rosterStudents.map(st => '<tr><td><div class="avatar-name"><span class="avatar" aria-hidden="true">' + esc(initials(st.name)) + '</span><span class="name-stack"><span class="cell-main">' + esc(st.name) + '</span>' + (st.active ? '' : '<span class="small secondary cell-sub">Inactive account</span>') + '</span></div></td>' + (showEmail ? '<td>' + esc(st.email) + '</td>' : '') + '<td>' + esc(st.unit || '—') + '</td></tr>').join('') +
      '</tbody></table></div>'
    : '<p class="secondary mt-2">No students are enrolled in this section yet.</p>';
  const body =
    '<p class="secondary measure">' + esc(c.description) + '</p>' +
    '<div class="course-context-line mt-3">' + chip(c.code, 'chip-outline') + chip(sec, 'chip-outline') + chip(c.term, 'chip-neutral') + '</div>' +
    '<div class="detail-list mt-4">' +
      '<div><dt>Subject</dt><dd>' + esc(courseSubject(c)) + '</dd></div>' +
      '<div><dt>Section</dt><dd>' + esc(sec) + '</dd></div>' +
      '<div><dt>Instructor</dt><dd>' + esc(inst ? inst.name + (inst.active ? '' : ' (inactive)') : 'Unassigned') + '</dd></div>' +
      '<div><dt>Students</dt><dd>' + esc((c.roster || []).length + ' ' + plural((c.roster || []).length, 'student') + ' enrolled') + '</dd></div>' +
    '</div>' +
    '<h3 class="card-title mt-4">Students in this section</h3>' + rosterHTML +
    '<h3 class="card-title mt-4">Assignments</h3>' +
    (assignments.length ? '<div class="list-rows mt-2">' + assignments.map(a => {
      const st = role === 'Student' ? assignmentStatusFor(a, state.session.userId) : assignmentStaffStatus(a);
      return '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(a.title) + '</p><p class="small secondary">Due ' + esc(fmtDue(a.dueAt)) + ' · ' + monitorChip(!!a.monitor) + '</p></div><div class="row-side">' + flowStatusChip(st) + (roleCanOpenAssignments ? '<button type="button" class="btn btn-secondary btn-sm" data-action="open-assignment" data-id="' + esc(a.id) + '">View assignment</button>' : '') + '</div></div>';
    }).join('') + '</div>' : '<p class="secondary mt-2">No assignments yet.</p>') +
    '<h3 class="card-title mt-4">Sessions</h3>' +
    (sessions.length ? '<div class="list-rows mt-2">' + sessions.map(s => '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(s.title) + '</p><p class="small secondary">' + s.steps.length + ' ' + plural(s.steps.length, 'step') + ' · ' + esc(s.duration) + ' · Recorded ' + esc(fmtDate(s.recordedAt)) + '</p></div><div class="row-side">' + (role === 'Student' ? '<button type="button" class="btn btn-secondary btn-sm" data-action="open-replay" data-id="' + esc(s.id) + '">Open replay</button>' : (role === 'Instructor' ? '<button type="button" class="btn btn-secondary btn-sm" data-action="open-checkpoints" data-id="' + esc(s.id) + '">View checkpoints</button>' : '')) + '</div></div>').join('') + '</div>' : '<p class="secondary mt-2">No recorded sessions yet.</p>') +
    '<h3 class="card-title mt-4">Announcements</h3>' +
    ((c.announcements || []).length ? '<ul class="list-plain mt-2">' + c.announcements.slice().sort((a, b) => new Date(b.at) - new Date(a.at)).map(a => '<li>' + icon('message', 'icon-sm') + '<span><span>' + esc(a.text) + '</span><br><span class="small secondary">' + esc(fmtShort(a.at)) + ' · Asia/Manila</span></span></li>').join('') + '</ul>' : '<p class="secondary mt-2">No announcements yet.</p>');
  let footer;
  if (role === 'Administrator' || role === 'Instructor') {
    footer = closeFooter() + '<button type="button" class="btn btn-primary" data-action="course-edit" data-id="' + esc(c.id) + '">Edit course</button>';
  } else if (sessions.length) {
    footer = closeFooter() + '<button type="button" class="btn btn-primary" data-action="course-replay" data-id="' + esc(c.id) + '">Open Replay Library</button>';
  } else footer = closeFooter();
  openDialog({ id: 'course-detail', size: 'wide', title: c.code + ' · ' + c.title, subtitle: c.term, body: body, footer: footer });
}
function openCourseForm(courseId) {
  const role = currentRole();
  if (role !== 'Administrator' && role !== 'Instructor') return;
  const editing = !!courseId;
  const course = editing ? getCourse(courseId) : null;
  if (editing && !course) return;
  if (editing && !canManageCourse(course)) return;
  const instructors = state.users.filter(u => u.role === 'Instructor');
  const instructorValue = editing ? course.instructorId : currentUser().id;
  const instructorField = role === 'Administrator'
    ? selectField({ name: 'instructorId', label: 'Instructor', required: true, value: instructorValue, options: instructors.map(u => ({ value: u.id, label: u.name + (u.active ? '' : ' (inactive)') })) })
    : '<p class="small secondary">Course owner: ' + esc(currentUser().name) + '</p>';
  const formId = 'course-form';
  const formTermId = editing ? course.termId : selectedTermId();
  const formTerm = termById(formTermId);
  const body = '<form id="' + formId + '" novalidate>' + errorSummaryHTML() +
    '<div class="form-grid">' +
      '<div class="form-row">' +
        inputField({ name: 'code', label: 'Course code', required: true, value: editing ? course.code : '', placeholder: 'For example LIT 210', attrs: ' autocomplete="off"' }) +
        inputField({ name: 'section', label: 'Section', required: true, value: editing ? courseSection(course) : 'Section A', placeholder: 'For example Section A' }) +
      '</div>' +
      inputField({ name: 'title', label: 'Course title', required: true, value: editing ? course.title : '', placeholder: 'For example Writing the short essay' }) +
      '<div><p class="label">Term</p><p class="small secondary mt-1">' + esc(formTerm ? termLabel(formTerm) : 'Selected term') + '</p><p class="small secondary">' + (editing ? 'This course keeps its term. Change the term bar to view another term.' : 'New courses use the term selected in the term bar at the top.') + '</p></div>' +
      instructorField +
      inputField({ name: 'description', label: 'Description', type: 'textarea', value: editing ? course.description : '', rows: 3, placeholder: 'A short sentence about what the course covers.' }) +
    '</div></form>';
  openDialog({
    id: 'course-form', size: 'default', title: editing ? 'Edit course' : 'Create course',
    subtitle: editing ? course.code + ' · ' + course.title : 'Add a course to the catalogue. Course code, section and title are required.',
    body: body, footer: formFooter(formId, editing ? 'Save course' : 'Create course', 'Cancel editing'),
    initialFocus: '#' + formId + ' input[name="code"]',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      wireValidatedForm(form, () => {
        const errors = {};
        const code = form.elements.code.value.trim();
        const section = form.elements.section.value.trim();
        const title = form.elements.title.value.trim();
        const termId = editing ? course.termId : selectedTermId();
        if (!code) errors.code = 'Add a course code, for example LIT 210.';
        else if (state.courses.some(c => c.id !== (editing ? course.id : '') && c.code.toLowerCase() === code.toLowerCase() && courseSection(c).toLowerCase() === (section || 'Section A').toLowerCase() && c.termId === termId)) errors.code = 'This subject and section already exist in this term. Use a different course code or section.';
        if (!section) errors.section = 'Add a section, for example Section A.';
        if (!title) errors.title = 'Add a course title, for example Reading and writing the essay.';
        if (role === 'Administrator' && !form.elements.instructorId.value) errors.instructorId = 'Choose an instructor for this course.';
        return errors;
      }, () => {
        const code = form.elements.code.value.trim().toUpperCase();
        const section = form.elements.section.value.trim();
        const title = form.elements.title.value.trim();
        const termId = editing ? course.termId : selectedTermId();
        const termObj = termById(termId);
        const term = termObj ? termObj.semester + ', AY ' + termObj.academicYear : '';
        const description = form.elements.description.value.trim() || 'No description added yet.';
        const instructorId = role === 'Administrator' ? form.elements.instructorId.value : (editing ? course.instructorId : currentUser().id);
        if (editing) {
          Object.assign(course, { code: code, section: section, title: title, termId: termId, term: term, description: description, instructorId: instructorId });
          addAudit('Course', 'Course saved', code + ' · ' + section + ' · ' + title, 'Course details updated.');
        } else {
          state.courses.push({ id: 'c' + (state.nextCourseId++), code: code, section: section, title: title, termId: termId, term: term, description: description, instructorId: instructorId, roster: [], announcements: [] });
          addAudit('Course', 'Course created', code + ' · ' + section + ' · ' + title, 'A new course was created.');
        }
        const msg = editing ? 'Course saved.' : 'Course created.';
        api.close(true);
        refreshAfter(msg);
      });
    }
  });
}

/* ============================================================
   Assignment detail and form (PG-04)
   ============================================================ */
function openAssignmentDialog(id) {
  const u = currentUser();
  if (!u || u.role === 'Administrator') return;
  const a = getAssignment(id);
  if (!a) return;
  if (!assignmentsForCurrentUser().some(x => x.id === a.id)) return;
  const c = getCourse(a.courseId);
  const isStudent = u.role === 'Student';
  const status = isStudent ? assignmentStatusFor(a, u.id) : assignmentStaffStatus(a);
  const ownSub = isStudent ? (a.submissions || []).find(s => s.studentId === u.id) : null;
  let submissionsHTML = '';
  if (isStudent) {
    if (ownSub) {
      submissionsHTML = '<div class="notice-card mt-3"><h3 class="card-title">Your submission</h3><p>Submitted ' + esc(fmtDue(ownSub.submittedAt)) + ' · ' + ownSub.words + ' ' + plural(ownSub.words, 'word') + '.</p></div>';
    } else {
      submissionsHTML = '<p class="secondary mt-2">You have not submitted this assignment yet.</p>';
    }
  } else {
    const subs = a.submissions || [];
    submissionsHTML = subs.length ? '<div class="table-wrap mt-2" tabindex="0" role="region" aria-label="Submissions for this assignment"><table class="data-table"><thead><tr><th scope="col">Student</th><th scope="col">Submitted (Asia/Manila)</th><th scope="col">Words</th><th scope="col">Review</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
      subs.map(s => {
        const st = getUser(s.studentId); const sc = s.caseId ? getCase(s.caseId) : null;
        return '<tr><td class="cell-main">' + esc(st ? st.name : 'Student') + '</td><td class="cell-nowrap">' + esc(fmtDateTime(s.submittedAt)) + '</td><td>' + s.words + '</td><td>' + (sc ? reviewChip(sc.state) : chip('No review yet', 'chip-neutral')) + '</td><td><div class="cell-actions">' + (sc && casesForCurrentRole().some(x => x.id === sc.id) ? '<button type="button" class="btn btn-secondary btn-sm" data-action="assignment-case" data-case="' + esc(sc.id) + '">Open case</button>' : '') + '</div></td></tr>';
      }).join('') + '</tbody></table></div><p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>'
      : '<p class="secondary mt-2">No submissions yet. A submitted file is not stored; counts and times are shown here.</p>';
  }
  const body = '<div class="subheading">' + assignmentTypeChip(a.type) + flowStatusChip(status) + monitorChip(!!a.monitor) + chip(c ? c.code : '', 'chip-outline') + '</div>' +
    '<p class="secondary mt-2">Due ' + esc(fmtDue(a.dueAt)) + '</p>' +
    '<h3 class="card-title mt-4">Instructions</h3><p class="mt-2 measure">' + esc(a.instructions) + '</p>' +
    '<div class="banner ' + (a.monitor ? 'banner-neutral' : 'banner-warning') + ' mt-4">' + icon(a.monitor ? 'eye' : 'eye-off') + '<div><p class="banner-title">' + (a.monitor ? 'Advisory monitoring is on.' : 'Advisory monitoring is off.') + '</p><p>' + (a.monitor ? 'The writing workspace counts words, pastes, copies and timing. It never stores typed, pasted or copied text. The signal is advisory.' : 'The writing workspace still counts words, but no advisory signal is calculated for this assignment.') + '</p><div class="banner-action"><button type="button" class="btn btn-secondary btn-sm" data-action="open-monitor-details" data-id="' + esc(a.id) + '">View monitor details</button></div></div></div>' +
    '<h3 class="card-title mt-4">Submissions</h3>' + submissionsHTML;
  let footer;
  if (isStudent) {
    const canWrite = assignmentsForCurrentUser().some(x => x.id === a.id);
    const type = a.type || 'Essay';
    const openLabel = type === 'Coding' ? 'Open coding lab' : (type === 'Other' ? 'Open assignment' : 'Open writing workspace');
    footer = closeFooter() + (canWrite ? '<button type="button" class="btn btn-primary" data-action="assignment-write" data-id="' + esc(a.id) + '">' + openLabel + '</button>' : '');
  } else {
    footer = closeFooter() + '<button type="button" class="btn btn-primary" data-action="assignment-edit" data-id="' + esc(a.id) + '">Edit assignment</button>';
  }
  openDialog({ id: 'assignment-detail', size: 'wide', title: a.title, subtitle: (c ? c.code + ' · ' + c.title : ''), body: body, footer: footer });
}
function openAssignmentForm(id) {
  const u = currentUser();
  if (!u || u.role !== 'Instructor') return;
  const editing = !!id;
  const a = editing ? getAssignment(id) : null;
  if (editing && !a) return;
  const myCourses = coursesForCurrentUser();
  if (editing && a && !myCourses.some(c => c.id === a.courseId)) return;
  if (!myCourses.length) { showToast('Create a course before you create an assignment.', { tone: 'info' }); return; }
  const formId = 'assignment-form';
  const defaultDue = toManilaInput(editing && a ? a.dueAt : manilaOffsetIso(7, 17, 0));
  const selectedCourse = editing && a ? a.courseId : myCourses[0].id;
  const monitorOn = editing && a ? !!a.monitor : true;
  const typeValue = editing && a ? (a.type || 'Essay') : 'Essay';
  const body = '<form id="' + formId + '" novalidate>' + errorSummaryHTML() +
    '<div class="form-grid">' +
      inputField({ name: 'title', label: 'Title', required: true, value: editing ? a.title : '', placeholder: 'For example Critical reading essay' }) +
      '<div class="form-row">' +
        selectField({ name: 'courseId', label: 'Course', required: true, value: selectedCourse, options: myCourses.map(c => ({ value: c.id, label: c.code + ' · ' + c.title + ' · ' + courseSection(c) })) }) +
        selectField({ name: 'type', label: 'Assignment type', required: true, value: typeValue, options: [{ value: 'Essay', label: 'Essay' }, { value: 'Coding', label: 'Coding' }, { value: 'Other', label: 'Other' }], help: 'Students open the matching workspace from My assignments.' }) +
      '</div>' +
      inputField({ name: 'dueAt', label: 'Due date and time (Asia/Manila)', type: 'datetime-local', required: true, value: defaultDue, help: 'Deadlines show Asia/Manila. Required.' }) +
      inputField({ name: 'instructions', label: 'Instructions', type: 'textarea', required: true, value: editing ? a.instructions : '', rows: 4, placeholder: 'Tell students what to do and what to bring.' }) +
      '<div class="field"><label class="switch"><input type="checkbox" role="switch" name="monitor" id="f-monitor"' + (monitorOn ? ' checked' : '') + '><span class="switch-track" aria-hidden="true"></span><span class="switch-text"><span class="label">Advisory monitoring on</span><span class="small secondary">On by default for new assignments. The signal is advisory.</span></span></label></div>' +
    '</div></form>';
  openDialog({
    id: 'assignment-form', size: 'default', title: editing ? 'Edit assignment' : 'Create assignment',
    subtitle: editing ? 'Update the details. The due date is required.' : 'Set the work. Title, instructions and due date are required.',
    body: body, footer: formFooter(formId, editing ? 'Save assignment' : 'Create assignment', 'Cancel editing'),
    initialFocus: '#' + formId + ' input[name="title"]',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      wireValidatedForm(form, () => {
        const errors = {};
        if (!form.elements.title.value.trim()) errors.title = 'Add an assignment title so students know what the work is.';
        if (!form.elements.instructions.value.trim()) errors.instructions = 'Add instructions so students know what to do.';
        if (!form.elements.dueAt.value) errors.dueAt = 'Choose a due date and time in Asia/Manila.';
        if (!form.elements.courseId.value) errors.courseId = 'Choose a course for this assignment.';
        return errors;
      }, () => {
        const title = form.elements.title.value.trim();
        const instructions = form.elements.instructions.value.trim();
        const courseId = form.elements.courseId.value;
        const dueAt = fromManilaInput(form.elements.dueAt.value);
        if (!dueAt) return;
        const monitor = !!form.elements.monitor.checked;
        const type = form.elements.type ? form.elements.type.value : 'Essay';
        const c = getCourse(courseId);
        if (editing) {
          Object.assign(a, { title: title, instructions: instructions, courseId: courseId, type: type, dueAt: dueAt, monitor: monitor });
          addAudit('Assignment', 'Assignment saved', (c ? c.code + ' · ' : '') + title, 'Type: ' + type + '. Due date: ' + fmtDue(dueAt) + '. Advisory monitoring ' + (monitor ? 'on' : 'off') + '.');
        } else {
          state.assignments.push({ id: 'a' + (state.nextAssignmentId++), courseId: courseId, termId: c ? c.termId : selectedTermId(), type: type, title: title, dueAt: dueAt, monitor: monitor, instructions: instructions, submissions: [] });
          addAudit('Assignment', 'Assignment created', (c ? c.code + ' · ' : '') + title, 'Type: ' + type + '. Advisory monitoring ' + (monitor ? 'switched on' : 'switched off') + ' for the new assignment.');
        }
        const msg = editing ? 'Assignment saved.' : 'Assignment created.';
        api.close(true);
        refreshAfter(msg);
      });
    }
  });
}

/* ============================================================
   Integrity review, case review, explanation (PG-05, PG-07)
   ============================================================ */
function openCaseDialog(caseId) {
  const u = currentUser();
  if (!u || (u.role !== 'Instructor' && u.role !== 'Administrator')) return;
  const c = getCase(caseId);
  if (!c || !casesForCurrentRole().some(x => x.id === c.id)) return;
  const st = caseStudent(c), a = caseAssignment(c), course = getCourse(c.courseId);
  const formId = 'case-form';
  const body = '<div class="subheading">' + bandChip(c.score) + reviewChip(c.state) + '<span class="small secondary">' + c.score + ' / 100</span></div>' +
    '<p class="secondary mt-2"><strong>' + esc(st ? st.name : 'Student') + '</strong> · ' + esc(a ? a.title : 'Assignment') + ' · ' + esc(course ? course.code : '') + ' · <span class="mono">' + esc(c.id) + '</span></p>' +
    '<div class="grid-2 mt-4">' +
      '<section class="notice-card"><div class="card-head"><div><h3 class="card-title">Advisory signal</h3><p class="small secondary">Advisory only. Not a detector. Not evidence of misconduct.</p></div><a class="text-link small" href="#" data-action="open-how-signals">How this works</a></div>' +
        '<div class="signal-score-row"><div class="signal-score"><span class="kpi-value">' + c.score + '</span><span class="secondary">/ 100</span></div>' + bandChip(c.score) + '</div>' +
        '<ul class="signal-reasons">' + c.reasons.map(r => '<li>' + icon('info', 'icon-sm') + '<span>' + esc(r) + '</span></li>').join('') + '</ul></section>' +
      '<section class="notice-card"><div class="card-head"><h3 class="card-title">Drafting events</h3></div>' + timelineHTML((c.events || []).slice().reverse().map(e => ({ title: e.text, meta: fmtShort(e.at) + ' · Asia/Manila', tone: '' }))) + '</section>' +
    '</div>' +
    '<section class="notice-card mt-4"><div class="card-head"><h3 class="card-title">Student explanation</h3>' + (c.explanation ? chip('On the record', 'chip-neutral', 'info') : chip('Not added yet', 'chip-neutral')) + '</div>' +
      (c.explanation ? '<p class="measure">' + esc(c.explanation.text) + '</p><p class="small secondary mt-2">Added ' + esc(fmtShort(c.explanation.at)) + ' · Asia/Manila</p>' : '<p class="secondary measure">The student has not added context yet. You can still record a decision, or wait for the student to respond.</p>') +
    '</section>' +
    '<form id="' + formId + '" class="mt-4" novalidate>' + errorSummaryHTML() +
      '<fieldset class="fieldset"><legend class="field-label">Review decision' + reqMark(true) + '</legend>' +
        '<div class="choice-list">' +
          '<label class="choice-option"><input type="radio" name="decision" value="Clear flag"' + (c.decision === 'Clear flag' ? ' checked' : '') + '><span><span class="cell-main">Clear flag</span><span class="small secondary choice-help">Record that the signal does not need follow-up.</span></span></label>' +
          '<label class="choice-option"><input type="radio" name="decision" value="Follow-up required"' + (c.decision === 'Follow-up required' ? ' checked' : '') + '><span><span class="cell-main">Follow-up required</span><span class="small secondary choice-help">Record that a follow-up conversation is needed.</span></span></label>' +
        '</div>' + fieldErrorHTML('decision') +
      '</fieldset>' +
      '<div class="field mt-4"><label for="f-note">Reviewer note (visible to the student)' + reqMark(true) + '</label>' +
        '<textarea class="textarea" id="f-note" name="note" rows="4" placeholder="Explain the decision in plain language. The student will see this note.">' + esc(c.note || '') + '</textarea>' +
        '<div class="progress-row"><p class="small help" id="note-help">Write at least 10 characters. The student will see this note.</p><span class="small secondary" id="case-note-count" aria-live="off">0 / 10 characters</span></div>' +
        fieldErrorHTML('note') +
      '</div>' +
    '</form>';
  openDialog({
    id: 'case-review', size: 'wide', title: 'Case review', subtitle: 'Read the signal, the events and the student\'s context before you decide.',
    body: body, footer: formFooter(formId, 'Save decision', 'Cancel editing'), initialFocus: '#' + formId + ' input[name="decision"]:checked, #' + formId + ' input[name="decision"]',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      const note = form.elements.note, count = $('#case-note-count', layer);
      const updateCount = () => { if (count) count.textContent = note.value.trim().length + ' / 10 characters'; };
      note.addEventListener('input', updateCount); updateCount();
      wireValidatedForm(form, () => {
        const errors = {};
        const decision = form.elements.decision.value;
        const noteText = note.value.trim();
        if (!decision) errors.decision = 'Choose a review decision: Clear flag or Follow-up required.';
        if (noteText.length === 0) errors.note = 'Add a reviewer note of at least 10 characters so the student knows what happens next.';
        else if (noteText.length < 10) errors.note = 'Add ' + (10 - noteText.length) + ' more ' + plural(10 - noteText.length, 'character') + ' to the reviewer note. It needs at least 10.';
        return errors;
      }, () => {
        const decision = form.elements.decision.value;
        const noteText = note.value.trim();
        c.decision = decision;
        c.note = noteText;
        c.state = decision === 'Clear flag' ? 'Cleared' : 'Follow-up required';
        c.history = c.history || [];
        c.history.push({ at: new Date().toISOString(), text: 'Decision recorded: ' + decision + '. Reviewer note added and visible to the student.' });
        addAudit('Review', 'Review decision saved', c.id + ' · ' + (st ? st.name : 'Student'), 'Decision recorded: ' + decision + '. Reviewer note added and visible to the student.');
        api.close(true);
        refreshAfter('Review decision saved.');
      });
    }
  });
}
function openExplanationDialog(caseId) {
  const u = currentUser();
  if (!u || u.role !== 'Student') return;
  const c = getCase(caseId);
  if (!c || c.studentId !== u.id) return;
  const a = caseAssignment(c); const course = getCourse(c.courseId);
  const formId = 'explanation-form';
  const existing = c.explanation ? c.explanation.text : '';
  const body = '<div class="banner banner-neutral">' + icon('shield') + '<p>Your instructor can read this. It stays on the record. Do not include personal data about another person.</p></div>' +
    '<form id="' + formId + '" class="mt-4" novalidate>' + errorSummaryHTML() +
      '<div class="field"><label for="f-text">Your explanation' + reqMark(true) + '</label>' +
        '<textarea class="textarea" id="f-text" name="text" rows="7" placeholder="Say what you did and why. For example: I pasted the assignment template, then wrote the response in my own words.">' + esc(existing) + '</textarea>' +
        '<div class="progress-row"><p class="small help" id="explanation-help">Write at least 20 characters so your instructor has the context they need.</p><span class="small secondary" id="explanation-count" aria-live="off">0 characters</span></div>' +
        fieldErrorHTML('text') +
      '</div>' +
    '</form>';
  openDialog({
    id: 'student-explanation', size: 'default', title: 'Student explanation', subtitle: (a ? a.title : '') + ' · ' + c.id,
    body: body, footer: formFooter(formId, 'Submit explanation', 'Cancel editing'), initialFocus: '#' + formId + ' textarea',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      const area = form.elements.text, count = $('#explanation-count', layer);
      const updateCount = () => { if (count) count.textContent = area.value.trim().length + ' ' + plural(area.value.trim().length, 'character'); };
      area.addEventListener('input', updateCount); updateCount();
      wireValidatedForm(form, () => {
        const errors = {};
        const text = area.value.trim();
        if (!text) errors.text = 'Add your explanation so your instructor has the context they need.';
        else if (text.length < 20) errors.text = 'Add at least 20 characters to submit explanation. Add ' + (20 - text.length) + ' more ' + plural(20 - text.length, 'character') + '.';
        return errors;
      }, () => {
        const text = area.value.trim();
        c.explanation = { text: text, at: new Date().toISOString() };
        if (!isFinalState(c.state)) c.state = 'Explanation received';
        c.history = c.history || [];
        c.history.push({ at: new Date().toISOString(), text: 'Student added context to the record.' });
        addAudit('Review', 'Explanation added', c.id + ' · ' + (a ? a.title : 'Assignment'), 'Student added context to the record. Text is not stored in browser storage.');
        api.close(true);
        refreshAfter('Explanation submitted.');
      });
    }
  });
}
function openDraftPreview() {
  if (!writingRuntime) return;
  syncWritingFromDOM();
  const rt = writingRuntime;
  const a = getAssignment(ui.writing.assignmentId);
  const title = rt.draft.title.trim() || 'Untitled draft';
  const text = rt.draft.text;
  let content;
  if (!text.trim()) content = '<div class="empty-state">' + icon('file-text') + '<h3 class="card-title">The draft is empty</h3><p>Close this preview and start writing to add text.</p></div>';
  else content = '<article class="measure">' + text.split(/\n{2,}/).map(p => '<p class="mt-3">' + esc(p).replace(/\n/g, '<br>') + '</p>').join('') + '</article>';
  openDialog({
    id: 'draft-preview', size: 'wide', title: 'Draft preview', subtitle: title + ' · ' + rt.words + ' ' + plural(rt.words, 'word') + (a ? ' · ' + a.title : ''),
    body: content + '<p class="small secondary mt-4">Read-only preview. The text is not saved to browser storage.</p>',
    footer: closeFooter('Close preview')
  });
}
function submitWriting() {
  if (!writingRuntime) return;
  syncWritingFromDOM();
  const rt = writingRuntime;
  const words = rt.words;
  if (words < 40) {
    setWritingError('Add at least 40 words to submit writing. This draft has ' + words + ' ' + plural(words, 'word') + '.');
    rt.editor.focus({ preventScroll: false });
    return;
  }
  setWritingError(null);
  const a = getAssignment(ui.writing.assignmentId);
  if (!a) return;
  const draftTitle = rt.draft.title.trim() || 'Untitled draft';
  openConfirm({
    title: 'Submit writing?',
    message: 'Submit "' + draftTitle + '" for ' + a.title + '? The advisory signal does not change your grade, block this submission or create a finding.',
    confirmLabel: 'Submit writing', cancelLabel: 'Keep editing', danger: false,
    onConfirm: () => {
      const u = currentUser(); const now = new Date().toISOString();
      a.submissions = a.submissions || [];
      const existing = a.submissions.find(s => s.studentId === u.id);
      if (existing) { existing.submittedAt = now; existing.words = words; }
      else a.submissions.push({ studentId: u.id, submittedAt: now, words: words });
      const c = caseForStudentAssignment(u.id, a.id);
      if (c) {
        c.events = c.events || [];
        c.events.push({ at: now, text: 'Writing submitted at ' + words + ' words.' });
        c.history = c.history || [];
        c.history.push({ at: now, text: 'Writing submitted. The advisory signal did not change the grade.' });
      }
      const course = getCourse(a.courseId);
      addAudit('Submission', 'Writing submitted', (course ? course.code + ' · ' : '') + a.title, words + ' words submitted. The advisory signal did not change the grade.');
      return true;
    },
    after: () => {
      showToast('Writing submitted. The advisory signal does not change your grade.');
      renderRoute({ focusMain: true });
    }
  });
}

/* ============================================================
   Users and roles (PG-12)
   ============================================================ */
function openUserForm(userId) {
  const me = currentUser();
  if (!me || me.role !== 'Administrator') return;
  const editing = !!userId;
  const user = editing ? getUser(userId) : null;
  if (editing && !user) return;
  const isSelf = editing && user.id === me.id;
  const formId = 'user-form';
  const roleValue = editing ? user.role : 'Student';
  const roleField = selectField({
    name: 'role', label: 'Role', required: true, value: roleValue,
    options: ['Administrator', 'Instructor', 'Student'].map(r => ({ value: r, label: r })),
    attrs: isSelf ? ' disabled aria-describedby="self-role-why"' : ''
  }) + (isSelf ? '<p class="small help" id="self-role-why">You cannot change the role of the account you are signed in with.</p>' : '');
  const statusLine = editing
    ? '<div class="subheading">' + statusAccountChip(user.active) + '<span class="small secondary">Account status</span></div>'
    : '<p class="small help">The password for a new account is <span class="mono">demo1234</span>. The account starts active.</p>';
  const body = '<form id="' + formId + '" novalidate>' + errorSummaryHTML() +
    '<div class="form-grid">' +
      statusLine +
      inputField({ name: 'name', label: 'Full name', required: true, value: editing ? user.name : '', placeholder: 'For example Rina Domingo', attrs: ' autocomplete="off"' }) +
      inputField({ name: 'email', label: 'Email address', type: 'email', required: true, value: editing ? user.email : '', placeholder: 'name@provenance.demo', help: 'Used only to sign in. No email is sent.', attrs: ' autocomplete="off"' }) +
      '<div class="form-row">' + roleField + inputField({ name: 'unit', label: 'Unit or programme', value: editing ? (user.unit || '') : '', placeholder: 'For example BA Literature, 3rd year' }) + '</div>' +
    '</div></form>';
  let left = '';
  if (editing) {
    if (isSelf && user.active) {
      left = '<button type="button" class="btn btn-secondary btn-sm" disabled aria-describedby="self-deact-why">Deactivate user</button><span class="small secondary" id="self-deact-why">You cannot deactivate the account you are signed in with.</span>';
    } else if (user.active) {
      left = '<button type="button" class="btn btn-danger btn-sm" data-action="user-deactivate-ask" data-id="' + esc(user.id) + '">Deactivate user</button>';
    } else {
      left = '<button type="button" class="btn btn-secondary btn-sm" data-action="user-reactivate-ask" data-id="' + esc(user.id) + '">Reactivate user</button>';
    }
  }
  openDialog({
    id: editing ? 'user-detail' : 'add-user', size: 'default', title: editing ? 'User details' : 'Add user',
    subtitle: editing ? user.email + ' · ' + user.role : 'Create an account. Name, email and role are required.',
    body: body, footer: formFooter(formId, editing ? 'Save changes' : 'Add user', 'Cancel editing', left),
    initialFocus: '#' + formId + ' input[name="name"]',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      wireValidatedForm(form, () => {
        const errors = {};
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        if (!name) errors.name = 'Add the user\'s full name.';
        if (!email) errors.email = 'Add an email address, for example name@provenance.demo.';
        else if (!emailRe.test(email)) errors.email = 'Use a valid email address, for example name@provenance.demo.';
        else if (state.users.some(x => x.id !== (editing ? user.id : '') && x.email.toLowerCase() === email.toLowerCase())) errors.email = 'Use a different email address. This one belongs to another account.';
        const role = isSelf ? user.role : form.elements.role.value;
        if (!role) errors.role = 'Choose a role for this account.';
        return errors;
      }, () => {
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const role = isSelf ? user.role : form.elements.role.value;
        const unit = form.elements.unit.value.trim() || (role === 'Student' ? 'Student, unassigned programme' : 'Account');
        let msg;
        if (editing) {
          const oldRole = user.role;
          Object.assign(user, { name: name, email: email, role: role, unit: unit });
          if (isSelf) { state.session.role = user.role; }
          addAudit('Account', 'User updated', user.id + ' · ' + name, 'Account details updated' + (oldRole !== role ? '. Role changed from ' + oldRole + ' to ' + role + '.' : '.'));
          msg = storageMessage('Changes saved.');
        } else {
          const newUser = { id: 'u' + (state.nextUserId++), name: name, email: email, password: 'demo1234', role: role, active: true, unit: unit };
          state.users.push(newUser);
          addAudit('Account', 'User added', newUser.id + ' · ' + name, 'Added an account with the ' + role + ' role.');
          msg = storageMessage('User added.');
        }
        persistState();
        api.close(true);
        refreshAfter(storageBlocked ? msg : msg);
      });
    }
  });
}
function askDeactivateUser(el) {
  const user = getUser(el.dataset.id);
  if (!user) return;
  const outer = el.closest('.dialog-layer');
  const me = currentUser();
  if (me && user.id === me.id) return;
  openConfirm({
    title: 'Deactivate user?',
    message: 'Deactivate ' + user.name + '? They will not be able to sign in and will no longer get notifications. You can reactivate the account later.',
    confirmLabel: 'Deactivate user', cancelLabel: 'Keep user active', danger: true,
    onConfirm: (api) => {
      user.active = false;
      addAudit('Account', 'User deactivated', user.id + ' · ' + user.name, 'Account deactivated.');
      persistState();
      const msg = storageMessage('User deactivated.');
      api.close(true);
      if (outer && outer.isConnected) closeDialog(outer, true);
      showToast(msg);
      renderRoute({ focusMain: true });
      return false;
    }
  });
}
function askReactivateUser(el) {
  const user = getUser(el.dataset.id);
  if (!user) return;
  const outer = el.closest('.dialog-layer');
  openConfirm({
    title: 'Reactivate user?',
    message: 'Reactivate ' + user.name + '? They will be able to sign in again with their password.',
    confirmLabel: 'Reactivate user', cancelLabel: 'Keep user inactive', danger: false,
    onConfirm: (api) => {
      user.active = true;
      addAudit('Account', 'User reactivated', user.id + ' · ' + user.name, 'Account set to active.');
      persistState();
      const msg = storageMessage('User reactivated.');
      api.close(true);
      if (outer && outer.isConnected) closeDialog(outer, true);
      showToast(msg);
      renderRoute({ focusMain: true });
      return false;
    }
  });
}
function askResetDemo() {
  closePopover({ restoreFocus: false });
  openConfirm({
    title: 'Reset data?',
    message: 'This restores the accounts, courses and settings, and clears changes in this tab. Drafts, explanations and replay progress in page memory are cleared too.',
    confirmLabel: 'Reset data', cancelLabel: 'Keep data', danger: true,
    onConfirm: () => {
      clearPersisted();
      stopPlayerTimer();
      state = seedState();
      ui.courses.q = ''; ui.students.q = '';
      ui.assignments.q = ''; ui.assignments.course = 'all';
      ui.integrity.q = ''; ui.integrity.band = 'all';
      ui.users.q = ''; ui.users.role = 'all'; ui.users.status = 'all';
      ui.audit.q = ''; ui.audit.role = 'all'; ui.audit.category = 'all';
      ui.sessions.q = ''; ui.sessions.course = 'all';
      ui.replay.q = ''; ui.replay.course = 'all'; ui.replay.sort = 'recent';
      ui.lab = { projectId: 'p1', file: 'index.html', tab: 'Output', view: 'desktop', workspace: 'editor' };
      ui.writing.assignmentId = null;
      writingRuntime = null;
      stopTypingTimer();
      player.sessionId = null; player.studentFiles = {}; player.studentOpen = []; player.studentActive = ''; player.instructorFiles = {}; player.instructorOpen = []; player.instructorActive = ''; player.renderedStep = -1; player.pane = 'student'; player.instructorEdits = false;
      return true;
    },
    after: () => {
      closeSearch({ clear: true });
      if (location.hash === '#/' || location.hash === '') renderRoute({ focusMain: true });
      else location.hash = '#/';
      showToast('Data reset.');
    }
  });
}

/* ============================================================
   Audit and recording dialogs
   ============================================================ */
function openAuditEventDialog(id) {
  if (currentRole() !== 'Administrator') return;
  const e = state.audit.find(x => x.id === id);
  if (!e) return;
  const body = '<dl class="detail-list">' +
    '<div><dt>Event ID</dt><dd class="mono">' + esc(e.id) + '</dd></div>' +
    '<div><dt>Time (Asia/Manila)</dt><dd>' + esc(fmtDue(e.at)) + '</dd></div>' +
    '<div><dt>Actor</dt><dd>' + esc(e.actor) + ' · ' + esc(e.role) + '</dd></div>' +
    '<div><dt>Action area</dt><dd>' + esc(e.category) + '</dd></div>' +
    '<div><dt>Action</dt><dd>' + esc(e.action) + '</dd></div>' +
    '<div><dt>Target</dt><dd>' + esc(e.target) + '</dd></div>' +
    '<div><dt>Details</dt><dd>' + esc(e.detail) + '</dd></div>' +
    '</dl><p class="small secondary mt-4">Exporting the audit CSV does not create another audit entry.</p>';
  openDialog({ id: 'audit-event', size: 'default', title: 'Audit event', subtitle: e.id + ' · ' + fmtDateTime(e.at) + ' (Asia/Manila)', body: body, footer: closeFooter() });
}
function openCheckpointsDialog(id) {
  const s = getReplay(id);
  if (!s) return;
  const c = getCourse(s.courseId);
  const body = '<div class="subheading">' + chip(s.duration, 'chip-neutral', 'clock') + chip(s.steps.length + ' ' + plural(s.steps.length, 'step'), 'chip-neutral', 'flag') + '</div>' +
    '<p class="secondary mt-3 measure">' + esc(s.summary) + '</p>' +
    '<div class="timeline mt-4">' + s.steps.map((st, i) => '<div class="timeline-item"><span class="timeline-dot" aria-hidden="true"></span><p class="cell-main">' + (i + 1) + '. ' + esc(st.title) + '</p><p class="small secondary">' + esc(st.type) + ' · ' + esc(st.note) + '</p>' + codeViewHTML(st.code) + '</div>').join('') + '</div>';
  openDialog({ id: 'session-checkpoints', size: 'wide', title: s.title, subtitle: (c ? c.code + ' · ' : '') + 'Recorded ' + fmtDateTime(s.recordedAt) + ' (Asia/Manila)', body: body, footer: closeFooter() });
}
function finishRecording() {
  const rec = state.recording;
  if (!rec) return;
  const c = getCourse(rec.courseId);
  const cps = rec.checkpoints || [];
  const steps = cps.length ? cps.map(cp => ({ title: cp.title, type: cp.type || 'Explanation', note: cp.note || 'No note added.', code: cp.code || '// No code captured for this step.' })) : [{ title: 'Session overview', type: 'Explanation', note: 'No checkpoints were captured before the recording ended.', code: '// No checkpoints were captured.' }];
  const session = {
    id: 'rs' + (state.nextSessionId++), termId: rec.termId || (c ? c.termId : selectedTermId()), title: rec.title, courseId: rec.courseId, instructorId: rec.instructorId || currentUser().id, language: rec.language || 'JavaScript',
    recordedAt: new Date().toISOString(), duration: Math.max(1, cps.length) + ' min',
    summary: 'A recording with ' + steps.length + ' ' + plural(steps.length, 'checkpoint') + '.', steps: steps,
    projectFiles: rec.projectFiles || []
  };
  state.sessions.unshift(session);
  state.recording = null;
  addAudit('Recording', 'Recording saved', session.id + ' · ' + session.title, steps.length + ' ' + plural(steps.length, 'checkpoint') + ' saved. Students in ' + (c ? c.code : 'the course') + ' were notified.');
  showToast('Recording finished and saved. Students notified.');
  renderRoute({ focusMain: true });
}
function askDiscardRecording() {
  if (!state.recording) return;
  openConfirm({
    title: 'Discard this recording?', message: 'Its checkpoints will be lost. This cannot be undone.',
    confirmLabel: 'Discard recording', cancelLabel: 'Keep recording', danger: true,
    onConfirm: () => { state.recording = null; return true; },
    after: () => { showToast('Recording discarded.'); renderRoute({ focusMain: true }); }
  });
}
let recordingUpload = [];
function recordingUploadListHTML() {
  if (!recordingUpload.length) return '<p class="small secondary">No project files uploaded.</p>';
  return '<p class="small secondary">' + recordingUpload.length + ' ' + plural(recordingUpload.length, 'file') + ' ready to share:</p>' +
    '<div class="recording-upload-list">' + recordingUpload.map(f => '<span class="recording-upload-item">' + icon('file-text', 'icon-sm') + '<span>' + esc(f.name) + '</span></span>').join('') + '</div>';
}
function openStartRecordingDialog() {
  const myCourses = coursesForCurrentUser();
  if (!myCourses.length) { showToast('Create a course before you start a recording.', { tone: 'info' }); return; }
  if (state.recording) return;
  recordingUpload = [];
  const formId = 'start-recording-form';
  const body = '<form id="' + formId + '" class="mt-4" novalidate>' + errorSummaryHTML() +
      '<div class="form-grid">' +
        inputField({ name: 'title', label: 'Session title', required: true, placeholder: 'For example Building a reading response' }) +
        selectField({ name: 'courseId', label: 'Course', required: true, value: myCourses[0].id, options: myCourses.map(c => ({ value: c.id, label: c.code + ' · ' + c.title + ' · ' + courseSection(c) })) }) +
        selectField({ name: 'language', label: 'Language', required: true, value: 'JavaScript', options: [{ value: 'JavaScript', label: 'JavaScript' }, { value: 'HTML', label: 'HTML' }, { value: 'CSS', label: 'CSS' }], help: 'Non-JavaScript sessions show a web viewer below the console.' }) +
        '<div class="form-row"><div class="field">' +
          '<span class="label">Project files (optional)</span>' +
          '<div class="btn-row">' +
            '<label class="btn btn-secondary btn-sm" for="recording-upload-folder">' + icon('folder', 'icon-sm') + 'Upload folder</label>' +
            '<input class="sr-only" type="file" id="recording-upload-folder" name="recording-upload-folder" webkitdirectory multiple>' +
            '<label class="btn btn-secondary btn-sm" for="recording-upload-files">' + icon('file-text', 'icon-sm') + 'Upload files</label>' +
            '<input class="sr-only" type="file" id="recording-upload-files" name="recording-upload-files" multiple>' +
          '</div>' +
          '<p class="small secondary mt-2">Upload a project folder or files to share with students. They appear in the replay project explorer. A new upload replaces the list. Files stay in page memory.</p>' +
          '<div id="recording-upload-list" class="mt-2" aria-live="polite">' + recordingUploadListHTML() + '</div>' +
        '</div></div>' +
      '</div>' +
    '</form>';
  openDialog({
    id: 'start-recording', size: 'default', title: 'Start recording', subtitle: 'Give the session a title, choose a course and a language. You can also upload project files to share.',
    body: body, footer: formFooter(formId, 'Start recording', 'Cancel editing'), initialFocus: '#' + formId + ' input[name="title"]',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      const readUpload = (input, listEl) => {
        const picked = Array.from(input.files || []);
        if (!picked.length) return;
        Promise.all(picked.map(file => {
          const rel = file.webkitRelativePath || '';
          const name = rel ? rel.replace(/^[^/]+\//, '') : file.name;
          return file.text().then(code => ({ name: name, code: code })).catch(() => ({ name: name, code: '' }));
        })).then(files => {
          recordingUpload = files;
          if (listEl && listEl.isConnected) listEl.innerHTML = recordingUploadListHTML();
          announce(recordingUpload.length + ' ' + plural(recordingUpload.length, 'file') + ' added to the recording.');
        });
      };
      const folderInput = $('#recording-upload-folder', layer);
      const filesInput = $('#recording-upload-files', layer);
      const listEl = $('#recording-upload-list', layer);
      if (folderInput) folderInput.addEventListener('change', () => readUpload(folderInput, listEl));
      if (filesInput) filesInput.addEventListener('change', () => readUpload(filesInput, listEl));
      wireValidatedForm(form, () => {
        const errors = {};
        if (!form.elements.title.value.trim()) errors.title = 'Add a session title before recording starts.';
        if (!form.elements.courseId.value) errors.courseId = 'Choose a course for this recording.';
        return errors;
      }, () => {
        const recCourse = getCourse(form.elements.courseId.value);
        state.recording = { id: 'rs' + (state.nextSessionId++), termId: recCourse ? recCourse.termId : selectedTermId(), title: form.elements.title.value.trim(), courseId: form.elements.courseId.value, instructorId: currentUser().id, language: form.elements.language ? form.elements.language.value : 'JavaScript', checkpoints: [], projectFiles: recordingUpload.slice() };
        api.close(true);
        refreshAfter('Recording started.');
      });
    }
  });
}
function openCheckpointDialog() {
  if (!state.recording) return;
  const formId = 'checkpoint-form';
  const body = '<form id="' + formId + '" novalidate>' + errorSummaryHTML() +
    '<div class="form-grid">' +
      '<div class="form-row">' +
        inputField({ name: 'title', label: 'Step title', required: true, placeholder: 'For example Read the sample text' }) +
        selectField({ name: 'type', label: 'Step type', value: 'Explanation', options: [{ value: 'Explanation', label: 'Explanation' }, { value: 'Code', label: 'Code' }, { value: 'Checkpoint', label: 'Checkpoint' }] }) +
      '</div>' +
      inputField({ name: 'note', label: 'Note for students', type: 'textarea', rows: 3, placeholder: 'Explain what happens in this step.' }) +
      inputField({ name: 'code', label: 'Code sample', type: 'textarea', rows: 5, placeholder: 'Optional code for this step. This text stays in page memory.' }) +
    '</div></form>';
  openDialog({
    id: 'capture-checkpoint', size: 'wide', title: 'Capture checkpoint', subtitle: state.recording.title + ' · A step needs a title. Note and code are optional.',
    body: body, footer: formFooter(formId, 'Save checkpoint', 'Cancel editing'), initialFocus: '#' + formId + ' input[name="title"]',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      wireValidatedForm(form, () => {
        const errors = {};
        if (!form.elements.title.value.trim()) errors.title = 'Add a step title so students know what this checkpoint shows.';
        return errors;
      }, () => {
        state.recording.checkpoints.push({
          title: form.elements.title.value.trim(), type: form.elements.type.value,
          note: form.elements.note.value.trim(), code: form.elements.code.value
        });
        api.close(true);
        refreshAfter('Checkpoint saved.');
      });
    }
  });
}

/* ============================================================
   Submission detail dialog
   ============================================================ */
function openSubmissionDialog(assignmentId, studentId) {
  const u = currentUser();
  if (!u || u.role === 'Administrator') return;
  const a = getAssignment(assignmentId);
  if (!a) return;
  if (!assignmentsForCurrentUser().some(x => x.id === a.id)) return;
  const sub = (a.submissions || []).find(s => s.studentId === studentId);
  if (!sub) return;
  if (u.role === 'Student' && studentId !== u.id) return;
  const c = getCourse(a.courseId); const st = getUser(studentId);
  const sc = state.cases.find(x => x.assignmentId === a.id && x.studentId === studentId) || (sub.caseId ? getCase(sub.caseId) : null);
  const body = '<dl class="detail-list">' +
    '<div><dt>Student</dt><dd>' + esc(st ? st.name : 'Student') + '</dd></div>' +
    '<div><dt>Assignment</dt><dd>' + esc(a.title) + '</dd></div>' +
    '<div><dt>Course</dt><dd>' + esc(c ? c.code + ' · ' + c.title : '') + '</dd></div>' +
    '<div><dt>Submitted (Asia/Manila)</dt><dd>' + esc(fmtDue(sub.submittedAt)) + '</dd></div>' +
    '<div><dt>Word count</dt><dd>' + sub.words + ' ' + plural(sub.words, 'word') + '</dd></div>' +
    '<div><dt>Review case</dt><dd>' + (sc ? '<div class="subheading">' + bandChip(sc.score) + reviewChip(sc.state) + '</div><p class="small secondary mt-2">' + esc(sc.score) + ' / 100 · Advisory only. Not a detector. Not evidence of misconduct.</p>' : 'No review case opened.') + '</dd></div>' +
    '</dl><p class="small secondary mt-4">The submitted text is not stored. Only the word count and submission time are shown.</p>';
  let footer = closeFooter();
  if (sc && casesForCurrentRole().some(x => x.id === sc.id)) footer += '<button type="button" class="btn btn-primary" data-action="submission-case" data-case="' + esc(sc.id) + '">Open case</button>';
  else if (u.role === 'Student' && assignmentsForCurrentUser().some(x => x.id === a.id)) footer += '<button type="button" class="btn btn-primary" data-action="submission-writing" data-assignment="' + esc(a.id) + '">Open assignment</button>';
  openDialog({ id: 'submission-detail', size: 'default', title: 'Submission details', subtitle: a.title, body: body, footer: footer });
}

/* ============================================================
   Search and notification result handlers
   ============================================================ */
function chooseSearchResult(idx) {
  const r = searchState.results[idx];
  if (!r) return;
  closeSearch({ clear: true });
  if (r.kind === 'course') openCourseDialog(r.id);
  else if (r.kind === 'assignment') openAssignmentDialog(r.id);
  else if (r.kind === 'person') { openUserForm(r.id); go('/users'); }
  else if (r.kind === 'submission') { const parts = r.id.split('::'); openSubmissionDialog(parts[0], parts[1]); }
  else if (r.kind === 'replay') go('/replay/' + r.id);
  else if (r.kind === 'session') go('/sessions');
}
function openNotification(el) {
  const role = currentRole();
  state.readNotifs.add(role + ':' + el.dataset.id);
  closePopover({ restoreFocus: false });
  updateBellButton();
  const page = el.dataset.page || '/overview';
  if (el.dataset.case) {
    if (getRoutePath() !== page) go(page);
    openCaseDialog(el.dataset.case);
  } else if (el.dataset.replay) {
    go('/replay/' + el.dataset.replay);
  } else if (el.dataset.assignment) {
    ui.writing.assignmentId = el.dataset.assignment;
    go('/assignments/' + el.dataset.assignment);
  } else {
    go(page);
  }
}

/* ============================================================
   Register dialog/action handlers
   ============================================================ */
Object.assign(actions, {
  'open-course': (el) => openCourseDialog(el.dataset.id),
  'course-new': () => openCourseForm(null),
  'course-edit': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'course-detail') closeDialog(top, true); openCourseForm(el.dataset.id); },
  'course-replay': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'course-detail') closeDialog(top, true); go('/replay'); },
  'open-assignment': (el) => {
    const top = dialogStack[dialogStack.length - 1];
    if (top && top.dataset.dialogId === 'course-detail') closeDialog(top, true);
    if (currentRole() === 'Student') { go('/assignments/' + el.dataset.id); return; }
    openAssignmentDialog(el.dataset.id);
  },
  'assignment-new': () => openAssignmentForm(null),
  'assignment-edit': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'assignment-detail') closeDialog(top, true); openAssignmentForm(el.dataset.id); },
  'assignment-write': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'assignment-detail') closeDialog(top, true); ui.writing.assignmentId = el.dataset.id; go('/assignments/' + el.dataset.id); },
  'assignment-case': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'assignment-detail') closeDialog(top, true); openCaseDialog(el.dataset.case); },
  'open-case': (el) => openCaseDialog(el.dataset.id),
  'open-explanation': (el) => openExplanationDialog(el.dataset.case),
  'open-how-signals': (el, ev) => { if (ev) ev.preventDefault(); openHowSignalsDialog(); },
  'open-monitor-details': (el) => openMonitorDetailsDialog(el.dataset.id),
  'open-user': (el) => openUserForm(el.dataset.id),
  'user-add': () => openUserForm(null),
  'user-deactivate-ask': (el) => askDeactivateUser(el),
  'user-reactivate-ask': (el) => askReactivateUser(el),
  'open-audit-event': (el) => openAuditEventDialog(el.dataset.id),
  'open-checkpoints': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'course-detail') closeDialog(top, true); openCheckpointsDialog(el.dataset.id); },
  'recording-start': () => openStartRecordingDialog(),
  'checkpoint-capture': () => openCheckpointDialog(),
  'recording-finish': () => finishRecording(),
  'recording-discard-ask': () => askDiscardRecording(),
  'reset-demo-ask': () => askResetDemo(),
  'notification-open': (el) => openNotification(el),
  'submission-case': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'submission-detail') closeDialog(top, true); openCaseDialog(el.dataset.case); },
  'submission-writing': (el) => { const top = dialogStack[dialogStack.length - 1]; if (top && top.dataset.dialogId === 'submission-detail') closeDialog(top, true); ui.writing.assignmentId = el.dataset.assignment; go('/assignments/' + el.dataset.assignment); },
  'term-new': () => openTermForm(null),
  'term-edit': (el) => openTermForm(el.dataset.id),
  'term-set-current': (el) => setCurrentTerm(el.dataset.id),
  'term-close-ask': (el) => askCloseTerm(el)
});

/* ============================================================
   Academic terms (Administrator — Privacy and settings)
   ============================================================ */
function openTermForm(termId) {
  if (currentRole() !== 'Administrator') return;
  const editing = !!termId;
  const t = editing ? termById(termId) : null;
  if (editing && !t) return;
  const formId = 'term-form';
  const body = '<form id="' + formId + '" novalidate>' + errorSummaryHTML() +
    '<div class="form-grid">' +
      inputField({ name: 'academicYear', label: 'Academic year', required: true, value: editing ? t.academicYear : '2026–2027', placeholder: 'For example 2026–2027' }) +
      '<div class="field"><label for="f-semester">Semester' + reqMark(true) + '</label><input class="input" id="f-semester" name="semester" type="text" list="semester-options" value="' + esc(editing ? t.semester : '1st semester') + '" placeholder="For example 1st semester" required><datalist id="semester-options">' + SEMESTER_OPTIONS.map(s => '<option value="' + esc(s) + '"></option>').join('') + '</datalist><p class="small help" id="help-semester">Choose a seeded semester or type a new one.</p>' + fieldErrorHTML('semester') + '</div>' +
      '<div class="form-row">' +
        inputField({ name: 'startDate', label: 'Start date', type: 'date', required: true, value: editing ? t.startDate : manilaTodayStr(0), help: 'Dates use Asia/Manila.' }) +
        inputField({ name: 'endDate', label: 'End date', type: 'date', required: true, value: editing ? t.endDate : manilaTodayStr(120) }) +
      '</div>' +
    '</div></form>';
  openDialog({
    id: 'term-form', size: 'default', title: editing ? 'Edit term' : 'Create term',
    subtitle: 'A term needs an academic year, a semester and a date range.',
    body: body, footer: formFooter(formId, editing ? 'Save term' : 'Create term', 'Cancel editing'),
    initialFocus: '#' + formId + ' input[name="academicYear"]',
    onMount: (layer, api) => {
      const form = $('#' + formId, layer);
      trackDirty(api, form);
      wireValidatedForm(form, () => {
        const errors = {};
        if (!form.elements.academicYear.value.trim()) errors.academicYear = 'Add an academic year, for example 2026–2027.';
        if (!form.elements.semester.value.trim()) errors.semester = 'Add a semester, for example 1st semester.';
        if (!form.elements.startDate.value) errors.startDate = 'Choose a start date for this term.';
        if (!form.elements.endDate.value) errors.endDate = 'Choose an end date for this term.';
        else if (form.elements.startDate.value && form.elements.endDate.value < form.elements.startDate.value) errors.endDate = 'Choose an end date on or after the start date.';
        return errors;
      }, () => {
        const data = { academicYear: form.elements.academicYear.value.trim(), semester: form.elements.semester.value.trim(), startDate: form.elements.startDate.value, endDate: form.elements.endDate.value };
        if (editing) {
          Object.assign(t, data);
          addAudit('Privacy', 'Term saved', termLabel(t), 'Academic term dates updated.');
        } else {
          const created = Object.assign({ id: 't' + (state.nextTermId++) }, data);
          state.terms.push(created);
          addAudit('Privacy', 'Term created', termLabel(created), 'A new academic term was added.');
        }
        api.close(true);
        refreshAfter(editing ? 'Term saved.' : 'Term created.');
      });
    }
  });
}
function setCurrentTerm(id) {
  if (currentRole() !== 'Administrator') return;
  const t = termById(id);
  if (!t) return;
  state.termOverrideId = id;
  state.selectedTermId = id;
  persistState();
  addAudit('Privacy', 'Current term set', termLabel(t), 'Administrator set the current term.');
  refreshAfter('Current term set to ' + termLabel(t) + '.');
}
function askCloseTerm(el) {
  if (currentRole() !== 'Administrator') return;
  const t = termById(el.dataset.id);
  if (!t) return;
  openConfirm({
    title: 'Close this term?',
    message: 'Close ' + termLabel(t) + '? Its end date becomes yesterday in Asia/Manila, so its records become past and read-only. You can edit the dates later.',
    confirmLabel: 'Close term', cancelLabel: 'Keep term open', danger: true,
    onConfirm: () => {
      t.endDate = manilaTodayStr(-1);
      if (state.termOverrideId === t.id && termStatus(t) === 'Past') state.termOverrideId = null;
      addAudit('Privacy', 'Term closed', termLabel(t), 'Academic term closed. Records in this term are past and read-only.');
      return true;
    },
    after: () => { showToast('Term closed.'); renderRoute({ focusMain: true }); }
  });
}
