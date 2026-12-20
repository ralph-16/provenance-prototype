/* ============================================================
   Page templates — shell, sign in, overview, courses, assignments
   ============================================================ */
function pageHeading(title, description, actionsHTML, titleId) {
  return '<div class="page-heading">' +
    '<div class="page-heading-text"><h1 class="page-title" id="' + (titleId || 'page-title') + '" tabindex="-1">' + esc(title) + '</h1>' +
    (description ? '<p>' + description + '</p>' : '') + '</div>' +
    (actionsHTML ? '<div class="page-actions">' + actionsHTML + '</div>' : '') + '</div>';
}

function signInHTML() {
  const demoIds = ['u1', 'u2', 'u3'];
  const demoAccounts = demoIds.map(getUser).filter(u => u && u.active);
  const roleIcon = { Administrator: 'shield', Instructor: 'book-open', Student: 'user' };
  return '<div class="signin-view">' +
    '<button type="button" class="icon-btn signin-theme-toggle" id="signin-theme-toggle" aria-label="Switch to dark mode" aria-pressed="false" title="Switch to dark mode">' + icon('moon') + '</button>' +
    '<section class="signin-brand" aria-label="About Provenance">' +
      '<a class="brand" href="#/" data-nav aria-label="Provenance"><span>' + logoMark() + '</span><span class="brand-word">Provenance</span></a>' +
      '<div><p class="signin-statement">Advisory signals. Human decisions.</p>' +
      '<p class="signin-brand-copy">A learning and academic-integrity workspace for higher education. A writing signal is advisory, a person reviews it, and the student can respond.</p></div>' +
    '</section>' +
    '<main class="signin-main" id="signin-main" tabindex="-1">' +
      '<div class="signin-card">' +
        '<h1 class="page-title" id="signin-title">Sign in to Provenance</h1>' +
        '<p>Use a demo account or enter the email and password of a seeded account.</p>' +
        '<div class="banner banner-error" id="signin-alert" role="alert" hidden style="margin-top:16px">' + icon('alert-circle') + '<span id="signin-alert-text"></span></div>' +
        '<form class="signin-form" id="signin-form" novalidate>' +
          '<div class="field"><label for="signin-email">Email address' + reqMark(true) + '</label>' +
            '<input class="input" id="signin-email" name="email" type="email" autocomplete="username" placeholder="name@provenance.demo" required></div>' +
          '<div class="field"><label for="signin-password">Password' + reqMark(true) + '</label>' +
            '<div class="password-wrap"><input class="input" id="signin-password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required>' +
            '<button type="button" class="icon-btn password-toggle" data-action="toggle-password" aria-label="Show password" aria-pressed="false">' + icon('eye', 'icon-sm') + '</button></div></div>' +
          '<button type="submit" class="btn btn-primary btn-block">Sign in to Provenance</button>' +
        '</form>' +
        '<div class="divider"><span class="small">or use a demo account</span></div>' +
        '<div class="demo-list">' +
          demoAccounts.map(u => '<button type="button" class="demo-account" data-action="demo-signin" data-email="' + esc(u.email) + '">' +
            '<span><span class="demo-account-name">Sign in as ' + esc(u.role) + '</span><span class="small demo-account-email">' + esc(u.name) + ' · ' + esc(u.email) + '</span></span>' +
            icon(roleIcon[u.role], 'icon-sm') + '</button>').join('') +
        '</div>' +
        '<p class="small signin-fine">Every demo account uses the password <span class="mono">demo1234</span>. The account <span class="mono">inactive@provenance.demo</span> is inactive, so you can see the error state.</p>' +
      '</div>' +
    '</main>' +
  '</div>';
}

function storageWarningBanner() {
  if (!storageBlocked) return '';
  return '<div class="banner banner-warning" role="status">' + icon('alert-triangle') + '<div><p class="banner-title">Local storage is blocked.</p><p>You can keep working, but changes stay in this tab only and will be lost when you reload. Check the browser setting for this page and try again.</p></div></div>';
}


function overviewPage(role) {
  const u = currentUser();
  if (role === 'Administrator') {
    const activeUsersList = state.users.filter(x => x.active);
    const activeUsers = activeUsersList.length;
    const roleBreakdown = ['Student', 'Instructor', 'Administrator'].map(r => {
      const n = activeUsersList.filter(x => x.role === r).length;
      return n ? n + ' ' + plural(n, r.toLowerCase()) : '';
    }).filter(Boolean).join(' · ');
    const termCourses = coursesForCurrentUser();
    const enrolled = new Set();
    termCourses.forEach(c => (c.roster || []).forEach(id => { if (getUser(id)) enrolled.add(id); }));
    const courseInstructors = new Set(termCourses.map(c => c.instructorId).filter(id => getUser(id)));
    const allCases = casesForCurrentRole();
    const openCases = allCases.filter(c => !isFinalState(c.state));
    const queue = openCases.slice().sort((a, b) => b.score - a.score).slice(0, 4);
    const openLabels = { 'Awaiting review': 'awaiting review', 'Needs context': 'needs context', 'Explanation received': 'explanation received', 'No review yet': 'not reviewed yet' };
    const openFootnote = openCases.length
      ? ['Awaiting review', 'Needs context', 'Explanation received', 'No review yet'].map(s => ({ label: s, n: openCases.filter(c => c.state === s).length })).filter(x => x.n > 0).map(x => x.n + ' ' + openLabels[x.label]).join(' · ')
      : 'No open cases this term';
    const termAssignments = assignmentsForCurrentUser();
    const submissions = termAssignments.reduce((n, a) => n + (a.submissions || []).length, 0);
    const actions = '<button type="button" class="btn btn-primary" data-action="user-add">' + icon('plus', 'icon-sm') + 'Add user</button>' +
      '<a class="btn btn-secondary" href="#/audit">Open audit log</a>';
    const heading = pageHeading('Overview', 'Oversee the institution, manage accounts and see review work at a glance.', actions);
    const kpis = '<div class="kpi-grid">' +
      kpiCard('Active users', activeUsers, 'label', roleBreakdown || 'No active accounts', 'users') +
      kpiCard('Course sections', termCourses.length, 'label', enrolled.size + ' ' + plural(enrolled.size, 'student') + ' · ' + courseInstructors.size + ' ' + plural(courseInstructors.size, 'instructor'), 'book') +
      kpiCard('Open review cases', openCases.length, 'label', openFootnote, 'flag') +
      kpiCard('Submissions', submissions, 'label', termAssignments.length + ' ' + plural(termAssignments.length, 'assignment') + ' this term', 'file-text') +
    '</div>';
    const bands = { low: 0, review: 0, elevated: 0 };
    allCases.forEach(c => { bands[bandFor(c.score).key] += 1; });
    const bandData = [
      { label: 'Low', value: bands.low },
      { label: 'Review suggested', value: bands.review },
      { label: 'Elevated', value: bands.elevated, crimson: true }
    ];
    const bandTotal = allCases.length;
    const bandAria = 'Bar chart of advisory signal bands for ' + bandTotal + ' ' + plural(bandTotal, 'case') + ' this term: Low ' + bands.low + ', Review suggested ' + bands.review + ', Elevated ' + bands.elevated + '. Advisory; a band is not a finding.';
    const bandCard = '<figure class="card"><figcaption class="card-head"><div><h2 class="card-title">Advisory signal bands</h2><p class="small secondary">Selected term · ' + bandTotal + ' ' + plural(bandTotal, 'case') + '</p></div><a class="text-link small" href="#/integrity">Open Integrity review</a></figcaption>' +
      (bandTotal ? barChartHTML(bandData, bandAria, { amberIndex: 1 }) : '<div class="empty-state">' + icon('bar-chart') + '<h3 class="card-title">No cases in this term</h3><p>Advisory signal bands will appear here when cases exist.</p></div>') +
      '<p class="small secondary mt-3">Amber marks review suggested and crimson marks elevated signal. Bands are advisory, not a finding.</p></figure>';
    const stateDefs = [
      { state: 'Awaiting review', cls: 'fill-amber' },
      { state: 'Needs context', cls: 'fill-amber' },
      { state: 'Explanation received', cls: 'fill-ink' },
      { state: 'No review yet', cls: 'fill-ink' },
      { state: 'Cleared', cls: 'fill-ink' },
      { state: 'Follow-up required', cls: 'fill-crimson' }
    ];
    const stateRows = stateDefs.map(d => ({ state: d.state, cls: d.cls, n: allCases.filter(c => c.state === d.state).length })).filter(d => d.n > 0);
    const stateCard = '<section class="card"><div class="card-head"><div><h2 class="card-title">Review cases by state</h2><p class="small secondary">Selected term · ' + allCases.length + ' ' + plural(allCases.length, 'case') + '</p></div><span class="chart-tag">' + openCases.length + ' open</span></div>' +
      (stateRows.length ? stateRows.map(d => {
        const pct = Math.round((d.n / allCases.length) * 100);
        return '<div class="dist-row"><div class="progress-row"><span>' + esc(d.state) + '</span><span class="small secondary">' + d.n + ' · ' + pct + '%</span></div><div class="progress" role="progressbar" aria-label="' + esc(d.state) + ' cases" aria-valuemin="0" aria-valuemax="' + allCases.length + '" aria-valuenow="' + d.n + '" aria-valuetext="' + d.n + ' of ' + allCases.length + ' cases (' + pct + '%)"><span class="' + d.cls + '" style="width:' + pct + '%"></span></div></div>';
      }).join('') : '<div class="empty-state">' + icon('flag') + '<h3 class="card-title">No review cases in this term</h3><p>Cases opened from advisory signals will appear here.</p></div>') +
      '<p class="small secondary mt-3">Counts reflect the selected term. A person reviews each case.</p></section>';
    const sectionStudents = termCourses.map(c => ({ c: c, n: (c.roster || []).filter(id => getUser(id)).length })).sort((a, b) => b.n - a.n || a.c.code.localeCompare(b.c.code));
    const maxSection = Math.max.apply(null, sectionStudents.map(x => x.n).concat([0]));
    const sectionAria = 'Bar chart of students per course section: ' + sectionStudents.map(x => x.c.code + ' ' + courseSection(x.c) + ' ' + x.n + ' ' + plural(x.n, 'student')).join(', ') + '.';
    const sectionCard = '<section class="card"><div class="card-head"><div><h2 class="card-title">Students by section</h2><p class="small secondary">Selected term · ' + sectionStudents.length + ' ' + plural(sectionStudents.length, 'section') + '</p></div><a class="text-link small" href="#/students">View sections</a></div>' +
      (sectionStudents.length
        ? (maxSection ? barChartHTML(sectionStudents.map(x => ({ label: x.c.code + ' ' + courseSection(x.c).replace('Section ', ''), value: x.n })), sectionAria) : '<div class="empty-state">' + icon('users') + '<h3 class="card-title">No students enrolled yet</h3><p>Students will appear here when they are added to a section roster.</p></div>')
        : '<div class="empty-state">' + icon('book') + '<h3 class="card-title">No course sections in this term</h3><p>Create a course section to see its roster here.</p></div>') +
      '<p class="small secondary mt-3">Counts show roster entries per section. One student can appear in more than one section.</p></section>';
    const left = '<section class="card"><div class="card-head"><div><h2 class="card-title">Review queue</h2><p class="small secondary">Open cases, highest advisory score first. A person makes every decision.</p></div><a class="text-link small" href="#/integrity">Open Integrity review</a></div>' +
      caseQueueHTML(queue) + '</section>';
    const storageLine = '<p class="small secondary mt-3">Local storage: ' + (storageBlocked ? 'Blocked. Changes stay in this tab only.' : 'Available. Role, settings, users and the selected term are saved in this browser.') + '</p>';
    const right = '<div class="section-stack">' +
      '<section class="card"><div class="card-head"><h2 class="card-title">Next actions</h2></div><div class="stack-sm btn-row">' +
        '<button type="button" class="btn btn-secondary" data-action="course-new">' + icon('plus', 'icon-sm') + 'Create course</button>' +
        '<button type="button" class="btn btn-secondary" data-action="user-add">' + icon('user', 'icon-sm') + 'Add user</button>' +
        '<a class="btn btn-ghost" href="#/settings">Open privacy and settings</a>' +
      '</div>' + storageLine + '</section>' +
      sectionCard +
    '</div>';
    return heading + '<div class="page-stack">' + storageWarningBanner() + kpis + '<div class="grid-2">' + bandCard + stateCard + '</div><div class="split">' + left + right + '</div></div>';
  }
  if (role === 'Instructor') {
    const myCourses = coursesForCurrentUser();
    const myAssignments = assignmentsForCurrentUser();
    const myCases = casesForCurrentRole();
    const open = myCases.filter(c => !isFinalState(c.state));
    const students = new Set(); myCourses.forEach(c => (c.roster || []).forEach(id => students.add(id)));
    const queue = open.slice().sort((a, b) => b.score - a.score).slice(0, 4);
    const upcoming = myAssignments.filter(a => msUntil(a.dueAt) > 0).sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt)).slice(0, 4);
    const actions = '<button type="button" class="btn btn-primary" data-action="assignment-new">' + icon('plus', 'icon-sm') + 'Create assignment</button>' +
      '<a class="btn btn-secondary" href="#/integrity">Open Integrity review</a>';
    const heading = pageHeading('Overview', 'Set work, read advisory signals and keep a clear record of each review decision.', actions);
    const kpis = '<div class="kpi-grid">' +
      kpiCard('My courses', myCourses.length, 'label', 'This semester', 'book') +
      kpiCard('My assignments', myAssignments.length, 'label', upcoming.length + ' open now', 'file-text') +
      kpiCard('Open review cases', open.length, 'label', open.filter(c => c.state === 'Awaiting review').length + ' waiting for a decision', 'flag') +
      kpiCard('Students', students.size, 'label', 'Across your courses', 'users') +
    '</div>';
    const left = '<section class="card"><div class="card-head"><div><h2 class="card-title">Cases to review</h2><p class="small secondary">The score is advisory. Read the context before you decide.</p></div><a class="text-link small" href="#/integrity">Open Integrity review</a></div>' + caseQueueHTML(queue) + '</section>';
    const right = '<div class="section-stack">' +
      '<section class="card"><div class="card-head"><h2 class="card-title">Upcoming deadlines</h2></div>' +
        (upcoming.length ? '<div class="list-rows">' + upcoming.map(a => { const c = getCourse(a.courseId); return '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(a.title) + '</p><p class="small secondary">' + esc(c ? c.code : '') + ' · ' + esc(fmtDue(a.dueAt)) + '</p></div><div class="row-side">' + flowStatusChip(assignmentStaffStatus(a)) + '</div></div>'; }).join('') + '</div>' : '<p class="secondary">No upcoming deadlines. Create an assignment to add one.</p>') +
      '</section>' + '</div>';
    return heading + '<div class="page-stack">' + kpis + '<div class="split">' + left + right + '</div></div>';
  }
  // Student
  const uid = u.id;
  const writing = writingAssignmentsFor(uid);
  const currentId = (ui.writing.assignmentId && writing.some(a => a.id === ui.writing.assignmentId)) ? ui.writing.assignmentId : (writing[0] ? writing[0].id : null);
  const selected = currentId ? getAssignment(currentId) : null;
  const draft = currentId ? ensureDraft(uid, currentId) : null;
  const words = draft ? countWords(draft.text) : 0;
  const sig = draft ? computeSignal(draft) : { score: 0 };
  const band = bandFor(sig.score);
  const due = assignmentsForCurrentUser().filter(a => assignmentStatusFor(a, uid) === 'Due soon' || assignmentStatusFor(a, uid) === 'Open').sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
  const replays = termSessions().length;
  const progressMap = state.replayProgress[uid] || {};
  const startedReplays = termSessions().filter(s => (progressMap[s.id] || 0) > 0).length;
  const actions = '<a class="btn btn-primary" href="#/assignments">Open My assignments</a>' +
    '<a class="btn btn-secondary" href="#/replay">Open replay library</a>';
  const heading = pageHeading('Overview', 'Your work for this term, the next deadlines and the replay sessions ready for you.', actions);
  const kpis = '<div class="kpi-grid">' +
    '<div class="card kpi-card"><span class="label kpi-label">' + icon('file-text', 'icon-sm') + 'Words in current draft</span><span class="kpi-value">' + words + '</span><span class="small">' + (selected ? esc(selected.title) : 'No draft yet') + '</span></div>' +
    kpiCard('Due in the next 3 days', assignmentsForCurrentUser().filter(a => assignmentStatusFor(a, uid) === 'Due soon').length, 'label', due.length + ' open assignments in total', 'calendar') +
    kpiCard('Replay sessions', replays, 'label', startedReplays + ' started so far', 'play') +
    '<div class="card kpi-card"><span class="label kpi-label">' + icon('activity', 'icon-sm') + 'Advisory signal</span><span>' + chip(band.label, band.cls, band.icon) + '</span><span class="small">Advisory · ' + sig.score + ' / 100</span></div>' +
  '</div>';
  const work = due.slice(0, 4);
  const left = '<section class="card"><div class="card-head"><div><h2 class="card-title">Upcoming work</h2><p class="small secondary">Deadlines show Asia/Manila time.</p></div><a class="text-link small" href="#/assignments">Open My assignments</a></div>' +
    (work.length ? '<div class="list-rows">' + work.map(a => { const c = getCourse(a.courseId); return '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(a.title) + '</p><p class="small secondary">' + esc(c ? c.code : '') + ' · Due ' + esc(fmtDue(a.dueAt)) + '</p></div><div class="row-side">' + flowStatusChip(assignmentStatusFor(a, uid)) + '<button type="button" class="btn btn-secondary btn-sm" data-action="open-assignment" data-id="' + esc(a.id) + '">View assignment</button></div></div>'; }).join('') + '</div>' : '<div class="empty-state">' + icon('calendar') + '<h3 class="card-title">No open assignments</h3><p>New work will appear here when your instructor publishes it.</p></div>') +
  '</section>';
  return heading + '<div class="page-stack">' + kpis + left + '</div>';
}

function kpiCard(label, value, labelCls, footnote, iconName) {
  return '<div class="card kpi-card"><span class="' + labelCls + ' kpi-label">' + (iconName ? icon(iconName, 'icon-sm') : '') + esc(label) + '</span>' +
    '<span class="kpi-value">' + esc(value) + '</span><span class="small">' + esc(footnote) + '</span></div>';
}
function timelineHTML(items) {
  return '<div class="timeline">' + items.map(it => '<div class="timeline-item"><span class="timeline-dot ' + (it.tone || '') + '" aria-hidden="true"></span><p class="timeline-title">' + esc(it.title) + '</p>' + (it.meta ? '<p class="small timeline-meta">' + esc(it.meta) + '</p>' : '') + '</div>').join('') + '</div>';
}
function caseQueueHTML(cases) {
  if (!cases.length) return '<div class="empty-state">' + icon('flag') + '<h3 class="card-title">No open cases</h3><p>Cases that need review will appear here. Advisory signals never open a case on their own.</p></div>';
  return '<div class="list-rows">' + cases.map(c => {
    const st = caseStudent(c); const a = caseAssignment(c);
    return '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(st ? st.name : 'Student') + ' · <span class="mono">' + esc(c.id) + '</span></p><p class="small secondary">' + esc(a ? a.title : '') + ' · ' + esc(c.score) + ' / 100</p></div><div class="row-side">' + bandChip(c.score) + reviewChip(c.state) + '<button type="button" class="btn btn-secondary btn-sm" data-action="open-case" data-id="' + esc(c.id) + '">Open case</button></div></div>';
  }).join('') + '</div>';
}
/* ============================================================
   Courses (PG-03)
   ============================================================ */
function coursesPage(role) {
  const title = role === 'Administrator' ? 'Courses' : 'My courses';
  const desc = role === 'Student' ? 'Browse the course sections you are enrolled in for the selected term and open one for assignments and announcements.' : 'Browse course sections for the selected term, open one for its students, and keep the course details current. Use the Term dropdown at the top to open past semesters.';
  const actions = (role === 'Administrator' || role === 'Instructor') ? '<button type="button" class="btn btn-primary" data-action="course-new">' + icon('plus', 'icon-sm') + 'Create course</button>' : '';
  return pageHeading(title, desc, actions, 'courses-title') +
    '<div class="page-stack"><div class="card">' +
      '<div class="toolbar" role="search" aria-label="Filter courses">' +
        '<div class="field"><label for="course-search">Search courses</label><input class="input" id="course-search" type="search" placeholder="Search by code, title or section" value="' + esc(ui.courses.q) + '"></div>' +
        '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="course-clear"' + (ui.courses.q ? '' : ' hidden') + '>Clear search</button></div>' +
      '</div>' +
      '<p class="small toolbar-meta" id="course-count"></p>' +
      '<div class="grid-3" id="course-list" style="margin-top:12px">' + courseCardsHTML() + '</div>' +
    '</div></div>';
}
function filteredCourses() {
  const q = ui.courses.q.trim().toLowerCase();
  return coursesForCurrentUser().filter(c => {
    const hay = (c.code + ' ' + c.title + ' ' + courseSection(c) + ' ' + c.description + ' ' + nameOf(c.instructorId)).toLowerCase();
    return !q || hay.includes(q);
  });
}
function courseCardsHTML() {
  const list = filteredCourses();
  const total = coursesForCurrentUser().length;
  if (!list.length) {
    if (!total) return '<div class="empty-state span-all">' + icon('book') + '<h2 class="card-title">No course sections in this term</h2><p>Course sections you create or join will appear here as cards. Use the Term dropdown at the top to open another term.</p>' + (canCreateCourse() ? '<button type="button" class="btn btn-primary" data-action="course-new">Create course</button>' : '') + '</div>';
    return '<div class="empty-state span-all">' + icon('search') + '<h2 class="card-title">No course sections match this search.</h2><p>Clear the search to see all sections in this term.</p><button type="button" class="btn btn-secondary" data-action="course-clear-filters">Clear search</button></div>';
  }
  return list.map(c => {
    const inst = courseInstructor(c);
    const sec = courseSection(c);
    return '<button type="button" class="course-card" data-action="open-course" data-id="' + esc(c.id) + '" aria-label="Open course details: ' + esc(c.code + ' ' + c.title + ', ' + sec) + '">' +
      '<span class="course-card-top"><span class="label secondary">' + esc(c.code) + ' · ' + esc(sec) + '</span>' + icon('arrow-right', 'icon-sm') + '</span>' +
      '<span class="card-title course-card-title">' + esc(c.title) + '</span>' +
      '<span class="course-card-desc">' + esc(c.description) + '</span>' +
      '<span class="course-card-foot"><span class="small">' + esc(inst ? inst.name : 'Unassigned') + '</span><span class="small">' + ((c.roster || []).length) + ' ' + plural((c.roster || []).length, 'student') + '</span></span>' +
    '</button>';
  }).join('');
}
function canCreateCourse() { const r = currentRole(); return r === 'Administrator' || r === 'Instructor'; }

/* ============================================================
   Course page (PG-03a) — opens from My courses, with Posts,
   Assignments and Members tabs
   ============================================================ */
function courseDetailPage(courseId, tab) {
  const c = getCourse(courseId);
  if (!c) return courseMissingPage();
  const role = currentRole();
  const canEdit = role === 'Administrator' || role === 'Instructor';
  const inst = courseInstructor(c);
  const sec = courseSection(c);
  const roster = (c.roster || []).map(getUser).filter(Boolean);
  const assignments = assignmentsForCourse(c.id);
  const sessions = state.sessions.filter(s => s.courseId === c.id);
  const tabs = [['posts', 'Posts'], ['assignments', 'Assignments'], ['members', 'Members']];
  const active = tabs.some(t => t[0] === tab) ? tab : 'posts';
  const tabList = '<div class="tabs course-tabs" role="tablist" aria-label="Course sections">' + tabs.map(t => {
    const on = t[0] === active;
    return '<button type="button" class="tab" role="tab" id="course-tab-' + t[0] + '" aria-selected="' + (on ? 'true' : 'false') + '" aria-controls="course-panel-' + t[0] + '" tabindex="' + (on ? '0' : '-1') + '" data-action="course-tab" data-course="' + esc(c.id) + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
  }).join('') + '</div>';
  const panels = { posts: coursePostsHTML(c), assignments: courseAssignmentsHTML(c, assignments, sessions), members: courseMembersHTML(inst, roster) };
  const panel = '<div class="course-panel" id="course-panel-' + active + '" role="tabpanel" aria-labelledby="course-tab-' + active + '" tabindex="0">' + panels[active] + '</div>';
  const actions = canEdit ? '<button type="button" class="btn btn-primary" data-action="course-edit" data-id="' + esc(c.id) + '">Edit course</button>' : '';
  const termTxt = termLabel(termById(c.termId)) || c.term || '';
  const metaBits = [];
  if (termTxt) metaBits.push(icon('calendar', 'icon-sm') + esc(termTxt));
  metaBits.push(icon('user', 'icon-sm') + esc(inst ? inst.name : 'Unassigned'));
  metaBits.push(icon('users', 'icon-sm') + roster.length + ' ' + plural(roster.length, 'student'));
  const desc = '<span class="label secondary">' + esc(c.code + ' · ' + sec) + '</span><span class="course-heading-desc">' + esc(c.description) + '</span>' +
    '<span class="course-heading-meta">' + metaBits.map(x => '<span class="small">' + x + '</span>').join('') + '</span>';
  const backLabel = role === 'Administrator' ? 'Back to Courses' : 'Back to My courses';
  return '<div class="page-stack">' +
    '<a class="text-link small course-back" href="#/courses">' + icon('arrow-left', 'icon-sm') + '<span>' + backLabel + '</span></a>' +
    pageHeading(c.title, desc, actions, 'course-title') +
    '<section class="card"><div class="card-pad">' + tabList + panel + '</div></section>' +
    '</div>';
}
function coursePostsHTML(c) {
  const inst = courseInstructor(c);
  const posts = (c.announcements || []).slice().sort((a, b) => new Date(b.at) - new Date(a.at));
  if (!posts.length) {
    return '<div class="empty-state">' + icon('message') + '<h3 class="card-title">No posts yet</h3><p>Announcements from the instructor will appear here.</p></div>';
  }
  return '<p class="small secondary course-panel-intro">' + posts.length + ' ' + plural(posts.length, 'post') + ' in this course. Newest first.</p>' +
    '<div class="list-rows mt-3">' + posts.map(p => '<div class="list-row course-post"><div class="row-main"><p class="cell-main">' + esc(p.text) + '</p><p class="small secondary">' + esc(inst ? inst.name : 'Instructor') + ' · ' + esc(fmtShort(p.at)) + ' · Asia/Manila</p></div></div>').join('') + '</div>';
}
function courseAssignmentRowHTML(a, c, role, uid) {
  const st = role === 'Student' ? assignmentStatusFor(a, uid) : assignmentStaffStatus(a);
  return '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(a.title) + '</p><p class="small secondary">Due ' + esc(fmtDue(a.dueAt)) + ' · ' + monitorChip(!!a.monitor) + '</p></div><div class="row-side">' + flowStatusChip(st) + (role !== 'Administrator' ? '<button type="button" class="btn btn-secondary btn-sm" data-action="open-assignment" data-id="' + esc(a.id) + '" data-from="course" data-course="' + esc(c.id) + '">View assignment</button>' : '') + '</div></div>';
}
function courseAssignmentGroupHTML(label, items, c, role, uid) {
  return '<section class="assignment-group" aria-label="' + esc(label) + ' assignments">' +
    '<div class="assignment-group-head"><h3 class="assignment-group-title">' + esc(label) + '</h3><span class="small secondary">' + items.length + ' ' + plural(items.length, 'assignment') + '</span></div>' +
    '<div class="list-rows">' + items.map(a => courseAssignmentRowHTML(a, c, role, uid)).join('') + '</div></section>';
}
function courseAssignmentsHTML(c, assignments, sessions) {
  const role = currentRole();
  const isStudent = role === 'Student';
  const uid = state.session.userId;
  let html = '<p class="small secondary course-panel-intro">' + assignments.length + ' ' + plural(assignments.length, 'assignment') + ' in this course.</p>';
  if (assignments.length && isStudent) {
    html += '<div class="list-rows mt-3">' + assignments.map(a => courseAssignmentRowHTML(a, c, role, uid)).join('') + '</div>';
  } else if (assignments.length) {
    const upcoming = assignments.filter(a => assignmentStaffStatus(a) !== 'Closed').sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
    const past = assignments.filter(a => assignmentStaffStatus(a) === 'Closed').sort((a, b) => new Date(b.dueAt) - new Date(a.dueAt));
    const groups = [];
    if (upcoming.length) groups.push(courseAssignmentGroupHTML('Upcoming', upcoming, c, role, uid));
    if (past.length) groups.push(courseAssignmentGroupHTML('Past due', past, c, role, uid));
    html += '<div class="mt-3">' + groups.join('') + '</div>';
  } else {
    html += '<div class="empty-state">' + icon('file-text') + '<h3 class="card-title">No assignments yet</h3><p>Work set for this course will appear here.</p></div>';
  }
  if (sessions.length) {
    html += '<h2 class="card-title mt-4">Recorded sessions</h2><div class="list-rows mt-3">' + sessions.map(s =>
      '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(s.title) + '</p><p class="small secondary">' + s.steps.length + ' ' + plural(s.steps.length, 'step') + ' · ' + esc(s.duration) + ' · Recorded ' + esc(fmtDate(s.recordedAt)) + '</p></div><div class="row-side">' +
        (isStudent ? '<button type="button" class="btn btn-secondary btn-sm" data-action="open-replay" data-id="' + esc(s.id) + '">Open replay</button>' : (role === 'Instructor' ? '<button type="button" class="btn btn-secondary btn-sm" data-action="open-checkpoints" data-id="' + esc(s.id) + '">View checkpoints</button>' : '')) +
      '</div></div>').join('') + '</div>';
  }
  return html;
}
function courseMembersHTML(inst, roster) {
  const staff = currentRole() !== 'Student';
  const instructorRow = '<div class="list-row"><div class="row-main"><div class="avatar-name"><span class="avatar" aria-hidden="true">' + esc(initials(inst ? inst.name : 'U')) + '</span><span class="name-stack"><span class="cell-main">' + esc(inst ? inst.name : 'Unassigned') + '</span><span class="small secondary cell-sub">' + esc(staff && inst ? inst.email : 'Course instructor') + '</span></span></div></div><div class="row-side">' + chip('Instructor', 'chip-neutral', 'user') + (inst && !inst.active ? chip('Inactive', 'chip-amber', 'alert-triangle') : '') + '</div></div>';
  const table = roster.length
    ? '<div class="table-wrap mt-3" tabindex="0" role="region" aria-label="Students in this course"><table class="data-table"><thead><tr><th scope="col">Student</th>' + (staff ? '<th scope="col">Email</th>' : '') + '<th scope="col">Programme or year</th></tr></thead><tbody>' +
      roster.map(st => '<tr><td><div class="avatar-name"><span class="avatar" aria-hidden="true">' + esc(initials(st.name)) + '</span><span class="name-stack"><span class="cell-main">' + esc(st.name) + '</span>' + (st.active ? '' : '<span class="small secondary cell-sub">Inactive account</span>') + '</span></div></td>' + (staff ? '<td>' + esc(st.email) + '</td>' : '') + '<td>' + esc(st.unit || '—') + '</td></tr>').join('') +
      '</tbody></table></div>'
    : '<div class="empty-state">' + icon('users') + '<h3 class="card-title">No students enrolled</h3><p>Students added to this section will appear here.</p></div>';
  return '<h2 class="card-title">Instructor</h2><div class="list-rows mt-3">' + instructorRow + '</div>' +
    '<h2 class="card-title mt-4">Students</h2><p class="small secondary course-panel-intro">' + roster.length + ' ' + plural(roster.length, 'student') + ' enrolled in this section.</p>' + table;
}
function courseMissingPage() {
  return pageHeading('Course not found', 'This course is not open for the selected term, or your account is not part of it.', '', 'course-missing-title') +
    '<div class="page-stack"><div class="card system-card">' + icon('book-open') + '<h2 class="section-title">This course is not open</h2><p>Go back to the course list for the selected term and open another course.</p><a class="btn btn-primary" href="#/courses">Back to courses</a></div></div>';
}

/* ============================================================
   Students and instructors by section (Administrator and Instructor)
   ============================================================ */
function studentsPage(role) {
  const isAdmin = role === 'Administrator';
  const title = isAdmin ? 'Students and instructors' : 'My students';
  const desc = isAdmin ? 'View the subject, section, instructor and students for each course section. Use the Term dropdown at the top to open past semesters.' : 'View your subject, section and students for each course you teach. Use the Term dropdown at the top to open past semesters.';
  const sel = selectedTerm();
  const heading = pageHeading(title, desc, '', 'students-title');
  return heading + '<div class="page-stack"><div class="card">' +
    '<div class="toolbar" role="search" aria-label="Filter sections">' +
      '<div class="field"><label for="students-search">Search students or sections</label><input class="input" id="students-search" type="search" placeholder="Search by student, subject, section or instructor" value="' + esc(ui.students.q) + '"></div>' +
      '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="students-clear"' + (ui.students.q ? '' : ' hidden') + '>Clear search</button></div>' +
    '</div>' +
    '<div class="subheading mt-2"><p class="small toolbar-meta" id="students-count"></p>' + (sel ? termStatusChip(termStatus(sel)) : '') + '</div>' +
  '</div>' +
  '<div class="section-stack" id="students-list">' + studentsListHTML() + '</div></div>';
}
function filteredStudentSections() {
  const q = ui.students.q.trim().toLowerCase();
  return coursesForCurrentUser().filter(c => {
    const roster = (c.roster || []).map(getUser).filter(Boolean);
    const hay = (courseSubject(c) + ' ' + courseSection(c) + ' ' + nameOf(c.instructorId) + ' ' + roster.map(st => st.name + ' ' + st.email).join(' ')).toLowerCase();
    return !q || hay.includes(q);
  });
}
function studentsListHTML() {
  const role = currentRole();
  const list = filteredStudentSections();
  const total = coursesForCurrentUser().length;
  if (!list.length) {
    if (!total) return '<div class="card"><div class="empty-state">' + icon('users') + '<h2 class="card-title">No sections in this term</h2><p>Choose another term to view its students and instructors' + (role === 'Administrator' ? '' : ', or create a course section') + '.</p>' + (canCreateCourse() ? '<button type="button" class="btn btn-primary" data-action="course-new">Create course</button>' : '') + '</div></div>';
    return '<div class="card"><div class="empty-state">' + icon('search') + '<h2 class="card-title">No sections match this search.</h2><p>Clear the search to see all sections in this term.</p><button type="button" class="btn btn-secondary" data-action="students-clear-filters">Clear search</button></div></div>';
  }
  return list.map(c => {
    const inst = courseInstructor(c);
    const sec = courseSection(c);
    const roster = (c.roster || []).map(getUser).filter(Boolean);
    const t = termById(c.termId);
    const rows = roster.length
      ? '<div class="table-wrap mt-3" tabindex="0" role="region" aria-label="Students in ' + esc(c.code + ' ' + sec) + '"><table class="data-table"><thead><tr><th scope="col">Student</th><th scope="col">Email</th><th scope="col">Programme or year</th></tr></thead><tbody>' +
        roster.map(st => '<tr><td><div class="avatar-name"><span class="avatar" aria-hidden="true">' + esc(initials(st.name)) + '</span><span class="name-stack"><span class="cell-main">' + esc(st.name) + '</span>' + (st.active ? '' : '<span class="small secondary cell-sub">Inactive account</span>') + '</span></div></td><td>' + esc(st.email) + '</td><td>' + esc(st.unit || '—') + '</td></tr>').join('') +
        '</tbody></table></div>'
      : '<p class="secondary mt-3">No students are enrolled in this section yet.</p>';
    return '<section class="card students-section"><div class="card-head"><div><p class="label secondary">Subject</p><h2 class="card-title mt-1">' + esc(courseSubject(c)) + '</h2><p class="small secondary mt-1">' + esc(inst ? inst.name : 'Unassigned') + ' · ' + esc(termLabel(t)) + '</p></div><div class="subheading">' + chip(sec, 'chip-outline') + chip(roster.length + ' ' + plural(roster.length, 'student'), 'chip-neutral', 'users') + '</div></div>' + rows + '</section>';
  }).join('');
}

/* ============================================================
   Assignments (PG-04)
   ============================================================ */
function assignmentsPage(role) {
  const isStudent = role === 'Student';
  const title = isStudent ? 'My assignments' : 'Assignments';
  const desc = isStudent ? 'Assignments from your courses, sorted into upcoming work by due date, past due work and completed work. All times show Asia/Manila.' : 'Set work and due dates, switch advisory monitoring on or off, and open each assignment.';
  const actions = isStudent
    ? ''
    : '<button type="button" class="btn btn-primary" data-action="assignment-new">' + icon('plus', 'icon-sm') + 'Create assignment</button>';
  const courses = coursesForCurrentUser();
  const hasTabs = isStudent || role === 'Instructor';
  const tabs = assignmentTabsHTML();
  const tabsHTML = tabs ? '<div class="tabs assignment-tabs" id="assignment-tabs" role="tablist" aria-label="Assignment status">' + tabs + '</div>' : '';
  return pageHeading(title, desc, actions, 'assignments-title') +
    '<div class="page-stack"><div class="card">' +
      '<div class="toolbar" role="search" aria-label="Filter assignments">' +
        '<div class="field"><label for="assignment-search">Search assignments</label><input class="input" id="assignment-search" type="search" placeholder="Search by title or course" value="' + esc(ui.assignments.q) + '"></div>' +
        '<div class="field field-select"><label for="assignment-course">Course</label><select class="select" id="assignment-course"><option value="all">All courses</option>' + courses.map(c => '<option value="' + esc(c.id) + '"' + (ui.assignments.course === c.id ? ' selected' : '') + '>' + esc(c.code + ' · ' + c.title) + '</option>').join('') + '</select></div>' +
        '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="assignment-clear"' + (ui.assignments.q || ui.assignments.course !== 'all' ? '' : ' hidden') + '>Clear filters</button></div>' +
      '</div>' +
      '<p class="small toolbar-meta" id="assignment-count"></p>' +
      tabsHTML +
      '<div id="assignment-list"' + (hasTabs ? '' : ' style="margin-top:12px"') + '>' + assignmentListHTML() + '</div>' +
    '</div></div>';
}
function filteredAssignments() {
  const q = ui.assignments.q.trim().toLowerCase();
  return assignmentsForCurrentUser().filter(a => {
    const c = getCourse(a.courseId);
    const hay = (a.title + ' ' + (c ? c.code + ' ' + c.title + ' ' + courseSection(c) : '')).toLowerCase();
    return (!q || hay.includes(q)) && (ui.assignments.course === 'all' || a.courseId === ui.assignments.course);
  });
}
const STUDENT_ASSIGNMENT_TABS = [['upcoming', 'Upcoming'], ['pastdue', 'Past due'], ['completed', 'Completed']];
function studentAssignmentTabOf(a, uid) {
  const st = assignmentStatusFor(a, uid);
  if (st === 'Submitted') return 'completed';
  if (st === 'Closed') return 'pastdue';
  return 'upcoming';
}
function currentStudentAssignmentTab() {
  return STUDENT_ASSIGNMENT_TABS.some(t => t[0] === ui.assignments.tab) ? ui.assignments.tab : 'upcoming';
}
function studentAssignmentTabLabel(tab) {
  const t = STUDENT_ASSIGNMENT_TABS.filter(x => x[0] === tab)[0];
  return t ? t[1] : 'Upcoming';
}
function studentAssignmentTabsHTML() {
  const uid = state.session.userId;
  const active = currentStudentAssignmentTab();
  const counts = { upcoming: 0, pastdue: 0, completed: 0 };
  filteredAssignments().forEach(a => { counts[studentAssignmentTabOf(a, uid)] += 1; });
  return STUDENT_ASSIGNMENT_TABS.map(t => {
    const on = t[0] === active;
    return '<button type="button" class="tab" role="tab" id="assignment-tab-' + t[0] + '" aria-selected="' + (on ? 'true' : 'false') + '" tabindex="' + (on ? '0' : '-1') + '" data-action="assignment-tab" data-tab="' + t[0] + '">' + t[1] + ' (' + counts[t[0]] + ')</button>';
  }).join('');
}
const INSTRUCTOR_ASSIGNMENT_TABS = [['open', 'Open'], ['duesoon', 'Due soon'], ['closed', 'Closed']];
function instructorAssignmentTabOf(a) {
  const st = assignmentStaffStatus(a);
  if (st === 'Closed') return 'closed';
  if (st === 'Due soon') return 'duesoon';
  return 'open';
}
function currentInstructorAssignmentTab() {
  return INSTRUCTOR_ASSIGNMENT_TABS.some(t => t[0] === ui.assignments.tab) ? ui.assignments.tab : 'open';
}
function instructorAssignmentTabLabel(tab) {
  const t = INSTRUCTOR_ASSIGNMENT_TABS.filter(x => x[0] === tab)[0];
  return t ? t[1] : 'Open';
}
function instructorAssignmentTabsHTML() {
  const active = currentInstructorAssignmentTab();
  const counts = { open: 0, duesoon: 0, closed: 0 };
  filteredAssignments().forEach(a => { counts[instructorAssignmentTabOf(a)] += 1; });
  return INSTRUCTOR_ASSIGNMENT_TABS.map(t => {
    const on = t[0] === active;
    return '<button type="button" class="tab" role="tab" id="assignment-tab-' + t[0] + '" aria-selected="' + (on ? 'true' : 'false') + '" tabindex="' + (on ? '0' : '-1') + '" data-action="assignment-tab" data-tab="' + t[0] + '">' + t[1] + ' (' + counts[t[0]] + ')</button>';
  }).join('');
}
function assignmentTabsHTML() {
  const role = currentRole();
  if (role === 'Student') return studentAssignmentTabsHTML();
  if (role === 'Instructor') return instructorAssignmentTabsHTML();
  return '';
}
function currentAssignmentTab() {
  const role = currentRole();
  if (role === 'Student') return currentStudentAssignmentTab();
  if (role === 'Instructor') return currentInstructorAssignmentTab();
  return '';
}
function studentAssignmentRowHTML(a, uid) {
  const c = getCourse(a.courseId);
  return '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(a.title) + '</p>' +
    '<p class="small secondary">' + esc(c ? c.code + ' · ' + courseSection(c) : '') + ' · Due ' + esc(fmtDue(a.dueAt)) + '</p>' +
    '<div class="assignment-row-meta">' + assignmentTypeChip(a.type) + monitorChip(!!a.monitor) + '</div></div>' +
    '<div class="row-side">' + flowStatusChip(assignmentStatusFor(a, uid)) + '<button type="button" class="btn btn-secondary btn-sm" data-action="open-assignment" data-id="' + esc(a.id) + '">View assignment</button></div></div>';
}
function studentAssignmentsHTML() {
  const uid = state.session.userId;
  const active = currentStudentAssignmentTab();
  const list = filteredAssignments().filter(a => studentAssignmentTabOf(a, uid) === active);
  if (!list.length) {
    const hasFilters = !!(ui.assignments.q.trim() || ui.assignments.course !== 'all');
    if (hasFilters) return '<div class="empty-state">' + icon('search') + '<h2 class="card-title">No assignments match these filters.</h2><p>Clear the search or choose another course to see more work.</p><button type="button" class="btn btn-secondary" data-action="assignment-clear-filters">Clear filters</button></div>';
    const empty = {
      upcoming: ['calendar', 'No upcoming assignments', 'New work from your courses will appear here, grouped by due date.'],
      pastdue: ['clock', 'No past due assignments', 'Work you did not submit before its deadline will appear here.'],
      completed: ['check', 'No completed assignments yet', 'Assignments you submit will appear here.']
    }[active];
    return '<div class="empty-state">' + icon(empty[0]) + '<h2 class="card-title">' + empty[1] + '</h2><p>' + empty[2] + '</p></div>';
  }
  if (active === 'upcoming') {
    const sorted = list.slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
    const groups = [];
    sorted.forEach(a => {
      const key = manilaDayKey(a.dueAt);
      let g = groups.filter(x => x.key === key)[0];
      if (!g) { g = { key: key, dueAt: a.dueAt, items: [] }; groups.push(g); }
      g.items.push(a);
    });
    return groups.map(g => '<section class="assignment-group" aria-label="Due ' + esc(fmtDayHeading(g.dueAt)) + '">' +
      '<div class="assignment-group-head"><h2 class="assignment-group-title">' + esc(fmtDayHeading(g.dueAt)) + '</h2><span class="small secondary">' + g.items.length + ' ' + plural(g.items.length, 'assignment') + '</span></div>' +
      '<div class="card card-flush"><div class="list-rows list-card-rows">' + g.items.map(a => studentAssignmentRowHTML(a, uid)).join('') + '</div></div></section>').join('');
  }
  const sorted = list.slice().sort((a, b) => new Date(b.dueAt) - new Date(a.dueAt));
  return '<div class="card card-flush"><div class="list-rows list-card-rows">' + sorted.map(a => studentAssignmentRowHTML(a, uid)).join('') + '</div></div>';
}
function instructorAssignmentsHTML() {
  const active = currentInstructorAssignmentTab();
  const list = filteredAssignments().filter(a => instructorAssignmentTabOf(a) === active);
  if (!list.length) {
    const hasFilters = !!(ui.assignments.q.trim() || ui.assignments.course !== 'all');
    if (hasFilters) return '<div class="empty-state">' + icon('search') + '<h2 class="card-title">No assignments match these filters.</h2><p>Clear the search or choose another course to see more work.</p><button type="button" class="btn btn-secondary" data-action="assignment-clear-filters">Clear filters</button></div>';
    const empty = {
      open: ['calendar', 'No open assignments', 'Assignments with a due date more than three days away will appear here.'],
      duesoon: ['clock', 'No assignments due soon', 'Assignments due within three days will appear here.'],
      closed: ['check', 'No closed assignments', 'Assignments whose due date has passed will appear here.']
    }[active];
    return '<div class="empty-state">' + icon(empty[0]) + '<h2 class="card-title">' + empty[1] + '</h2><p>' + empty[2] + '</p></div>';
  }
  const sorted = list.slice().sort((a, b) => active === 'closed' ? new Date(b.dueAt) - new Date(a.dueAt) : new Date(a.dueAt) - new Date(b.dueAt));
  return assignmentTableHTML(sorted);
}
function assignmentListHTML() {
  const role = currentRole();
  if (role === 'Student') return studentAssignmentsHTML();
  if (role === 'Instructor') return instructorAssignmentsHTML();
  return assignmentTableHTML();
}
function assignmentTableHTML(listArg) {
  const role = currentRole(); const uid = state.session.userId;
  const list = listArg || filteredAssignments().slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
  if (!list.length) {
    return '<div class="empty-state">' + icon('file-text') + '<h2 class="card-title">No assignments match these filters.</h2><p>Clear the search or choose another course to see more work.</p><button type="button" class="btn btn-secondary" data-action="assignment-clear-filters">Clear filters</button></div>';
  }
  return '<div class="table-wrap" tabindex="0" role="region" aria-label="Assignments table">' +
    '<table class="data-table"><thead><tr><th scope="col">Assignment</th><th scope="col">Type</th><th scope="col">Course</th><th scope="col">Section</th><th scope="col">Due (Asia/Manila)</th><th scope="col">Status</th><th scope="col">Advisory monitoring</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
    list.map(a => {
      const c = getCourse(a.courseId);
      const status = role === 'Student' ? assignmentStatusFor(a, uid) : assignmentStaffStatus(a);
      const subCount = (a.submissions || []).length;
      const rosterN = c ? (c.roster || []).length : 0;
      return '<tr><td><p class="cell-main">' + esc(a.title) + '</p>' + (role === 'Instructor' ? '<p class="small cell-sub">' + subCount + ' of ' + rosterN + ' students submitted</p>' : '') + '</td>' +
        '<td>' + assignmentTypeChip(a.type) + '</td>' +
        '<td><span class="cell-nowrap">' + esc(c ? c.code : '') + '</span></td>' +
        '<td><span class="cell-nowrap">' + esc(c ? courseSection(c) : '') + '</span></td>' +
        '<td><span class="cell-nowrap">' + esc(fmtDue(a.dueAt)) + '</span></td>' +
        '<td>' + flowStatusChip(status) + '</td>' +
        '<td>' + monitorChip(a.monitor) + '</td>' +
        '<td><div class="cell-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-assignment" data-id="' + esc(a.id) + '">View assignment</button></div></td></tr>';
    }).join('') + '</tbody></table></div>' +
    '<p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>';
}
