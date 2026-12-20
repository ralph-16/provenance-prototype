/* ============================================================
   UI state, filter controllers, writing runtime, replay player, lab
   ============================================================ */
const ui = {
  courses: { q: '', focusTab: false },
  students: { q: '' },
  assignments: { q: '', course: 'all', tab: 'upcoming' },
  integrity: { q: '', band: 'all' },
  users: { q: '', role: 'all', status: 'all' },
  audit: { q: '', role: 'all', category: 'all' },
  sessions: { q: '', course: 'all' },
  replay: { q: '', course: 'all', sort: 'recent' },
  lab: { projectId: 'p1', file: 'index.html', tab: 'Output', view: 'desktop', workspace: 'editor' },
  writing: { assignmentId: null },
  assignmentReturn: '/assignments'
};
const actions = {};
const filterUpdaters = {};
const player = { sessionId: null, step: 0, time: 0, renderedStep: -1, playing: false, timer: null, typingTimer: null, pane: 'student', instructorEdits: false, studentFiles: {}, studentOpen: [], studentActive: '', instructorFiles: {}, instructorOpen: [], instructorActive: '' };
let writingRuntime = null;

/* ============================================================
   Navigation and small shared helpers
   ============================================================ */
function go(path, opts) {
  const o = opts || {};
  const target = '#' + path;
  if (location.hash === target) renderRoute({ focusMain: o.focusMain !== false });
  else location.hash = target;
}
function refreshAfter(message, opts) {
  const o = opts || {};
  if (message) showToast(message);
  renderRoute({ focusMain: o.focusMain !== false });
}
function storageMessage(message) {
  return storageBlocked ? message + ' Local storage is blocked, so this change stays in this tab only.' : message;
}
function addAudit(category, actionName, target, detail, actor, role) {
  const u = currentUser();
  const entry = {
    id: 'AU-' + (state.nextAudit++),
    at: new Date().toISOString(),
    actor: actor || (u ? u.name : 'System'),
    role: role || (u ? u.role : 'System'),
    category: category,
    action: actionName,
    target: target,
    detail: detail,
    termId: selectedTermId()
  };
  state.audit.unshift(entry);
  return entry;
}
function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.style.display = 'none';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
function csvCell(v) {
  const s = String(v == null ? '' : v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function toCSV(rows) { return rows.map(r => r.map(csvCell).join(',')).join('\r\n'); }
function closeAllDialogs() {
  while (dialogStack.length) closeDialog(dialogStack[dialogStack.length - 1], true);
}
function selectWorkspaceTab(tablistSel, value) {
  const list = $(tablistSel); if (!list) return;
  $$('[role="tab"]', list).forEach(btn => {
    const on = btn.dataset.tab === value;
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
    btn.tabIndex = on ? 0 : -1;
    const panel = btn.getAttribute('aria-controls') ? $('#' + btn.getAttribute('aria-controls')) : null;
    if (panel) panel.hidden = !on;
  });
}
function setupLabProject() {
  const sel = $('#lab-project');
  if (!sel) return;
  sel.addEventListener('change', () => {
    const p = state.projects.find(x => x.id === sel.value);
    if (!p) return;
    ui.lab.projectId = p.id;
    ui.lab.file = p.files[0].name;
    renderRoute({ focusMain: false });
    const again = $('#lab-project'); if (again) again.focus({ preventScroll: true });
  });
}
function setupWorkspaceTabs(tablistSel) {
  const list = $(tablistSel); if (!list) return;
  list.addEventListener('keydown', (e) => {
    const tabs = $$('[role="tab"]', list);
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let next = null;
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
}

/* ============================================================
   Filter controllers (live search, dropdowns, conditional Clear)
   ============================================================ */
function setupCoursesFilters() {
  const search = $('#course-search'), list = $('#course-list');
  if (!search || !list) return;
  const update = () => {
    ui.courses.q = search.value;
    list.innerHTML = courseCardsHTML();
    const shown = filteredCourses().length, total = coursesForCurrentUser().length;
    const count = $('#course-count'); if (count) count.textContent = 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'course section') + ' for ' + selectedTermLabel() + '.';
    const clear = $('#course-clear'); if (clear) clear.hidden = !ui.courses.q;
  };
  search.addEventListener('input', update);
  filterUpdaters.courses = update; update();
}
function clearCoursesFilters() {
  ui.courses.q = '';
  const s = $('#course-search');
  if (s) s.value = '';
  if (filterUpdaters.courses) filterUpdaters.courses();
  if (s) s.focus();
}
function setupStudentsFilters() {
  const search = $('#students-search'), list = $('#students-list');
  if (!search || !list) return;
  const update = () => {
    ui.students.q = search.value;
    list.innerHTML = studentsListHTML();
    enhanceTables(list);
    const shown = filteredStudentSections().length, total = coursesForCurrentUser().length;
    const count = $('#students-count'); if (count) count.textContent = 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'section') + ' for ' + selectedTermLabel() + '.';
    const clear = $('#students-clear'); if (clear) clear.hidden = !ui.students.q;
  };
  search.addEventListener('input', update);
  filterUpdaters.students = update; update();
}
function clearStudentsFilters() {
  ui.students.q = '';
  const s = $('#students-search');
  if (s) s.value = '';
  if (filterUpdaters.students) filterUpdaters.students();
  if (s) s.focus();
}
function setupAssignmentsFilters() {
  const search = $('#assignment-search'), course = $('#assignment-course'), list = $('#assignment-list');
  if (!search || !course || !list) return;
  const role = currentRole();
  const isStudent = role === 'Student';
  const isInstructor = role === 'Instructor';
  const update = () => {
    ui.assignments.q = search.value; ui.assignments.course = course.value;
    const tabsEl = $('#assignment-tabs');
    if (tabsEl) tabsEl.innerHTML = assignmentTabsHTML();
    list.innerHTML = assignmentListHTML();
    enhanceTables(list);
    const filtered = filteredAssignments();
    const shown = isStudent ? filtered.filter(a => studentAssignmentTabOf(a, state.session.userId) === currentStudentAssignmentTab()).length
      : (isInstructor ? filtered.filter(a => instructorAssignmentTabOf(a) === currentInstructorAssignmentTab()).length : filtered.length);
    const total = assignmentsForCurrentUser().length;
    const count = $('#assignment-count');
    if (count) count.textContent = isStudent
      ? 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'assignment') + ' in ' + studentAssignmentTabLabel(currentStudentAssignmentTab()) + ' for ' + selectedTermLabel() + '.'
      : (isInstructor
        ? 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'assignment') + ' in ' + instructorAssignmentTabLabel(currentInstructorAssignmentTab()) + '.'
        : 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'assignment') + '.');
    const clear = $('#assignment-clear'); if (clear) clear.hidden = !(ui.assignments.q || ui.assignments.course !== 'all');
  };
  search.addEventListener('input', update); course.addEventListener('change', update);
  const tabsEl = $('#assignment-tabs');
  if (tabsEl) tabsEl.addEventListener('keydown', (e) => {
    const btns = $$('[role="tab"]', tabsEl);
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    let next = null;
    if (e.key === 'ArrowRight') next = (i + 1) % btns.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + btns.length) % btns.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = btns.length - 1;
    if (next === null) return;
    e.preventDefault();
    btns[next].click();
  });
  filterUpdaters.assignments = update; update();
}
function clearAssignmentsFilters() {
  ui.assignments.q = ''; ui.assignments.course = 'all';
  const s = $('#assignment-search'), c = $('#assignment-course');
  if (s) s.value = ''; if (c) c.value = 'all';
  if (filterUpdaters.assignments) filterUpdaters.assignments();
  if (s) s.focus();
}
function setupIntegrityFilters() {
  const search = $('#integrity-search'), band = $('#integrity-band'), list = $('#integrity-list');
  if (!search || !band || !list) return;
  const update = () => {
    ui.integrity.q = search.value; ui.integrity.band = band.value;
    list.innerHTML = integrityTableHTML();
    enhanceTables(list);
    const shown = filteredCases().length, total = casesForCurrentRole().length;
    const count = $('#integrity-count'); if (count) count.textContent = 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'case') + '.';
    const clear = $('#integrity-clear'); if (clear) clear.hidden = !(ui.integrity.q || ui.integrity.band !== 'all');
  };
  search.addEventListener('input', update); band.addEventListener('change', update);
  filterUpdaters.integrity = update; update();
}
function clearIntegrityFilters() {
  ui.integrity.q = ''; ui.integrity.band = 'all';
  const s = $('#integrity-search'), b = $('#integrity-band');
  if (s) s.value = ''; if (b) b.value = 'all';
  if (filterUpdaters.integrity) filterUpdaters.integrity();
  if (s) s.focus();
}
function setupUsersFilters() {
  const search = $('#users-search'), role = $('#users-role'), status = $('#users-status'), list = $('#users-list');
  if (!search || !role || !status || !list) return;
  const update = () => {
    ui.users.q = search.value; ui.users.role = role.value; ui.users.status = status.value;
    list.innerHTML = usersTableHTML();
    enhanceTables(list);
    const shown = filteredUsers().length, total = state.users.length;
    const count = $('#users-count'); if (count) count.textContent = 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'user') + '.';
    const clear = $('#users-clear'); if (clear) clear.hidden = !(ui.users.q || ui.users.role !== 'all' || ui.users.status !== 'all');
  };
  search.addEventListener('input', update); role.addEventListener('change', update); status.addEventListener('change', update);
  filterUpdaters.users = update; update();
}
function clearUsersFilters() {
  ui.users.q = ''; ui.users.role = 'all'; ui.users.status = 'all';
  const s = $('#users-search'), r = $('#users-role'), st = $('#users-status');
  if (s) s.value = ''; if (r) r.value = 'all'; if (st) st.value = 'all';
  if (filterUpdaters.users) filterUpdaters.users();
  if (s) s.focus();
}
function setupAuditFilters() {
  const search = $('#audit-search'), role = $('#audit-role'), cat = $('#audit-category'), list = $('#audit-list');
  if (!search || !role || !cat || !list) return;
  const update = () => {
    ui.audit.q = search.value; ui.audit.role = role.value; ui.audit.category = cat.value;
    list.innerHTML = auditTableHTML();
    enhanceTables(list);
    const shown = filteredAudit().length, total = termAudit().length;
    const count = $('#audit-count'); if (count) count.textContent = 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'event') + '. Times use Philippine time.';
    const clear = $('#audit-clear'); if (clear) clear.hidden = !(ui.audit.q || ui.audit.role !== 'all' || ui.audit.category !== 'all');
    const exp = $('#audit-export'), note = $('#audit-export-note');
    if (exp) exp.disabled = shown === 0;
    if (note) note.hidden = shown !== 0;
  };
  search.addEventListener('input', update); role.addEventListener('change', update); cat.addEventListener('change', update);
  filterUpdaters.audit = update; update();
}
function clearAuditFilters() {
  ui.audit.q = ''; ui.audit.role = 'all'; ui.audit.category = 'all';
  const s = $('#audit-search'), r = $('#audit-role'), c = $('#audit-category');
  if (s) s.value = ''; if (r) r.value = 'all'; if (c) c.value = 'all';
  if (filterUpdaters.audit) filterUpdaters.audit();
  if (s) s.focus();
}
function setupSessionsFilters() {
  const search = $('#sessions-search'), course = $('#sessions-course'), list = $('#sessions-list');
  if (!search || !course || !list) return;
  const update = () => {
    ui.sessions.q = search.value; ui.sessions.course = course.value;
    list.innerHTML = sessionsTableHTML();
    enhanceTables(list);
    const shown = filteredSessions().length, total = state.sessions.length;
    const count = $('#sessions-count'); if (count) count.textContent = 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'session') + '.';
    const clear = $('#sessions-clear'); if (clear) clear.hidden = !(ui.sessions.q || ui.sessions.course !== 'all');
  };
  search.addEventListener('input', update); course.addEventListener('change', update);
  filterUpdaters.sessions = update; update();
}
function clearSessionsFilters() {
  ui.sessions.q = ''; ui.sessions.course = 'all';
  const s = $('#sessions-search'), c = $('#sessions-course');
  if (s) s.value = ''; if (c) c.value = 'all';
  if (filterUpdaters.sessions) filterUpdaters.sessions();
  if (s) s.focus();
}
function setupReplayFilters() {
  const search = $('#replay-search'), course = $('#replay-course'), sort = $('#replay-sort'), list = $('#replay-list');
  if (!search || !course || !sort || !list) return;
  const update = () => {
    ui.replay.q = search.value; ui.replay.course = course.value; ui.replay.sort = sort.value;
    list.innerHTML = replayListHTML();
    const shown = filteredReplays().length, total = state.sessions.length;
    const count = $('#replay-count'); if (count) count.textContent = 'Showing ' + shown + ' of ' + total + ' ' + plural(total, 'replay') + '.';
    const clear = $('#replay-clear'); if (clear) clear.hidden = !(ui.replay.q || ui.replay.course !== 'all' || ui.replay.sort !== 'recent');
  };
  search.addEventListener('input', update); course.addEventListener('change', update); sort.addEventListener('change', update);
  filterUpdaters.replay = update; update();
}
function clearReplayFilters() {
  ui.replay.q = ''; ui.replay.course = 'all'; ui.replay.sort = 'recent';
  const s = $('#replay-search'), c = $('#replay-course'), so = $('#replay-sort');
  if (s) s.value = ''; if (c) c.value = 'all'; if (so) so.value = 'recent';
  if (filterUpdaters.replay) filterUpdaters.replay();
  if (s) s.focus();
}

/* ============================================================
   Writing workspace runtime — text stays in page memory
   ============================================================ */
function saveWritingSelection() {
  if (!writingRuntime) return;
  const sel = window.getSelection();
  if (sel && sel.rangeCount && writingRuntime.editor.contains(sel.anchorNode)) {
    writingRuntime.range = sel.getRangeAt(0).cloneRange();
  }
}
function syncWritingFromDOM() {
  if (!writingRuntime) return;
  const rt = writingRuntime;
  rt.draft.text = rt.editor.innerText.replace(/\u00a0/g, ' ');
  const titleEl = $('#writing-title');
  if (titleEl) rt.draft.title = titleEl.value;
  rt.words = countWords(rt.draft.text);
}
function setWritingError(message) {
  const wrap = $('#writing-error-wrap'), p = $('#writing-error'), editor = $('#writing-editor');
  if (!wrap || !p || !editor) return;
  if (message) {
    wrap.hidden = false;
    const span = p.querySelector('span:last-child');
    if (span) span.textContent = message;
    editor.classList.add('is-invalid');
    editor.setAttribute('aria-invalid', 'true');
    editor.setAttribute('aria-describedby', 'writing-error writing-editor-help');
  } else {
    wrap.hidden = true;
    editor.classList.remove('is-invalid');
    editor.removeAttribute('aria-invalid');
    editor.setAttribute('aria-describedby', 'writing-editor-help');
  }
}
function updateWritingDerived() {
  if (!writingRuntime) return;
  const rt = writingRuntime;
  const words = rt.words;
  const countEl = $('#writing-count');
  if (countEl) countEl.textContent = words + ' ' + plural(words, 'word');
  const sigBody = $('#signal-body');
  if (sigBody) sigBody.innerHTML = signalBodyHTML(computeSignal(rt.draft));
  if (words >= 40) setWritingError(null);
}
function scheduleWordAnnouncement(words) {
  if (!writingRuntime) return;
  const rt = writingRuntime;
  clearTimeout(rt.announceTimer);
  rt.announceTimer = setTimeout(() => {
    if (!writingRuntime || writingRuntime !== rt) return;
    if (words !== rt.lastAnnounced) {
      rt.lastAnnounced = words;
      announce(words + ' ' + plural(words, 'word') + '.');
    }
  }, 800);
}
function writingHandleInput() {
  if (!writingRuntime) return;
  const rt = writingRuntime, t = rt.draft.tracker;
  const editorText = rt.editor.innerText.replace(/\u00a0/g, ' ');
  const newWords = countWords(editorText);
  const delta = newWords - rt.words;
  rt.draft.text = editorText;
  const titleEl = $('#writing-title');
  if (titleEl) rt.draft.title = titleEl.value;
  if (!rt.pasteInProgress && !rt.skipTrack) {
    const now = Date.now();
    if (t.lastInputAt) t.activeMs = (t.activeMs || 0) + Math.min(now - t.lastInputAt, 5000);
    t.lastInputAt = now;
    if (delta > 0) t.typedWords = (t.typedWords || 0) + delta;
    else if (delta < 0) t.deletions = (t.deletions || 0) + Math.abs(delta);
  }
  rt.words = newWords;
  updateWritingDerived();
  saveWritingSelection();
  scheduleWordAnnouncement(newWords);
}
function writingHandlePaste(e) {
  if (!writingRuntime) return;
  const rt = writingRuntime;
  const text = (e.clipboardData || window.clipboardData).getData('text/plain');
  if (!text) { e.preventDefault(); return; }
  e.preventDefault();
  const before = rt.words;
  rt.editor.focus();
  rt.pasteInProgress = true;
  let inserted = false;
  try { inserted = document.execCommand('insertText', false, text); } catch (err) { inserted = false; }
  rt.pasteInProgress = false;
  if (!inserted) {
    const sel = window.getSelection();
    if (sel && sel.rangeCount) { const r = sel.getRangeAt(0); r.deleteContents(); r.insertNode(document.createTextNode(text)); r.collapse(false); }
  }
  const after = countWords(rt.editor.innerText);
  const added = Math.max(0, after - before);
  if (added > 0) rt.draft.tracker.pastedWords = (rt.draft.tracker.pastedWords || 0) + added;
  rt.draft.tracker.lastInputAt = Date.now();
  syncWritingFromDOM();
  updateWritingDerived();
  scheduleWordAnnouncement(rt.words);
  saveWritingSelection();
}
function writingHandleCopy() {
  if (!writingRuntime) return;
  writingRuntime.draft.tracker.copyCount = (writingRuntime.draft.tracker.copyCount || 0) + 1;
  updateWritingDerived();
}
function writingFormat(cmd) {
  if (!writingRuntime) return;
  const rt = writingRuntime;
  rt.editor.focus();
  if (rt.range) {
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(rt.range);
  }
  rt.skipTrack = true;
  try {
    if (cmd === 'formatBlock') document.execCommand('formatBlock', false, 'h2');
    else document.execCommand(cmd, false, null);
  } catch (err) { /* formatting is best effort; text is unchanged */ }
  rt.skipTrack = false;
  syncWritingFromDOM();
  updateWritingDerived();
  saveWritingSelection();
}
function saveWritingDraft() {
  if (!writingRuntime) return;
  syncWritingFromDOM();
  const rt = writingRuntime;
  const words = rt.words;
  const at = new Date().toISOString();
  rt.draft.timeline.push({ words: words, at: at });
  const tl = $('#writing-timeline'); if (tl) tl.innerHTML = writingTimelineHTML(rt.draft);
  const saved = $('#writing-saved'); if (saved) saved.textContent = 'Last saved draft: ' + words + ' ' + plural(words, 'word') + ' at ' + fmtShort(at);
  showToast('Draft saved.');
}
function setupWritingPage() {
  const editor = $('#writing-editor');
  if (!editor) { writingRuntime = null; return; }
  const draft = ensureDraft(state.session.userId, ui.writing.assignmentId);
  editor.textContent = draft.text;
  const initialWords = countWords(editor.innerText);
  writingRuntime = {
    editor: editor, draft: draft, words: initialWords, lastAnnounced: initialWords,
    range: null, pasteInProgress: false, skipTrack: false, announceTimer: null
  };
  editor.addEventListener('input', writingHandleInput);
  editor.addEventListener('paste', writingHandlePaste);
  editor.addEventListener('copy', writingHandleCopy);
  editor.addEventListener('keyup', saveWritingSelection);
  editor.addEventListener('mouseup', saveWritingSelection);
  const title = $('#writing-title');
  if (title) title.addEventListener('input', () => { draft.title = title.value; });
  if (isSelectedTermPast()) {
    editor.setAttribute('contenteditable', 'false');
    editor.setAttribute('aria-readonly', 'true');
    if (title) title.disabled = true;
  }
  const sel = $('#writing-assignment');
  if (sel) sel.addEventListener('change', () => {
    syncWritingFromDOM();
    ui.writing.assignmentId = sel.value;
    if (getRoutePath().startsWith('/assignments/')) { location.hash = '#/assignments/' + sel.value; return; }
    renderRoute({ focusMain: false });
    setTimeout(() => { const ed = $('#writing-editor'); if (ed) ed.focus({ preventScroll: true }); }, 0);
  });
  const tb = $('.editor-toolbar');
  if (tb) tb.addEventListener('mousedown', (ev) => { if (ev.target.closest('button')) ev.preventDefault(); });
}

/* ============================================================
   Replay player runtime
   ============================================================ */
function stopPlayerTimer() {
  if (player.timer) { clearInterval(player.timer); player.timer = null; }
  player.playing = false;
}
function setTypingStatus(on) {
  const status = $('#replay-typing-status');
  if (status) status.hidden = !on;
  const area = $('#replay-instructor-code');
  if (area) area.classList.toggle('is-typing', !!on);
}
function stopTypingTimer() {
  if (player.typingTimer) { clearInterval(player.typingTimer); player.typingTimer = null; }
  setTypingStatus(false);
}
function replayReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function playerSession() { return player.sessionId ? getReplay(player.sessionId) : null; }
function syncReplayFileUI(pane) {
  const s = playerSession(); if (!s) return;
  const files = replayProjectFiles(s);
  const isStudent = pane === 'student';
  const open = isStudent ? player.studentOpen : player.instructorOpen;
  const active = isStudent ? player.studentActive : player.instructorActive;
  const explorer = $('#replay-' + pane + '-explorer');
  if (explorer) explorer.innerHTML = replayExplorerHTML(pane, files, active);
  const tabs = $('#replay-' + pane + '-tabs');
  if (tabs) tabs.innerHTML = replayFileTabsHTML(pane, files, open, active);
  const label = $('#replay-' + pane + '-current');
  if (label) label.innerHTML = replayFileLabelHTML(files, active);
  const area = $('#replay-' + pane + '-code');
  if (!area) return;
  const file = files.find(f => f.name === active);
  const code = file ? (isStudent ? (player.studentFiles[file.name] || '') : (player.instructorFiles[file.name] != null ? player.instructorFiles[file.name] : file.code)) : '';
  if (area.value !== code) area.value = code;
  if (isStudent) {
    area.readOnly = !file;
    area.placeholder = file ? 'Write your own code here, then run it.' : 'Open a file from the explorer.';
  } else {
    area.readOnly = !!player.playing || !file;
    area.placeholder = file ? '' : 'Open a file from the explorer.';
  }
}
function resetInstructorFilesToRecorded(session) {
  player.instructorFiles = {};
  replayProjectFiles(session).forEach(f => { player.instructorFiles[f.name] = f.code; });
}
function openReplayFile(pane, name) {
  const s = playerSession(); if (!s) return;
  const files = replayProjectFiles(s);
  const file = files.find(f => f.name === name); if (!file) return;
  if (pane === 'student') {
    if (!player.studentOpen.includes(name)) player.studentOpen.push(name);
    player.studentActive = name;
    syncReplayFileUI('student');
  } else {
    if (!player.instructorOpen.includes(name)) player.instructorOpen.push(name);
    player.instructorActive = name;
    syncReplayFileUI('instructor');
  }
  announce(name + ' opened.');
}
function closeReplayFile(pane, name) {
  const s = playerSession(); if (!s) return;
  if (pane === 'student') {
    const idx = player.studentOpen.indexOf(name); if (idx === -1) return;
    player.studentOpen.splice(idx, 1);
    if (player.studentActive === name) player.studentActive = player.studentOpen[idx] || player.studentOpen[idx - 1] || '';
    syncReplayFileUI('student');
  } else {
    const idx = player.instructorOpen.indexOf(name); if (idx === -1) return;
    player.instructorOpen.splice(idx, 1);
    if (player.instructorActive === name) player.instructorActive = player.instructorOpen[idx] || player.instructorOpen[idx - 1] || '';
    syncReplayFileUI('instructor');
  }
  announce(name + ' closed.');
}
function typeInstructorCode(target) {
  stopTypingTimer();
  const s = playerSession();
  const area = $('#replay-instructor-code');
  if (!area) return;
  const stepFile = s ? replayStepFile(s, player.step) : null;
  const fileName = stepFile ? stepFile.name : player.instructorActive;
  const code = String(target == null ? '' : target);
  const apply = (val) => {
    if (fileName) player.instructorFiles[fileName] = val;
    if (player.instructorActive === fileName) area.value = val;
  };
  if (replayReducedMotion()) { apply(code); return; }
  apply('');
  area.scrollTop = 0;
  setTypingStatus(true);
  const total = code.length;
  const charsPerTick = Math.max(1, Math.ceil(total / 85));
  let i = 0, pause = 0;
  player.typingTimer = setInterval(() => {
    if (!area.isConnected) { stopTypingTimer(); return; }
    if (pause > 0) { pause -= 1; return; }
    const next = code.slice(i, i + charsPerTick);
    i = Math.min(total, i + charsPerTick);
    const val = code.slice(0, i);
    if (fileName) player.instructorFiles[fileName] = val;
    if (player.instructorActive === fileName) { area.value = val; area.scrollTop = area.scrollHeight; }
    if (next.indexOf('\n') !== -1) pause = 3;
    if (i >= total) stopTypingTimer();
  }, 22);
}
function resetInstructorToRecorded(showNotice) {
  const s = playerSession();
  if (!s) return;
  stopTypingTimer();
  resetInstructorFilesToRecorded(s);
  const stepFile = replayStepFile(s, player.step);
  if (stepFile) {
    if (!player.instructorOpen.includes(stepFile.name)) player.instructorOpen.push(stepFile.name);
    player.instructorActive = stepFile.name;
  }
  player.instructorEdits = false;
  const notice = $('#replay-reset-notice');
  if (notice) notice.hidden = !showNotice;
  syncReplayFileUI('instructor');
}
function syncReplayPane() {
  const panes = $('#replay-panes');
  if (!panes) return;
  panes.dataset.active = player.pane;
  $$('.replay-pane-tab').forEach(btn => {
    const on = btn.dataset.pane === player.pane;
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
    btn.tabIndex = on ? 0 : -1;
  });
}
function simulateReplayRun(code) {
  const logs = [];
  const src = String(code || '');
  const patterns = [
    /console\.log\((['"`])((?:\\.|(?!\1).)*)\1\)/g,
    /\bprint\((['"])((?:\\.|(?!\1).)*)\1\)/g,
    /System\.out\.println\((['"])((?:\\.|(?!\1).)*)\1\)/g
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(src))) logs.push(m[2].replace(/\\(['"`])/g, '$1'));
  }
  if (!logs.length) return { output: 'Run complete.\nNo console output was found.', preview: 'Run complete.' };
  return { output: logs.join('\n') + '\nRun complete.', preview: logs[0] };
}
function replayFormatCode(code, fileName) {
  const ext = String(fileName || '').toLowerCase().split('.').pop();
  const src = String(code == null ? '' : code).replace(/\r\n?/g, '\n');
  if (ext === 'md' || ext === 'py') return src.replace(/[ \t]+$/gm, '');
  const html = ext === 'html' || ext === 'htm';
  let depth = 0;
  return src.split('\n').map(raw => {
    const text = raw.trim();
    if (!text) return '';
    if (html) {
      const startsClose = /^<\//.test(text);
      if (startsClose) depth = Math.max(0, depth - 1);
      const line = '  '.repeat(depth) + text;
      const opens = (text.match(/<[a-zA-Z][a-zA-Z0-9-]*(\s[^>]*)?>/g) || []).filter(t => !/\/>$/.test(t) && !/^<(br|hr|img|input|meta|link)\b/i.test(t));
      const closes = (text.match(/<\/[a-zA-Z][a-zA-Z0-9-]*\s*>/g) || []).length - (startsClose ? 1 : 0);
      depth = Math.max(0, depth + opens.length - Math.max(0, closes));
      return line;
    }
    const startsClose = /^[}\])]/.test(text);
    if (startsClose) depth = Math.max(0, depth - 1);
    const extra = /^[.?+:}]/.test(text) && !startsClose ? 1 : 0;
    const line = '  '.repeat(depth + extra) + text;
    let net = 0;
    for (const ch of text) {
      if (ch === '{' || ch === '[' || ch === '(') net += 1;
      else if (ch === '}' || ch === ']' || ch === ')') net -= 1;
    }
    depth = Math.max(0, depth + net + (startsClose ? 1 : 0));
    return line;
  }).join('\n');
}
function formatReplayPane(pane) {
  const isInstructor = pane === 'instructor';
  const area = $(isInstructor ? '#replay-instructor-code' : '#replay-student-code');
  if (!area) return;
  const active = isInstructor ? player.instructorActive : player.studentActive;
  if (!active) { showToast('Open a file to format.'); return; }
  const formatted = replayFormatCode(area.value, active);
  area.value = formatted;
  if (isInstructor) player.instructorFiles[active] = formatted;
  else player.studentFiles[active] = formatted;
  showToast('Code formatted.');
  announce((isInstructor ? 'Instructor' : 'Your') + ' code formatted.');
}
function runReplayPane(pane) {
  const isInstructor = pane === 'instructor';
  const area = $(isInstructor ? '#replay-instructor-code' : '#replay-student-code');
  const out = $(isInstructor ? '#replay-instructor-console' : '#replay-student-console');
  const viewer = $(isInstructor ? '#replay-instructor-viewer' : '#replay-student-viewer');
  if (!area) return;
  const active = isInstructor ? player.instructorActive : player.studentActive;
  const code = active ? (isInstructor ? player.instructorFiles[active] : player.studentFiles[active]) : area.value;
  const res = simulateReplayRun(code == null ? area.value : code);
  if (out) out.textContent = res.output;
  if (viewer) viewer.innerHTML = '<p class="small secondary">Preview</p><p class="mt-1">' + esc(res.preview) + '</p>';
  announce((isInstructor ? 'Instructor' : 'Student') + ' run complete.');
}
function copyInstructorToStudent() {
  const fileName = player.instructorActive;
  if (!fileName) return;
  const code = player.instructorFiles[fileName] != null ? player.instructorFiles[fileName] : '';
  player.studentFiles[fileName] = code;
  if (!player.studentOpen.includes(fileName)) player.studentOpen.push(fileName);
  player.studentActive = fileName;
  syncReplayFileUI('student');
  showToast('Instructor\'s code copied to my editor.');
  announce('Instructor code copied to my editor.');
}
function playerSaveStatus(session) {
  const consent = !!state.settings.replayConsent;
  if (!consent) return 'Progress saving is off. Progress will reset when you leave.';
  if (player.step > 0 || savedReplayStep(session.id) >= 0) return 'Progress saved at section ' + (player.step + 1) + ' of ' + session.steps.length + '.';
  return 'Progress not saved yet.';
}
function updateReplayPlayerUI(opts) {
  const o = opts || {};
  const s = playerSession();
  if (!s) return;
  const n = s.steps.length;
  const total = replayTotalSeconds(s);
  player.time = clamp(player.time, 0, total);
  player.step = clamp(replayStepAt(s, player.time), 0, n - 1);
  const step = player.step;
  const time = player.time;
  const cur = s.steps[step];
  const pct = total ? (time / total) * 100 : 0;
  const timeText = fmtTimestamp(time) + ' / ' + fmtTimestamp(total);
  const timeDisplay = $('#replay-time-display');
  if (timeDisplay) timeDisplay.textContent = timeText;
  const progress = $('#replay-progress');
  if (progress) {
    progress.setAttribute('aria-valuenow', String(Math.floor(time)));
    progress.setAttribute('aria-valuetext', fmtTimestamp(time) + ', section ' + (step + 1) + ' of ' + n + ': ' + cur.title);
  }
  const fill = $('#replay-progress-fill'); if (fill) fill.style.width = pct + '%';
  const thumb = $('#replay-progress-thumb'); if (thumb) thumb.style.left = pct + '%';
  const range = $('#replay-range');
  if (range) {
    range.value = String(Math.floor(time));
    range.setAttribute('aria-valuetext', fmtTimestamp(time) + ', section ' + (step + 1) + ' of ' + n + ': ' + cur.title);
  }
  const instArea = $('#replay-instructor-code');
  if (instArea) {
    if (player.renderedStep !== step) {
      player.renderedStep = step;
      player.instructorEdits = false;
      const notice = $('#replay-reset-notice'); if (notice) notice.hidden = true;
      resetInstructorFilesToRecorded(s);
      const stepFile = replayStepFile(s, step);
      if (stepFile) {
        if (!player.instructorOpen.includes(stepFile.name)) player.instructorOpen.push(stepFile.name);
        player.instructorActive = stepFile.name;
      }
      syncReplayFileUI('instructor');
      if (player.playing) typeInstructorCode(cur.code);
      else { stopTypingTimer(); }
    }
    instArea.readOnly = !!player.playing || !player.instructorActive;
  }
  $$('.tick').forEach((tick, i) => {
    tick.classList.toggle('is-complete', i < step);
    tick.classList.toggle('is-current', i === step);
    if (i === step) tick.setAttribute('aria-current', 'step'); else tick.removeAttribute('aria-current');
  });
  const playBtn = $('#replay-play');
  if (playBtn) {
    const playLabel = player.playing ? 'Pause replay' : 'Play replay';
    playBtn.innerHTML = icon(player.playing ? 'pause' : 'play');
    playBtn.setAttribute('aria-label', playLabel);
    playBtn.setAttribute('title', playLabel);
  }
  const rewind = $('#replay-rewind'), forward = $('#replay-forward');
  if (rewind) rewind.disabled = time <= 0;
  if (forward) forward.disabled = time >= total;
  const consent = !!state.settings.replayConsent;
  const status = $('#replay-save-status');
  if (o.save && consent) {
    if (!state.replayProgress[state.session.userId]) state.replayProgress[state.session.userId] = {};
    state.replayProgress[state.session.userId][s.id] = step;
  }
  if (status) status.textContent = playerSaveStatus(s);
  if (o.announceChange) {
    let msg = 'Section ' + (step + 1) + ' of ' + n + ' at ' + fmtTimestamp(time) + ': ' + cur.title + '.';
    if (o.save && consent) msg += ' Replay progress saved at section ' + (step + 1) + ' of ' + n + '.';
    else if (o.save && !consent) msg += ' Progress saving is off.';
    announce(msg);
  }
}
function setupReplayPlayer(sessionId, stepIndex) {
  stopPlayerTimer();
  stopTypingTimer();
  const s = getReplay(sessionId);
  if (!s) { player.sessionId = null; return; }
  const files = replayProjectFiles(s);
  const stepFile = replayStepFile(s, clamp(stepIndex, 0, s.steps.length - 1));
  if (player.sessionId !== sessionId) {
    player.studentFiles = {};
    player.studentOpen = [];
    player.studentActive = '';
    player.instructorFiles = {};
    player.instructorOpen = [];
    player.instructorActive = '';
    player.pane = 'student';
  }
  player.sessionId = sessionId;
  player.step = clamp(stepIndex, 0, s.steps.length - 1);
  player.time = replayStepStart(s, player.step);
  player.playing = false;
  player.renderedStep = -1;
  player.instructorEdits = false;
  if (!player.studentOpen.length) player.studentOpen = [stepFile.name];
  if (!player.studentActive || !files.some(f => f.name === player.studentActive)) player.studentActive = player.studentOpen[0] || stepFile.name;
  if (!player.instructorOpen.length) player.instructorOpen = [stepFile.name];
  if (!player.instructorActive || !files.some(f => f.name === player.instructorActive)) player.instructorActive = player.instructorOpen[0] || stepFile.name;
  resetInstructorFilesToRecorded(s);
  syncReplayFileUI('student');
  syncReplayFileUI('instructor');
  const studentArea = $('#replay-student-code');
  if (studentArea) {
    studentArea.addEventListener('input', () => {
      if (!player.studentActive) return;
      player.studentFiles[player.studentActive] = studentArea.value;
    });
  }
  const instArea = $('#replay-instructor-code');
  if (instArea) instArea.addEventListener('input', () => {
    if (!player.instructorActive) return;
    player.instructorFiles[player.instructorActive] = instArea.value;
    player.instructorEdits = true;
  });
  const tabs = $('.replay-pane-tabs');
  if (tabs) tabs.addEventListener('keydown', (e) => {
    let next = null;
    if (e.key === 'ArrowLeft' || e.key === 'Home') next = 'student';
    else if (e.key === 'ArrowRight' || e.key === 'End') next = 'instructor';
    if (!next) return;
    e.preventDefault();
    player.pane = next;
    syncReplayPane();
    const tab = $('#pane-tab-' + next);
    if (tab) tab.focus();
  });
  syncReplayPane();
  updateReplayPlayerUI({ save: false, announceChange: false });
  const range = $('#replay-range');
  if (range) {
    range.addEventListener('input', () => { playerSeek(parseFloat(range.value), false); });
    range.addEventListener('change', () => {
      const cur = playerSession(); if (!cur) return;
      const idx = replayStepAt(cur, player.time);
      announce(fmtTimestamp(player.time) + ', section ' + (idx + 1) + ' of ' + cur.steps.length + ': ' + cur.steps[idx].title + '.');
    });
  }
}
function playerGoTo(index) {
  const s = playerSession(); if (!s) return;
  playerSeek(replayStepStart(s, clamp(index, 0, s.steps.length - 1)), true);
}
function playerSeek(seconds, announceChange) {
  const s = playerSession(); if (!s) return;
  const total = replayTotalSeconds(s);
  player.time = clamp(seconds, 0, total);
  player.step = replayStepAt(s, player.time);
  player.renderedStep = -1;
  player.instructorEdits = false;
  updateReplayPlayerUI({ save: true, announceChange: announceChange !== false });
}
function playerToggle() {
  const s = playerSession(); if (!s) return;
  const instArea = $('#replay-instructor-code');
  if (player.playing) {
    stopPlayerTimer();
    stopTypingTimer();
    const stepFile = replayStepFile(s, player.step);
    if (stepFile) player.instructorFiles[stepFile.name] = s.steps[player.step].code;
    if (instArea) instArea.readOnly = false;
    player.instructorEdits = false;
    syncReplayFileUI('instructor');
    updateReplayPlayerUI({ save: true, announceChange: false });
    announce('Replay paused at ' + fmtTimestamp(player.time) + '.');
    return;
  }
  const total = replayTotalSeconds(s);
  if (player.time >= total) player.time = 0;
  player.step = replayStepAt(s, player.time);
  resetInstructorToRecorded(true);
  player.renderedStep = player.step;
  player.playing = true;
  if (instArea) instArea.readOnly = true;
  typeInstructorCode(s.steps[player.step].code);
  updateReplayPlayerUI({ save: true, announceChange: false });
  announce('Replay playing from ' + fmtTimestamp(player.time) + '.');
  player.lastTick = Date.now();
  player.timer = setInterval(() => {
    if (!player.playing) return;
    const cur = playerSession();
    if (!cur) { stopPlayerTimer(); return; }
    const now = Date.now();
    const delta = Math.min(1, (now - (player.lastTick || now)) / 1000);
    player.lastTick = now;
    const max = replayTotalSeconds(cur);
    const prevStep = player.step;
    player.time = Math.min(max, player.time + delta);
    const nextStep = replayStepAt(cur, player.time);
    if (nextStep !== prevStep) {
      player.step = nextStep;
      player.renderedStep = -1;
      updateReplayPlayerUI({ save: true, announceChange: true });
    } else {
      updateReplayPlayerUI({ save: false, announceChange: false });
    }
    if (player.time >= max) {
      stopPlayerTimer();
      stopTypingTimer();
      const endFile = replayStepFile(cur, player.step);
      if (endFile) player.instructorFiles[endFile.name] = cur.steps[player.step].code;
      if (instArea) instArea.readOnly = false;
      syncReplayFileUI('instructor');
      player.renderedStep = player.step;
      updateReplayPlayerUI({ save: true, announceChange: true });
    }
  }, 250);
}
function playerSaveCodeCopy() {
  const s = playerSession();
  if (!s) return;
  const cur = s.steps[player.step];
  const name = s.id + '-section-' + (player.step + 1) + '.txt';
  downloadFile(name, cur.code, 'text/plain;charset=utf-8');
  showToast('Code copy saved.');
}

/* ============================================================
   Lab helpers
   ============================================================ */
function rerenderFocus(selector) {
  renderRoute({ focusMain: false });
  setTimeout(() => { const el = $(selector); if (el && !el.disabled) el.focus({ preventScroll: true }); }, 0);
}

/* ============================================================
   Action handlers — navigation, filters, writing, replay, lab, exports
   ============================================================ */
Object.assign(actions, {
  'toggle-password': (el) => {
    const input = $('#signin-password');
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    el.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    el.setAttribute('aria-pressed', show ? 'true' : 'false');
    el.innerHTML = icon(show ? 'eye-off' : 'eye', 'icon-sm');
  },
  'demo-signin': (el) => { signInAs(el.dataset.email, 'demo1234'); },
  'signout': () => {
    closePopover({ restoreFocus: false });
    if (drawerOpen) closeDrawer({ restoreFocus: false });
    stopPlayerTimer();
    state.session = null;
    persistState();
    if (location.hash === '#/' || location.hash === '') renderRoute({ focusMain: true });
    else location.hash = '#/';
    showToast('Signed out.');
  },
  'course-clear-filters': clearCoursesFilters,
  'students-clear-filters': clearStudentsFilters,
  'assignment-clear-filters': clearAssignmentsFilters,
  'assignment-tab': (el) => {
    ui.assignments.tab = el.dataset.tab;
    if (filterUpdaters.assignments) filterUpdaters.assignments();
    const tab = $('#assignment-tab-' + currentAssignmentTab());
    if (tab) tab.focus({ preventScroll: true });
  },
  'integrity-clear-filters': clearIntegrityFilters,
  'users-clear-filters': clearUsersFilters,
  'audit-clear-filters': clearAuditFilters,
  'sessions-clear-filters': clearSessionsFilters,
  'replay-clear-filters': clearReplayFilters,
  'writing-format': (el) => writingFormat(el.dataset.cmd),
  'writing-save': () => saveWritingDraft(),
  'writing-submit': () => submitWriting(),
  'writing-preview': () => openDraftPreview(),
  'lab-run': () => {
    const p = labProject();
    labRunAt = new Date().toISOString();
    ui.lab.tab = 'Output';
    showToast('Project run.');
    rerenderFocus('[data-action="lab-run"]');
    announce('Run complete. ' + p.checklist.length + ' of ' + p.checklist.length + ' checks passed.');
  },
  'lab-workspace-tab': (el) => {
    ui.lab.workspace = el.dataset.tab === 'files' ? 'files' : 'editor';
    selectWorkspaceTab('.lab-workspace-tabs', ui.lab.workspace);
  },
  'lab-tab': (el) => {
    ui.lab.tab = el.dataset.tab;
    rerenderFocus('#lab-tab-' + ui.lab.tab);
  },
  'lab-file': (el) => {
    ui.lab.file = el.dataset.name;
    const scope = ui.lab.workspace === 'files' ? '#lab-ws-panel-files ' : '#lab-ws-panel-editor ';
    rerenderFocus(scope + '.lab-file[data-name="' + ui.lab.file + '"]');
  },
  'lab-view': (el) => {
    ui.lab.view = el.dataset.view;
    rerenderFocus('[data-action="lab-view"][data-view="' + ui.lab.view + '"]');
  },
  'lab-preview-action': (el) => {
    const frame = el.closest('.preview-frame');
    if (frame) {
      const body = frame.querySelector('p.mt-3');
      if (body) body.textContent = 'The preview updated.';
    }
    showToast('Preview updated.');
  },
  'open-replay': (el) => { go('/replay/' + el.dataset.id); },
  'replay-rewind': () => playerSeek(player.time - 10, true),
  'replay-forward': () => playerSeek(player.time + 10, true),
  'replay-toggle': () => playerToggle(),
  'replay-step': (el) => playerGoTo(parseInt(el.dataset.step, 10)),
  'replay-open-file': (el) => openReplayFile(el.dataset.pane === 'instructor' ? 'instructor' : 'student', el.dataset.name),
  'replay-close-file': (el) => closeReplayFile(el.dataset.pane === 'instructor' ? 'instructor' : 'student', el.dataset.name),
  'replay-save-code': () => playerSaveCodeCopy(),
  'replay-pane': (el) => { player.pane = el.dataset.pane === 'instructor' ? 'instructor' : 'student'; syncReplayPane(); const tab = $('#pane-tab-' + player.pane); if (tab) tab.focus(); },
  'replay-format': (el) => formatReplayPane(el.dataset.pane === 'instructor' ? 'instructor' : 'student'),
  'replay-run': (el) => runReplayPane(el.dataset.pane),
  'replay-copy': () => copyInstructorToStudent(),
  'export-audit': () => {
    const rows = filteredAudit();
    if (!rows.length) { showToast('No audit events match these filters. Clear the filters to export.', { tone: 'info' }); return; }
    const csv = [['Event ID', 'Time', 'Academic year', 'Semester', 'Actor', 'Role', 'Action area', 'Action', 'Target', 'Details']].concat(rows.map(e => {
      const t = termById(e.termId) || selectedTerm();
      return [e.id, fmtDateTime(e.at), t ? t.academicYear : '', t ? t.semester : '', e.actor, e.role, e.category, e.action, e.target, e.detail];
    }));
    downloadFile('provenance-audit-log.csv', toCSV(csv), 'text/csv;charset=utf-8');
    showToast('Audit CSV exported.');
  },
  'export-reports': () => {
    const rows = assignmentsForCurrentUser().slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
    const myCases = casesForCurrentRole();
    const csv = [['Assignment', 'Type', 'Course', 'Section', 'Academic year', 'Semester', 'Due', 'Submitted', 'Roster', 'Advisory cases', 'Follow-up required']].concat(rows.map(a => {
      const t = termById(a.termId) || selectedTerm();
      return [a.title, a.type || 'Essay', assignmentCourseCodes(a), assignmentSectionLabels(a), t ? t.academicYear : '', t ? t.semester : '', fmtDue(a.dueAt), (a.submissions || []).length, assignmentRosterCount(a), state.cases.filter(x => x.assignmentId === a.id).length, myCases.filter(x => x.assignmentId === a.id && x.state === 'Follow-up required').length];
    }));
    downloadFile('provenance-report-summary.csv', toCSV(csv), 'text/csv;charset=utf-8');
    showToast('Report CSV exported.');
  },
  'search-choose': (el) => {
    const idx = parseInt(el.dataset.index, 10);
    chooseSearchResult(idx);
  },
  'retry-page': () => { renderRoute({ focusMain: true }); },
  'save-retention': () => {
    const sel = $('#setting-retention');
    if (!sel) return;
    state.settings.retention = sel.value;
    persistState();
    if (storageBlocked) updateSettingsStorageDisplay();
    showToast(storageMessage('Retention setting saved.'));
  },
  'open-role-settings': () => { closePopover({ restoreFocus: false }); openRoleSettingsDialog(); },
  'open-role-permissions': () => { openRoleSettingsDialog(); },
  'open-about-demo': () => { closePopover({ restoreFocus: false }); openAboutDemoDialog(); }
});

let labRunAt = null;
