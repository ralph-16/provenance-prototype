/* ============================================================
   Coding lab (PG-06) — standard layout
   ============================================================ */
function labProject() {
  return state.projects.find(p => p.id === ui.lab.projectId) || state.projects[0];
}
function labFile(project) {
  return project.files.find(f => f.name === ui.lab.file) || project.files[0];
}
function codeViewHTML(code, extraClass) {
  const lines = String(code == null ? '' : code).split('\n');
  return '<div class="code-view ' + (extraClass || '') + '">' + lines.map((line, i) =>
    '<div class="code-line"><span class="line-no" aria-hidden="true">' + (i + 1) + '</span><span>' + (esc(line) || ' ') + '</span></div>'
  ).join('') + '</div>';
}
function projectFilePreviewHTML(file, folder) {
  if (!file) return '<p class="small secondary">No file selected.</p>';
  return '<div class="project-file-head"><p class="small secondary">' + esc(folder || 'Project folder') + ' / ' + esc(file.name) + '</p><span class="small secondary">Read-only</span></div>' + codeViewHTML(file.code);
}
function projectFolderHTML(files, selectedName, opts) {
  const o = opts || {};
  const current = files.find(f => f.name === selectedName) || files[0];
  const folder = files.length && files[0].folder ? files[0].folder : (o.folder || 'Project folder');
  return '<div class="card-head"><div><p class="label secondary">Project folder</p><h2 class="card-title mt-1">' + esc(folder) + '</h2><p class="small secondary mt-1">' + files.length + ' ' + plural(files.length, 'file') + ' · read-only</p></div>' + chip('Read-only', 'chip-neutral', 'lock') + '</div>' +
    '<div class="project-folder-grid">' +
      '<div class="project-files" role="group" aria-label="Project files">' + files.map(f => '<button type="button" class="lab-file" data-action="' + o.action + '" data-name="' + esc(f.name) + '"' + (current && f.name === current.name ? ' aria-current="true"' : '') + '>' + icon('file-text', 'icon-sm') + esc(f.name) + '</button>').join('') + '</div>' +
      '<div class="project-file-preview" id="' + esc(o.previewId) + '">' + projectFilePreviewHTML(current, folder) + '</div>' +
    '</div>';
}
function codingPage(withBack) {
  const p = labProject(); const f = labFile(p);
  const tab = ui.lab.tab || 'Output';
  const workspace = ui.lab.workspace === 'files' ? 'files' : 'editor';
  const output = tab === 'Output' ? p.output : (tab === 'Terminal' ? 'No commands typed. Use Run project to run the project.' : 'No problems found.');
  const heading = pageHeading('Coding lab', 'Open a small project, read the code, run the project and compare the desktop and phone previews.', withBack ? assignmentBackHTML() : '', 'coding-title');
  const rail = '<aside class="lab-rail">' +
    '<section class="card"><div class="field"><label for="lab-project">Project</label><select class="select" id="lab-project">' + state.projects.map(x => '<option value="' + esc(x.id) + '"' + (x.id === p.id ? ' selected' : '') + '>' + esc(x.name) + '</option>').join('') + '</select></div>' +
      '<div class="card-head mt-4"><h2 class="card-title">Files</h2><span class="small secondary">' + esc(p.courseCode) + '</span></div>' +
      '<div class="lab-files" role="group" aria-label="Project files">' + p.files.map(x => '<button type="button" class="lab-file" data-action="lab-file" data-name="' + esc(x.name) + '"' + (x.name === f.name ? ' aria-current="true"' : '') + '>' + icon('file-text', 'icon-sm') + esc(x.name) + '</button>').join('') + '</div>' +
      '<hr class="divider-line">' +
      '<button type="button" class="btn btn-secondary btn-sm" disabled aria-describedby="lab-edit-why">Insert snippet</button>' +
      '<p class="small secondary mt-2" id="lab-edit-why">Snippet insertion is off because this editor is read-only.</p>' +
    '</section>' +
    '<section class="card"><div class="card-head"><h2 class="card-title">Task brief</h2></div><p class="secondary">' + esc(p.brief) + '</p>' +
      '<ul class="checklist mt-3">' + p.checklist.map(item => '<li class="is-done">' + icon('check', 'icon-sm') + '<span>' + esc(item) + '</span></li>').join('') + '</ul>' +
    '</section>' +
  '</aside>';
  const editor = '<section class="lab-center">' +
    '<div class="lab-editor">' +
      '<div class="lab-editor-head"><div><p class="small" style="color:var(--color-panel-muted)">' + esc(p.name) + ' / ' + esc(f.name) + '</p><p class="small lab-editor-note">' + icon('lock', 'icon-sm') + 'Read-only project file</p></div>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="lab-run">' + icon('play', 'icon-sm') + 'Run project</button></div>' +
      codeViewHTML(f.code, 'lab-code-view') +
      '<p class="small lab-editor-note" style="padding:12px 16px">The editor scrolls inside its own box.</p>' +
    '</div>' +
    '<section class="card card-flush">' +
      '<div class="card-pad"><div class="tabs" role="tablist" aria-label="Runner output">' + ['Terminal', 'Output', 'Problems'].map(t => '<button type="button" class="tab" role="tab" id="lab-tab-' + t + '" aria-selected="' + (tab === t ? 'true' : 'false') + '" aria-controls="lab-console" data-action="lab-tab" data-tab="' + t + '">' + t + '</button>').join('') + '</div>' +
      '<div class="console" id="lab-console" role="tabpanel" aria-labelledby="lab-tab-' + esc(tab) + '" tabindex="0"><p class="sr-only">' + esc(tab) + ' output</p><pre class="console-output" id="lab-console-text">' + esc(output) + '</pre></div></div>' +
    '</section>' +
  '</section>';
  const view = ui.lab.view || 'desktop';
  const preview = '<section class="lab-preview-col card" aria-labelledby="lab-preview-heading"><div class="card-head"><div><h2 class="card-title" id="lab-preview-heading">Live preview</h2><p class="small secondary">Desktop and phone views</p></div></div>' +
    '<div class="preview-toolbar"><div class="segmented" role="group" aria-label="Preview size"><button type="button" class="segmented-btn" data-action="lab-view" data-view="desktop" aria-pressed="' + (view === 'desktop' ? 'true' : 'false') + '">Desktop</button><button type="button" class="segmented-btn" data-action="lab-view" data-view="phone" aria-pressed="' + (view === 'phone' ? 'true' : 'false') + '">Phone</button></div><span class="small secondary">' + (view === 'phone' ? 'Phone view' : 'Desktop view') + '</span></div>' +
    '<div class="preview-shell"><div class="preview-frame' + (view === 'phone' ? ' is-phone' : '') + '">' +
      '<p class="label secondary">' + esc(p.previewKicker) + '</p><p class="card-title mt-1">' + esc(p.previewTitle) + '</p><p class="small secondary mt-1">' + esc(p.previewAuthor) + '</p>' +
      '<p class="mt-3">' + esc(p.previewBody) + '</p><button type="button" class="btn btn-secondary btn-sm mt-3" data-action="lab-preview-action">' + esc(p.previewButton) + '</button>' +
    '</div></div>' +
  '</section>';
  const wsTab = (value, label) => '<button type="button" class="tab" role="tab" id="lab-ws-tab-' + value + '" aria-selected="' + (workspace === value ? 'true' : 'false') + '" aria-controls="lab-ws-panel-' + value + '" tabindex="' + (workspace === value ? '0' : '-1') + '" data-action="lab-workspace-tab" data-tab="' + value + '">' + label + '</button>';
  const wsTabs = '<div class="tabs lab-workspace-tabs" role="tablist" aria-label="Coding workspace">' + wsTab('editor', 'Editor') + wsTab('files', 'Project files') + '</div>';
  const editorPanel = '<div id="lab-ws-panel-editor" role="tabpanel" aria-labelledby="lab-ws-tab-editor"' + (workspace === 'editor' ? '' : ' hidden') + '>' +
    '<div class="lab-layout has-preview" id="lab-layout">' + rail + '<div class="lab-center-wrap">' + editor + preview + '</div></div></div>';
  const filesPanel = '<div id="lab-ws-panel-files" role="tabpanel" aria-labelledby="lab-ws-tab-files"' + (workspace === 'files' ? '' : ' hidden') + '>' +
    '<section class="card project-folder-card">' + projectFolderHTML(p.files, f.name, { action: 'lab-file', previewId: 'lab-file-preview', folder: p.name }) + '</section></div>';
  return heading + '<div class="page-stack">' + wsTabs + editorPanel + filesPanel + '</div>';
}

/* ============================================================
   Coding sessions (PG-08) — standard layout
   ============================================================ */
function sessionsPage() {
  const rec = state.recording;
  const action = rec ? '' : '<button type="button" class="btn btn-primary" data-action="recording-start">' + icon('plus', 'icon-sm') + 'Start recording</button>';
  const heading = pageHeading('Coding sessions', 'Record a walkthrough, capture checkpoints and share the session with students in the Replay Library.', action, 'sessions-title');
  const totalCheckpoints = termSessions().reduce((n, s) => n + s.steps.length, 0) + (rec ? rec.checkpoints.length : 0);
  const notified = new Set(); termSessions().forEach(s => { const c = getCourse(s.courseId); (c ? c.roster || [] : []).forEach(id => notified.add(id)); });
  let recCard = '';
  if (rec) {
    const course = getCourse(rec.courseId);
    recCard = '<section class="card" aria-labelledby="recording-heading"><div class="card-head"><div><h2 class="card-title" id="recording-heading">Recording in progress</h2><p class="small secondary">' + esc(rec.title) + ' · ' + esc(course ? course.code + ' · ' + course.title : '') + '</p></div>' + chip('Recording', 'chip-amber', 'activity') + '</div>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-primary" data-action="checkpoint-capture">' + icon('plus', 'icon-sm') + 'Capture checkpoint</button>' +
        '<button type="button" class="btn btn-secondary" data-action="recording-finish">Finish recording</button>' +
        '<button type="button" class="btn btn-danger" data-action="recording-discard-ask">Discard recording</button>' +
      '</div>' +
      '<p class="small secondary mt-3">Project files: ' + ((rec.projectFiles && rec.projectFiles.length) ? esc(rec.projectFiles.map(f => f.name).join(', ')) : 'none uploaded') + '</p>' +
      (rec.checkpoints.length ? '<div class="list-rows mt-4">' + rec.checkpoints.map((cp, i) => '<div class="list-row"><span class="step-number" aria-hidden="true">' + (i + 1) + '</span><div class="row-main"><p class="cell-main">' + esc(cp.title) + '</p><p class="small secondary">' + esc(cp.type) + (cp.note ? ' · ' + esc(cp.note) : '') + '</p></div><div class="row-side">' + chip('Saved', 'chip-neutral', 'check') + '</div></div>').join('') + '</div>'
        : '<div class="empty-state">' + icon('flag') + '<h3 class="card-title">No checkpoints yet</h3><p>Capture a checkpoint to save a step with a title, type, note and code sample.</p></div>') +
    '</section>';
  }
  const courses = coursesForCurrentUser();
  return heading + '<div class="page-stack">' +
    recCard +
    '<div class="kpi-grid">' +
      kpiCard('Recorded sessions', termSessions().length, 'label', 'Available to students in the library', 'monitor') +
      kpiCard('Checkpoints', totalCheckpoints, 'label', 'Steps across all sessions', 'flag') +
      kpiCard('Students notified', notified.size, 'label', 'Students in the session courses', 'users') +
      kpiCard('Recordings in progress', rec ? 1 : 0, 'label', rec ? 'Finish or discard the current recording' : 'No open recording', 'activity') +
    '</div>' +
    '<div class="card">' +
      '<div class="toolbar" role="search" aria-label="Filter coding sessions">' +
        '<div class="field"><label for="sessions-search">Search sessions</label><input class="input" id="sessions-search" type="search" placeholder="Search by title or course" value="' + esc(ui.sessions.q) + '"></div>' +
        '<div class="field field-select"><label for="sessions-course">Course</label><select class="select" id="sessions-course"><option value="all">All courses</option>' + courses.map(c => '<option value="' + esc(c.id) + '"' + (ui.sessions.course === c.id ? ' selected' : '') + '>' + esc(c.code + ' · ' + c.title) + '</option>').join('') + '</select></div>' +
        '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="sessions-clear"' + (ui.sessions.q || ui.sessions.course !== 'all' ? '' : ' hidden') + '>Clear filters</button></div>' +
      '</div>' +
      '<p class="small toolbar-meta" id="sessions-count"></p>' +
      '<div id="sessions-list" class="mt-3">' + sessionsTableHTML() + '</div>' +
    '</div>' +
  '</div>';
}
function filteredSessions() {
  const q = ui.sessions.q.trim().toLowerCase();
  return termSessions().filter(s => {
    const c = getCourse(s.courseId); const hay = (s.title + ' ' + s.summary + ' ' + (c ? c.code + ' ' + c.title : '')).toLowerCase();
    return (!q || hay.includes(q)) && (ui.sessions.course === 'all' || s.courseId === ui.sessions.course);
  });
}
function sessionsTableHTML() {
  const list = filteredSessions().slice().sort((a, b) => new Date(b.recordedAt) - new Date(a.recordedAt));
  if (!list.length) {
    return '<div class="empty-state">' + icon('monitor') + '<h2 class="card-title">No sessions match these filters.</h2><p>Clear the search or choose another course to see more recordings.</p><button type="button" class="btn btn-secondary" data-action="sessions-clear-filters">Clear filters</button></div>';
  }
  return '<div class="table-wrap" tabindex="0" role="region" aria-label="Coding sessions table"><table class="data-table"><thead><tr><th scope="col">Session</th><th scope="col">Course</th><th scope="col">Recorded (Asia/Manila)</th><th scope="col">Steps</th><th scope="col">Length</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
    list.map(s => { const c = getCourse(s.courseId); return '<tr><td class="cell-main">' + esc(s.title) + '</td><td>' + esc(c ? c.code : '') + '</td><td class="cell-nowrap">' + esc(fmtDateTime(s.recordedAt)) + '</td><td>' + s.steps.length + '</td><td>' + esc(s.duration) + '</td><td><div class="cell-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-checkpoints" data-id="' + esc(s.id) + '">View checkpoints</button></div></td></tr>'; }).join('') +
    '</tbody></table></div><p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>';
}

/* ============================================================
   Replay library (PG-09) — standard layout
   ============================================================ */
function savedReplayStep(sessionId) {
  const uid = state.session ? state.session.userId : null;
  const map = uid ? (state.replayProgress[uid] || {}) : {};
  return typeof map[sessionId] === 'number' ? map[sessionId] : -1;
}
function replayProgressPct(session, index) {
  if (index < 0) return 0;
  return Math.round(((index + 1) / session.steps.length) * 100);
}
function replayLibraryPage() {
  const consent = !!state.settings.replayConsent;
  const heading = pageHeading('Replay library', 'Choose a recorded session, replay it step by step and save a personal copy of any code sample.', '', 'replay-title');
  const notice = consent
    ? ''
    : '<div class="banner banner-warning">' + icon('alert-triangle') + '<div><p class="banner-title">Replay saving is off.</p><p>You can still open and play a replay, but your progress will reset when you leave it. An administrator can turn replay saving on in Privacy and settings.</p></div></div>';
  const courses = Array.from(new Set(termSessions().map(s => s.courseId)));
  return heading + '<div class="page-stack">' + notice +
    '<div class="card">' +
      '<div class="toolbar" role="search" aria-label="Filter replay sessions">' +
        '<div class="field"><label for="replay-search">Search replays</label><input class="input" id="replay-search" type="search" placeholder="Search by title, summary or course" value="' + esc(ui.replay.q) + '"></div>' +
        '<div class="field field-select"><label for="replay-course">Course</label><select class="select" id="replay-course"><option value="all">All courses</option>' + courses.map(id => { const c = getCourse(id); return '<option value="' + esc(id) + '"' + (ui.replay.course === id ? ' selected' : '') + '>' + esc(c ? c.code + ' · ' + c.title : '') + '</option>'; }).join('') + '</select></div>' +
        '<div class="field field-sort"><label for="replay-sort">Sort by</label><select class="select" id="replay-sort"><option value="recent"' + (ui.replay.sort === 'recent' ? ' selected' : '') + '>Recently added</option><option value="title"' + (ui.replay.sort === 'title' ? ' selected' : '') + '>Title A–Z</option><option value="progress"' + (ui.replay.sort === 'progress' ? ' selected' : '') + '>Progress: high to low</option></select></div>' +
        '<div class="toolbar-actions"><button type="button" class="btn btn-secondary" id="replay-clear"' + (ui.replay.q || ui.replay.course !== 'all' || ui.replay.sort !== 'recent' ? '' : ' hidden') + '>Clear filters</button></div>' +
      '</div>' +
      '<p class="small toolbar-meta" id="replay-count"></p>' +
      '<div class="replay-grid mt-3" id="replay-list">' + replayListHTML() + '</div>' +
    '</div>' +
  '</div>';
}
function filteredReplays() {
  const q = ui.replay.q.trim().toLowerCase();
  let list = termSessions().filter(s => {
    const c = getCourse(s.courseId); const hay = (s.title + ' ' + s.summary + ' ' + (c ? c.code + ' ' + c.title : '')).toLowerCase();
    return (!q || hay.includes(q)) && (ui.replay.course === 'all' || s.courseId === ui.replay.course);
  });
  if (ui.replay.sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
  else if (ui.replay.sort === 'progress') list.sort((a, b) => replayProgressPct(b, savedReplayStep(b.id)) - replayProgressPct(a, savedReplayStep(a.id)));
  else list.sort((a, b) => new Date(b.recordedAt) - new Date(a.recordedAt));
  return list;
}
function replayListHTML() {
  const list = filteredReplays();
  if (!list.length) {
    return '<div class="empty-state span-all">' + icon('play') + '<h2 class="card-title">No replays match these filters.</h2><p>Clear the search or choose another course to see more recorded sessions.</p><button type="button" class="btn btn-secondary" data-action="replay-clear-filters">Clear filters</button></div>';
  }
  return list.map(s => {
    const c = getCourse(s.courseId); const inst = getUser(s.instructorId);
    const idx = savedReplayStep(s.id); const pct = replayProgressPct(s, idx);
    const progressText = idx >= 0 ? 'Section ' + Math.min(idx + 1, s.steps.length) + ' of ' + s.steps.length + ' · ' + pct + '%' : 'Not started';
    return '<article class="card replay-card"><div class="replay-card-top"><div><p class="label secondary">' + esc(c ? c.code : '') + '</p><h2 class="card-title mt-1">' + esc(s.title) + '</h2></div>' + chip(s.duration, 'chip-neutral', 'clock') + '</div>' +
      '<p class="secondary">' + esc(s.summary) + '</p>' +
      '<p class="small secondary">' + esc(inst ? inst.name : 'Instructor') + ' · ' + esc(fmtDate(s.recordedAt)) + ' · ' + s.steps.length + ' ' + plural(s.steps.length, 'step') + ' · ' + esc(replayLanguage(s)) + '</p>' +
      '<div class="progress-wrap"><div class="progress-row"><span class="label">Progress</span><span class="small secondary">' + pct + '%</span></div>' +
        '<div class="progress" role="progressbar" aria-label="Replay progress for ' + esc(s.title) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-valuetext="' + esc(progressText) + '"><span style="width:' + pct + '%"></span></div>' +
        '<p class="small secondary">' + esc(progressText) + '</p></div>' +
      '<div class="mt-2"><button type="button" class="btn btn-primary" data-action="open-replay" data-id="' + esc(s.id) + '">Open replay</button></div>' +
    '</article>';
  }).join('');
}

/* ============================================================
   Replay player (PG-10) — split screencast with student and
   instructor editors. Student edits stay in page memory.
   ============================================================ */
function replayExplorerHTML(pane, files, active) {
  const folder = files[0] ? files[0].folder : 'Project';
  const label = pane === 'student' ? 'My files' : 'Instructor files';
  return '<p class="small replay-explorer-title">' + icon('folder', 'icon-sm') + '<span>' + esc(folder) + '</span></p>' +
    '<div class="replay-file-list" role="group" aria-label="' + label + '">' + files.map(f =>
      '<button type="button" class="replay-file-item" data-action="replay-open-file" data-pane="' + pane + '" data-name="' + esc(f.name) + '" title="' + esc(f.name) + '"' + (f.name === active ? ' aria-current="true"' : '') + '>' + icon('file-text', 'icon-sm') + '<span>' + esc(f.name) + '</span></button>'
    ).join('') + '</div>';
}
function replayFileTabsHTML(pane, files, open, active) {
  return open.map(n => files.find(f => f.name === n)).filter(Boolean).map((f, i) => {
    const on = f.name === active;
    return '<div class="replay-editor-tab' + (on ? ' is-active' : '') + '" role="presentation">' +
      '<button type="button" class="replay-editor-tab-btn" role="tab" id="replay-' + pane + '-tab-' + i + '" aria-selected="' + (on ? 'true' : 'false') + '" aria-controls="replay-' + pane + '-code" tabindex="' + (on ? '0' : '-1') + '" data-action="replay-open-file" data-pane="' + pane + '" data-name="' + esc(f.name) + '" title="' + esc(f.name) + '">' + esc(f.name) + '</button>' +
      '<button type="button" class="replay-editor-tab-close" data-action="replay-close-file" data-pane="' + pane + '" data-name="' + esc(f.name) + '" aria-label="Close ' + esc(f.name) + '">' + icon('x', 'icon-sm') + '</button></div>';
  }).join('');
}
function replayFileLabelHTML(files, active) {
  const f = files.find(x => x.name === active);
  if (!f) return '<span class="small secondary">No file open</span>';
  return '<span class="small replay-file-path">' + icon('file-text', 'icon-sm') + esc(f.folder || 'Project') + ' / ' + esc(f.name) + '</span>';
}
function replayPlayerPage(sessionId, stepIndex) {
  const s = getReplay(sessionId);
  if (!s) {
    return pageHeading('Replay player', 'Play a recorded session and move through its sections by time.', '', 'replay-player-title') +
      '<div class="card system-card">' + icon('alert-circle') + '<h2 class="section-title">Session not found</h2><p>The replay link may be out of date, or the session was removed.</p><a class="btn btn-secondary" href="#/replay">Go back to Replay Library</a></div>';
  }
  const c = getCourse(s.courseId); const inst = getUser(s.instructorId);
  const step = clamp(stepIndex, 0, s.steps.length - 1);
  const cur = s.steps[step];
  const total = replayTotalSeconds(s);
  const time = replayStepStart(s, step);
  const timePct = total ? (time / total) * 100 : 0;
  const sameSession = player.sessionId === sessionId;
  const files = replayProjectFiles(s);
  const stepFile = files.find(f => f.stepIndex === step) || files[1] || files[0];
  const studentOpen = sameSession && player.studentOpen && player.studentOpen.length ? player.studentOpen : [stepFile.name];
  const studentActive = sameSession && player.studentActive && files.some(f => f.name === player.studentActive) ? player.studentActive : stepFile.name;
  const studentCode = sameSession ? (player.studentFiles[studentActive] || '') : '';
  const instructorOpen = sameSession && player.instructorOpen && player.instructorOpen.length ? player.instructorOpen : [stepFile.name];
  const instructorActive = sameSession && player.instructorActive && files.some(f => f.name === player.instructorActive) ? player.instructorActive : stepFile.name;
  const instructorFile = files.find(f => f.name === instructorActive) || stepFile;
  const instructorCode = sameSession && player.instructorFiles && player.instructorFiles[instructorActive] != null ? player.instructorFiles[instructorActive] : instructorFile.code;
  const consent = !!state.settings.replayConsent;
  const lang = replayLanguage(s);
  const showViewer = replayShowsViewer(s);
  const notice = consent
    ? '<p class="replay-notice small" role="status">' + icon('play', 'icon-sm') + '<span>Replay saving is on. Progress saves on playback, scrubbing and section jumps. The instructor\'s session stays unchanged.</span></p>'
    : '<div class="banner banner-warning replay-notice" role="status">' + icon('alert-triangle') + '<div><p class="banner-title">Replay saving is off.</p><p>Progress changes in this view only and resets when you leave. An administrator can turn replay saving on in Privacy and settings.</p></div></div>';
  const ticks = s.steps.map((st, i) => {
    const start = replayStepStart(s, i);
    const left = total ? Math.round((start / total) * 10000) / 100 : 0;
    return '<button type="button" class="tick' + (i < step ? ' is-complete' : '') + (i === step ? ' is-current' : '') + '" style="left:' + left + '%" data-action="replay-step" data-step="' + i + '" data-title="Section ' + (i + 1) + ' · ' + fmtTimestamp(start) + ' · ' + esc(st.title) + '" aria-label="Go to section ' + (i + 1) + ' at ' + fmtTimestamp(start) + ': ' + esc(st.title) + '"' + (i === step ? ' aria-current="step"' : '') + '><span class="tick-dot" aria-hidden="true"></span></button>';
  }).join('');
  const playbackControls = '<div class="replay-player-controls">' +
      '<div class="replay-captions" aria-live="polite"><div class="replay-captions-top"><p class="small secondary" id="replay-step-label">Section ' + (step + 1) + ' of ' + s.steps.length + ' · ' + esc(cur.type) + '</p><p class="small replay-typing" id="replay-typing-status" hidden><span class="typing-caret" aria-hidden="true"></span>Instructor is typing…</p></div></div>' +
      '<div class="replay-controls">' +
        '<div class="replay-transport">' +
          '<button type="button" class="btn btn-secondary replay-icon-btn" id="replay-rewind" data-action="replay-rewind" aria-label="Back 10 seconds" title="Back 10 seconds">' + icon('rotate-ccw') + '</button>' +
          '<button type="button" class="btn btn-primary replay-icon-btn" id="replay-play" data-action="replay-toggle" aria-label="Play replay" title="Play replay">' + icon('play') + '</button>' +
          '<button type="button" class="btn btn-secondary replay-icon-btn" id="replay-forward" data-action="replay-forward" aria-label="Forward 10 seconds" title="Forward 10 seconds">' + icon('rotate-cw') + '</button>' +
        '</div>' +
        '<div class="replay-timeline">' +
          '<div class="replay-progress-line" role="progressbar" id="replay-progress" aria-label="Replay time" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + Math.floor(time) + '" aria-valuetext="' + fmtTimestamp(time) + ', section ' + (step + 1) + ' of ' + s.steps.length + ': ' + esc(cur.title) + '"><span class="replay-progress-fill" id="replay-progress-fill" style="width:' + timePct + '%"></span><span class="replay-progress-thumb" id="replay-progress-thumb" style="left:' + timePct + '%"></span></div>' +
          '<input class="replay-range" id="replay-range" type="range" min="0" max="' + total + '" step="1" value="' + Math.floor(time) + '" aria-label="Replay time" aria-valuetext="' + fmtTimestamp(time) + ', section ' + (step + 1) + ' of ' + s.steps.length + ': ' + esc(cur.title) + '">' +
          '<div class="replay-ticks" role="group" aria-label="Jump to a section">' + ticks + '</div>' +
        '</div>' +
        '<span class="replay-time-display" id="replay-time-display">' + fmtTimestamp(time) + ' / ' + fmtTimestamp(total) + '</span>' +
      '</div>' +
    '</div>';
  const studentPane = '<section class="replay-pane is-student" id="pane-student" role="tabpanel" aria-labelledby="pane-tab-student" aria-label="My editor">' +
      '<div class="replay-pane-head"><h3 class="replay-pane-title">My editor</h3><div class="replay-pane-actions">' +
        '<button type="button" class="btn btn-secondary btn-sm replay-format" id="replay-format-student" data-action="replay-format" data-pane="student">Format code</button>' +
        '<button type="button" class="btn btn-secondary btn-sm replay-run" id="replay-run-student" data-action="replay-run" data-pane="student">Run my code</button></div></div>' +
      '<div class="replay-workspace">' +
        '<aside class="replay-explorer" aria-label="My project files"><div id="replay-student-explorer" class="replay-explorer-body">' + replayExplorerHTML('student', files, studentActive) + '</div></aside>' +
        '<div class="replay-editor-wrap">' +
          '<div class="replay-editor-tabs" id="replay-student-tabs" role="tablist" aria-label="Open files in my editor">' + replayFileTabsHTML('student', files, studentOpen, studentActive) + '</div>' +
          '<div class="replay-editor-bar" id="replay-student-current">' + replayFileLabelHTML(files, studentActive) + '</div>' +
          '<label class="sr-only" for="replay-student-code">My code editor</label>' +
          '<textarea class="replay-editor" id="replay-student-code" spellcheck="false" autocomplete="off" placeholder="Write your own code here, then run it.">' + esc(studentCode) + '</textarea>' +
        '</div>' +
      '</div>' +
      '<div class="replay-pane-output">' +
        '<div class="replay-console"><p class="small replay-sub">My console</p><pre class="console-output" id="replay-student-console" aria-live="polite"></pre></div>' +
        (showViewer ? '<div class="replay-viewer"><p class="small replay-sub">My web viewer</p><div class="preview-frame replay-frame" id="replay-student-viewer"><p class="small secondary">Run my code to see a preview.</p></div></div>' : '') +
      '</div>' +
    '</section>';
  const instructorPane = '<section class="replay-pane is-instructor" id="pane-instructor" role="tabpanel" aria-labelledby="pane-tab-instructor" aria-label="Instructor\'s editor">' +
      '<div class="replay-pane-head"><h3 class="replay-pane-title">Instructor\'s editor</h3><div class="replay-pane-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" id="replay-copy-instructor" data-action="replay-copy">Copy to my editor</button>' +
        '<button type="button" class="btn btn-secondary btn-sm replay-format" id="replay-format-instructor" data-action="replay-format" data-pane="instructor">Format code</button>' +
        '<button type="button" class="btn btn-secondary btn-sm replay-run" id="replay-run-instructor" data-action="replay-run" data-pane="instructor">Run instructor\'s code</button></div></div>' +
      '<p class="small replay-reset" id="replay-reset-notice" role="status" hidden>Your edits were reset to the instructor\'s code.</p>' +
      '<div class="replay-workspace">' +
        '<aside class="replay-explorer" aria-label="Instructor project files"><div id="replay-instructor-explorer" class="replay-explorer-body">' + replayExplorerHTML('instructor', files, instructorActive) + '</div></aside>' +
        '<div class="replay-player-frame">' +
          '<div class="replay-editor-wrap">' +
            '<div class="replay-editor-tabs" id="replay-instructor-tabs" role="tablist" aria-label="Open files in instructor editor">' + replayFileTabsHTML('instructor', files, instructorOpen, instructorActive) + '</div>' +
            '<div class="replay-editor-bar" id="replay-instructor-current">' + replayFileLabelHTML(files, instructorActive) + '</div>' +
            '<label class="sr-only" for="replay-instructor-code">Instructor\'s code editor</label>' +
            '<textarea class="replay-editor" id="replay-instructor-code" spellcheck="false" autocomplete="off" aria-describedby="replay-instructor-help">' + esc(instructorCode) + '</textarea>' +
            '<p class="sr-only" id="replay-instructor-help">During playback the instructor code is typed out. While paused you can edit and run it. Press Play to reset it to the recorded state.</p>' +
          '</div>' +
          playbackControls +
        '</div>' +
      '</div>' +
      '<div class="replay-pane-output">' +
        '<div class="replay-console"><p class="small replay-sub">Instructor\'s console</p><pre class="console-output" id="replay-instructor-console" aria-live="polite"></pre></div>' +
        (showViewer ? '<div class="replay-viewer"><p class="small replay-sub">Instructor\'s web viewer</p><div class="preview-frame replay-frame" id="replay-instructor-viewer"><p class="small secondary">Run instructor\'s code to see a preview.</p></div></div>' : '') +
      '</div>' +
    '</section>';
  const playerView = '<section class="replay-player replay-player-full surface-dark" aria-label="Replay player">' +
    '<h1 class="sr-only" id="replay-player-title" tabindex="-1">Replay player</h1>' +
    '<div class="replay-player-head"><div><p class="small secondary">' + esc(c ? c.code : '') + ' · ' + s.steps.length + ' ' + plural(s.steps.length, 'section') + ' · ' + esc(s.duration) + ' · ' + esc(lang) + ' · ' + esc(inst ? inst.name : 'Instructor') + '</p><h2 class="replay-player-title mt-1">' + esc(s.title) + '</h2></div>' +
      '<div class="replay-player-actions">' + chip(consent ? 'Progress saving on' : 'Progress saving off', 'chip-neutral', consent ? 'check' : 'eye-off') +
        '<button type="button" class="btn btn-secondary btn-sm" data-action="replay-save-code">Save code copy</button>' +
        '<a class="btn btn-secondary btn-sm" href="#/replay">Go back to Replay Library</a></div></div>' +
    notice +
    '<div class="replay-panes" id="replay-panes" data-active="student">' +
      '<div class="replay-pane-tabs" role="tablist" aria-label="Replay editors">' +
        '<button type="button" class="replay-pane-tab" role="tab" id="pane-tab-student" aria-controls="pane-student" aria-selected="true" tabindex="0" data-action="replay-pane" data-pane="student">My code</button>' +
        '<button type="button" class="replay-pane-tab" role="tab" id="pane-tab-instructor" aria-controls="pane-instructor" aria-selected="false" tabindex="-1" data-action="replay-pane" data-pane="instructor">Instructor\'s code</button>' +
      '</div>' +
      '<div class="replay-pane-grid">' + studentPane + instructorPane + '</div>' +
    '</div>' +
    '<div class="replay-status"><span id="replay-save-status" class="small"></span><span class="small secondary">Your code copy does not change the instructor\'s version. Section changes are announced.</span></div>' +
  '</section>';
  return '<div class="replay-page">' + playerView + '</div>';
}

/* ============================================================
   Reports (PG-11) — standard layout
   ============================================================ */
function barChartHTML(items, ariaLabel, opts) {
  const o = opts || {};
  const max = Math.max.apply(null, items.map(x => x.value).concat([1]));
  return '<div class="bar-chart" role="img" aria-label="' + esc(ariaLabel) + '">' + items.map((x, i) => {
    const pct = Math.max(4, Math.round((x.value / max) * 100));
    const cls = (o.amberIndex === i ? ' is-amber' : '') + (x.crimson ? ' is-crimson' : '');
    return '<div class="bar-col"><span class="small bar-value">' + esc(x.value) + '</span><div class="bar' + cls + '" style="height:' + pct + '%"></div><span class="small bar-label">' + esc(x.label) + '</span></div>';
  }).join('') + '</div>';
}
function reportsPage() {
  const myAssignments = assignmentsForCurrentUser();
  const myCases = casesForCurrentRole();
  const submissions = myAssignments.reduce((n, a) => n + (a.submissions || []).length, 0);
  const open = myCases.filter(c => !isFinalState(c.state)).length;
  const follow = myCases.filter(c => c.state === 'Follow-up required').length;
  const actions = '<button type="button" class="btn btn-primary" data-action="export-reports">' + icon('download', 'icon-sm') + 'Export report CSV</button>' +
    '<a class="btn btn-secondary" href="#/integrity">Open Integrity review</a>';
  const heading = pageHeading('Reports', 'See how work is moving through your courses.', actions, 'reports-title');
  const kpis = '<div class="kpi-grid">' +
    kpiCard('Submissions', submissions, 'label', 'Recorded in your courses', 'file-text') +
    kpiCard('Advisory cases', myCases.length, 'label', 'A person reviews each one', 'flag') +
    kpiCard('Open cases', open, 'label', 'Not yet cleared or closed', 'clock') +
    kpiCard('Follow-up required', follow, 'label', 'Decision recorded', 'alert-circle') +
  '</div>';
  const chartData = [{ label: 'Week 1', value: 12 }, { label: 'Week 2', value: 18 }, { label: 'Week 3', value: 21 }, { label: 'Week 4', value: 15 }, { label: 'Week 5', value: 18 }];
  const chartCard = '<figure class="card"><figcaption class="card-head"><div><h2 class="card-title">Submissions by week</h2><p class="small secondary">This term · 84 submissions</p></div></figcaption>' +
    barChartHTML(chartData, 'Bar chart. Submissions by week: 12, 18, 21, 15 and 18, for a total of 84.', { amberIndex: 2 }) +
    '<p class="small secondary mt-3">The amber bar marks the peak week. Ink is the main series.</p></figure>';
  const dist = [{ label: 'Low signal', pct: 63, cls: 'fill-ink' }, { label: 'Review suggested', pct: 27, cls: 'fill-amber' }, { label: 'Elevated signal', pct: 10, cls: 'fill-crimson' }];
  const distCard = '<section class="card"><div class="card-head"><div><h2 class="card-title">Advisory signal bands</h2><p class="small secondary">Share of 84 submissions</p></div></div>' +
    dist.map(d => '<div class="dist-row"><div class="progress-row"><span>' + esc(d.label) + '</span><span class="small secondary">' + d.pct + '%</span></div><div class="progress" role="progressbar" aria-label="' + esc(d.label) + ' share" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + d.pct + '" aria-valuetext="' + d.pct + '% of submissions"><span class="' + d.cls + '" style="width:' + d.pct + '%"></span></div></div>').join('') +
    '<div class="legend mt-4"><span class="legend-item"><span class="legend-swatch" aria-hidden="true"></span>Low</span><span class="legend-item"><span class="legend-swatch is-amber" aria-hidden="true"></span>Review suggested</span><span class="legend-item"><span class="legend-swatch is-crimson" aria-hidden="true"></span>Elevated</span></div>' +
    '<p class="small secondary mt-3">A band is a reading aid, not a verdict. It never changes a grade, blocks a submission or creates a finding on its own.</p></section>';
  const rows = myAssignments.slice().sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
  const tableCard = '<section class="card"><div class="card-head"><div><h2 class="card-title">Per-assignment summary</h2><p class="small secondary">' + esc(selectedTermLabel()) + ' · deadlines in Asia/Manila</p></div></div>' +
    (rows.length ? '<div class="table-wrap" tabindex="0" role="region" aria-label="Per-assignment summary table"><table class="data-table"><thead><tr><th scope="col">Assignment</th><th scope="col">Course</th><th scope="col">Due (Asia/Manila)</th><th scope="col">Submitted</th><th scope="col">Advisory cases</th><th scope="col">Follow-up required</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
      rows.map(a => { const c = getCourse(a.courseId); const ac = state.cases.filter(x => x.assignmentId === a.id); const fu = myCases.filter(x => x.assignmentId === a.id && x.state === 'Follow-up required').length; return '<tr><td class="cell-main">' + esc(a.title) + '</td><td>' + esc(c ? c.code : '') + '</td><td class="cell-nowrap">' + esc(fmtDue(a.dueAt)) + '</td><td>' + (a.submissions || []).length + ' of ' + (c ? (c.roster || []).length : 0) + '</td><td>' + ac.length + '</td><td>' + fu + '</td><td><div class="cell-actions"><button type="button" class="btn btn-secondary btn-sm" data-action="open-assignment" data-id="' + esc(a.id) + '">Open assignment</button></div></td></tr>'; }).join('') +
      '</tbody></table></div><p class="small table-hint">' + icon('arrow-right', 'icon-sm') + 'Scroll sideways to see all columns.</p>' : '<div class="empty-state">' + icon('bar-chart') + '<h3 class="card-title">No assignments yet</h3><p>Create an assignment to see it summarised here.</p></div>') +
  '</section>';
  return heading + '<div class="page-stack">' + kpis + '<div class="grid-2">' + chartCard + distCard + '</div>' + tableCard +
    '<p class="small secondary">Export includes the summary table rows.</p></div>';
}

/* ============================================================
   Activity (PG-14) — standard layout
   ============================================================ */
function activityPage(role) {
  if (role === 'Administrator') {
    const heading = pageHeading('Institution activity', 'A calm view of how the institution is using Provenance this term.', '<a class="btn btn-secondary" href="#/audit">Open audit log</a>', 'activity-title');
    const active = state.users.filter(u => u.active).length;
    const open = casesForCurrentRole().filter(c => !isFinalState(c.state)).length;
    const kpis = '<div class="kpi-grid">' +
      kpiCard('Active users', active, 'label', state.users.length + ' accounts in total', 'users') +
      kpiCard('Courses', coursesForCurrentUser().length, 'label', selectedTermLabel(), 'book') +
      kpiCard('Open review cases', open, 'label', 'A person makes every decision', 'flag') +
      kpiCard('Replay sessions', termSessions().length, 'label', 'Recorded by instructors', 'play') +
    '</div>';
    const week = [{ label: 'Mon', value: 42 }, { label: 'Tue', value: 55 }, { label: 'Wed', value: 48 }, { label: 'Thu', value: 64 }, { label: 'Fri', value: 58 }, { label: 'Sat', value: 22 }, { label: 'Sun', value: 18 }];
    const trend = '<figure class="card"><figcaption class="card-head"><div><h2 class="card-title">Writing events by day</h2><p class="small secondary">This week · counts only, never writing text</p></div></figcaption>' +
      barChartHTML(week, 'Bar chart of writing events by day: Monday 42, Tuesday 55, Wednesday 48, Thursday 64, Friday 58, Saturday 22 and Sunday 18.', { amberIndex: 3 }) +
      '<p class="small secondary mt-3">The amber bar marks the busiest day. Writing events store counts and timing only.</p></figure>';
    const byCourse = [{ label: 'LIT 201 · Reading and writing the essay', pct: 38, value: 48 }, { label: 'DIG 140 · Text tools for writers', pct: 27, value: 34 }, { label: 'LIT 305 · Narrative and memory', pct: 22, value: 28 }, { label: 'HUM 101 · Digital literacy and integrity', pct: 13, value: 16 }];
    const dist = '<section class="card"><div class="card-head"><div><h2 class="card-title">Activity by course</h2><p class="small secondary">Share of writing events</p></div></div>' +
      byCourse.map(d => '<div class="dist-row"><div class="progress-row"><span>' + esc(d.label) + '</span><span class="small secondary">' + d.value + ' · ' + d.pct + '%</span></div><div class="progress" role="progressbar" aria-label="' + esc(d.label) + ' activity share" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + d.pct + '" aria-valuetext="' + d.pct + '% of writing events"><span style="width:' + d.pct + '%"></span></div></div>').join('') +
      '<p class="small secondary mt-3">Amber fill on a light track, with the percentage written in text.</p></section>';
    const recent = '<section class="card"><div class="card-head"><div><h2 class="card-title">Recent audit events</h2><p class="small secondary">Latest five entries · Asia/Manila</p></div><a class="text-link small" href="#/audit">Open audit log</a></div>' + timelineHTML(termAudit().slice(0, 5).map(e => ({ title: e.action, meta: e.actor + ' · ' + fmtShort(e.at) + ' · ' + e.target, tone: 'is-ink' }))) + '</section>';
    return heading + '<div class="page-stack">' + kpis + '<div class="grid-2">' + trend + dist + '</div>' + recent + '</div>';
  }
  // Student
  const uid = state.session.userId;
  const writing = writingAssignmentsFor(uid);
  const currentId = (ui.writing.assignmentId && writing.some(a => a.id === ui.writing.assignmentId)) ? ui.writing.assignmentId : (writing[0] ? writing[0].id : null);
  const draft = currentId ? ensureDraft(uid, currentId) : null;
  const words = draft ? countWords(draft.text) : 0;
  let draftsSaved = 0; Object.keys(state.drafts[uid] || {}).forEach(aid => { const a = getAssignment(aid); if (!a || a.termId !== selectedTermId()) return; draftsSaved += (state.drafts[uid][aid].timeline || []).length; });
  const prog = state.replayProgress[uid] || {}; const started = termSessions().filter(s => (prog[s.id] || 0) > 0).length;
  const explained = state.cases.filter(c => c.studentId === uid && c.termId === selectedTermId() && c.explanation).length;
  const heading = pageHeading('My activity', 'Your own counts and times. Writing text is never stored or shown here.', '<a class="btn btn-secondary" href="#/assignments">Open My assignments</a>', 'activity-title');
  const items = [];
  Object.keys(state.drafts[uid] || {}).forEach(aid => { const d = state.drafts[uid][aid]; const a = getAssignment(aid); if (!a || a.termId !== selectedTermId()) return; (d.timeline || []).forEach(t => items.push({ at: t.at, title: 'Draft saved at ' + t.words + ' ' + plural(t.words, 'word'), meta: a ? a.title : 'Writing workspace', tone: '' })); });
  const mine = state.cases.filter(c => c.studentId === uid && c.termId === selectedTermId());
  mine.forEach(c => (c.history || []).forEach(h => items.push({ at: h.at, title: h.text, meta: 'Case ' + c.id, tone: 'is-ink' })));
  state.assignments.filter(a => a.termId === selectedTermId()).forEach(a => (a.submissions || []).filter(s => s.studentId === uid).forEach(s => items.push({ at: s.submittedAt, title: 'Writing submitted at ' + s.words + ' words', meta: a.title, tone: 'is-ink' })));
  items.sort((a, b) => new Date(b.at) - new Date(a.at));
  const kpis = '<div class="kpi-grid">' +
    kpiCard('Drafts saved', draftsSaved, 'label', 'Counts and times only', 'clock') +
    kpiCard('Words in current draft', words, 'label', currentId ? getAssignment(currentId).title : 'No open draft', 'file-text') +
    kpiCard('Replays started', started, 'label', termSessions().length + ' replays available', 'play') +
    kpiCard('Context notes on record', explained, 'label', 'Explanations stay on the record', 'message') +
  '</div>';
  const left = '<section class="card"><div class="card-head"><div><h2 class="card-title">Your timeline</h2><p class="small secondary">All times show Asia/Manila</p></div></div>' + (items.length ? timelineHTML(items.slice(0, 8)) : '<div class="empty-state">' + icon('activity') + '<h3 class="card-title">No activity yet</h3><p>Save a draft, submit writing or add context and it will appear here.</p></div>') + '</section>';
  const right = '<div class="section-stack"><section class="card"><div class="card-head"><div><h2 class="card-title">Replay progress</h2><p class="small secondary">Saved only while replay saving is on</p></div></div>' +
    termSessions().map(s => { const idx = savedReplayStep(s.id); const pct = replayProgressPct(s, idx); return '<div class="dist-row"><div class="progress-row"><span>' + esc(s.title) + '</span><span class="small secondary">' + (idx >= 0 ? 'Step ' + (idx + 1) + ' of ' + s.steps.length : 'Not started') + '</span></div><div class="progress" role="progressbar" aria-label="Replay progress for ' + esc(s.title) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-valuetext="' + (idx >= 0 ? 'Step ' + (idx + 1) + ' of ' + s.steps.length : 'Not started') + '"><span style="width:' + pct + '%"></span></div></div>'; }).join('') +
    '<div class="btn-row mt-4"><a class="btn btn-secondary btn-sm" href="#/replay">Open Replay Library</a></div></section>' +
    '<div class="notice-card"><h2 class="card-title">What is stored</h2><p>This page reads counts and times only. Draft text, explanations and replay progress stay in page memory and are never written to browser storage.</p></div></div>';
  return heading + '<div class="page-stack"><div class="banner banner-neutral">' + icon('shield') + '<p>This page uses counts and times only. Your writing text stays in page memory.</p></div>' + kpis + '<div class="split">' + left + right + '</div></div>';
}

/* ============================================================
   Privacy and settings (PG-15) — standard layout
   ============================================================ */
function fmtTermDate(ymd) {
  const d = new Date(String(ymd || '') + 'T00:00:00+08:00');
  return isNaN(d.getTime()) ? String(ymd || '') : fmtDate(d.toISOString());
}
function academicTermsCardHTML() {
  const terms = state.terms.slice().sort((a, b) => b.startDate.localeCompare(a.startDate));
  const rows = terms.map(t => {
    const st = termStatus(t);
    return '<div class="list-row"><div class="row-main"><p class="cell-main">' + esc(termLabel(t)) + '</p><p class="small secondary">' + esc(fmtTermDate(t.startDate)) + ' to ' + esc(fmtTermDate(t.endDate)) + '</p></div><div class="row-side term-row-actions">' + termStatusChip(st) +
      '<button type="button" class="btn btn-secondary btn-sm" data-action="term-edit" data-id="' + esc(t.id) + '">Edit term</button>' +
      (st !== 'Current' ? '<button type="button" class="btn btn-secondary btn-sm" data-action="term-set-current" data-id="' + esc(t.id) + '">Set current</button>' : '') +
      (st !== 'Past' ? '<button type="button" class="btn btn-secondary btn-sm" data-action="term-close-ask" data-id="' + esc(t.id) + '">Close term</button>' : '') +
      '</div></div>';
  }).join('');
  return '<section class="card" aria-labelledby="terms-heading"><div class="card-head"><div><h2 class="card-title" id="terms-heading">Academic terms</h2><p class="small secondary">The current term comes from today\'s date in Asia/Manila, unless an administrator sets it.</p></div><button type="button" class="btn btn-primary btn-sm" data-action="term-new">' + icon('plus', 'icon-sm') + 'Create term</button></div>' +
    '<div class="list-rows">' + (rows || '<p class="secondary">No terms yet.</p>') + '</div></section>';
}
function settingsPage() {
  const heading = pageHeading('Privacy and settings', 'Set privacy controls, choose a retention period and read the plain-language security status.', '', 'settings-title');
  const consent = !!state.settings.replayConsent;
  const stats = !!state.settings.institutionStats;
  const retention = state.settings.retention || '2';
  const privacy = '<section class="card"><div class="card-head"><div><h2 class="card-title">Privacy controls</h2><p class="small secondary">Changes save in this browser when local storage is available.</p></div></div><div class="settings-list">' +
    '<div class="setting-row"><div class="setting-copy"><h3 class="label">Save replay progress</h3><p>When on, the replay player saves your step position on scrubbing, playback and step jumps. When off, progress resets when you leave a replay.</p></div><div class="setting-control"><label class="switch"><input type="checkbox" role="switch" id="setting-replay" data-setting="replayConsent"' + (consent ? ' checked' : '') + ' aria-describedby="setting-replay-help"><span class="switch-track" aria-hidden="true"></span><span class="switch-text"><span class="label">' + (consent ? 'On' : 'Off') + '</span></span></label></div><span class="sr-only" id="setting-replay-help">Controls whether replay progress is saved.</span></div>' +
    '<div class="setting-row"><div class="setting-copy"><h3 class="label">Include de-identified activity in institution reports</h3><p>When on, counts and times may appear in institution reports. Writing text is never included.</p></div><div class="setting-control"><label class="switch"><input type="checkbox" role="switch" id="setting-stats" data-setting="institutionStats"' + (stats ? ' checked' : '') + ' aria-describedby="setting-stats-help"><span class="switch-track" aria-hidden="true"></span><span class="switch-text"><span class="label">' + (stats ? 'On' : 'Off') + '</span></span></label></div><span class="sr-only" id="setting-stats-help">Controls whether de-identified activity counts may appear in institution reports.</span></div>' +
  '</div></section>';
  const ret = '<section class="card"><div class="card-head"><div><h2 class="card-title">Retention</h2><p class="small secondary">Choose how long activity records are kept.</p></div></div>' +
    '<div class="field"><label for="setting-retention">Keep activity records for</label><select class="select" id="setting-retention"><option value="1"' + (retention === '1' ? ' selected' : '') + '>1 year</option><option value="2"' + (retention === '2' ? ' selected' : '') + '>2 years</option><option value="3"' + (retention === '3' ? ' selected' : '') + '>3 years</option></select><p class="small help" id="retention-help">Retention applies to activity records in this workspace.</p></div>' +
    '<div class="btn-row mt-4"><button type="button" class="btn btn-primary" data-action="save-retention">Save retention setting</button></div></section>';
  const status = '<section class="card"><div class="card-head"><div><h2 class="card-title">Security status notes</h2><p class="small secondary">How data is handled</p></div></div><div class="list-rows">' +
    '<div class="list-row"><div class="row-main"><p class="cell-main">Access checks</p><p class="small secondary">Role checks apply to the pages and actions in this workspace.</p></div><div class="row-side">' + chip('Checked', 'chip-neutral', 'shield') + '</div></div>' +
    '<div class="list-row"><div class="row-main"><p class="cell-main">Authentication</p><p class="small secondary">Passwords and sessions stay in this browser.</p></div><div class="row-side">' + chip('Local', 'chip-neutral', 'lock') + '</div></div>' +
    '<div class="list-row"><div class="row-main"><p class="cell-main">Writing text</p><p class="small secondary">Typed, pasted, copied and submitted text stays in page memory and is never written to browser storage.</p></div><div class="row-side">' + chip('Not stored', 'chip-ink', 'check') + '</div></div>' +
    '<div class="list-row"><div class="row-main"><p class="cell-main">Local storage</p><p class="small secondary" id="settings-storage-status">' + (storageBlocked ? 'Blocked. Role, settings and user changes stay in this tab only and will be lost when you reload.' : 'Available. Only the role, settings and edited user list are saved in this browser.') + '</p></div><div class="row-side" id="settings-storage-chip">' + (storageBlocked ? chip('Blocked', 'chip-amber', 'alert-triangle') : chip('Available', 'chip-ink', 'check')) + '</div></div>' +
  '</div><div class="btn-row mt-4"><button type="button" class="btn btn-secondary" data-action="open-role-permissions">Review role permissions</button></div></section>';
  return heading + '<div class="page-stack">' + (storageBlocked ? '<div class="banner banner-warning" role="status">' + icon('alert-triangle') + '<div><p class="banner-title">Local storage is blocked.</p><p>Changes stay in this tab only and will be lost when you reload. Check the browser setting for this page and try again.</p></div></div>' : '<div class="banner banner-neutral">' + icon('info') + '<p>Settings are saved in this browser when local storage is available.</p></div>') +
    '<div class="split">' + '<div class="section-stack">' + academicTermsCardHTML() + privacy + ret + '</div>' + '<div class="section-stack">' + status + '</div>' + '</div></div>';
}

/* ============================================================
   System states
   ============================================================ */
function systemNotFoundPage() {
  const heading = pageHeading('Page not found', 'This address does not match a page in Provenance.', '', 'notfound-title');
  return heading + '<div class="card system-card">' + icon('search') + '<h2 class="section-title">Page not found</h2><p>The link may be mistyped, or the page may have moved. Go back to the overview to continue.</p><a class="btn btn-primary" href="#/overview">Go to Overview</a></div>';
}
function systemErrorPage() {
  const heading = pageHeading('Unexpected error', 'Provenance could not show the page.', '', 'error-title');
  return heading + '<div class="card system-card">' + icon('alert-triangle') + '<h2 class="section-title">The page could not load</h2><p>Try again. If the problem stays, go back to the overview.</p><div class="btn-row"><button type="button" class="btn btn-primary" data-action="retry-page">Try again</button><a class="btn btn-secondary" href="#/overview">Go to Overview</a></div></div>';
}
