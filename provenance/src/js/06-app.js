/* ============================================================
   Shell, routing, event wiring and boot
   ============================================================ */
const ALL_ROLES = ['Administrator', 'Instructor', 'Student'];
let routeSeq = 0;

/* ============================================================
   Theme — light (default, all-white) and dark, kept in page memory
   ============================================================ */
let theme = 'light';
function applyTheme() {
  const root = document.documentElement;
  if (theme === 'dark') root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#171717' : '#ffffff');
}
function updateThemeButtons() {
  const dark = theme === 'dark';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  ['#theme-toggle', '#signin-theme-toggle'].forEach(sel => {
    const btn = $(sel);
    if (!btn) return;
    btn.innerHTML = icon(dark ? 'sun' : 'moon');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('title', label);
  });
}
function setTheme(next) {
  theme = next === 'dark' ? 'dark' : 'light';
  applyTheme();
  updateThemeButtons();
  showToast(theme === 'dark' ? 'Dark mode on.' : 'Light mode on.', { tone: 'info' });
}
function toggleTheme() { setTheme(theme === 'dark' ? 'light' : 'dark'); }

function getRoutePath() {
  let raw = location.hash.replace(/^#/, '') || '/';
  if (!raw.startsWith('/')) raw = '/' + raw;
  if (raw.length > 1) raw = raw.replace(/\/+$/, '');
  return raw;
}
function resolveRoute(path, role) {
  if (path === '/') return { key: 'signin', title: 'Sign in', roles: null, page: 'signin' };
  if (path === '/overview') return { key: '/overview', title: 'Overview', roles: ALL_ROLES, page: 'overview' };
  if (path === '/courses') return { key: '/courses', title: role === 'Administrator' ? 'Courses' : 'My courses', roles: ALL_ROLES, page: 'courses' };
  if (path.startsWith('/courses/')) {
    const rest = path.slice('/courses/'.length).split('/');
    let cid = '';
    try { cid = decodeURIComponent(rest[0] || ''); } catch (err) { cid = ''; }
    if (cid) {
      const course = getCourse(cid);
      const tab = ['posts', 'assignments', 'members'].includes(rest[1]) ? rest[1] : 'posts';
      return { key: '/courses', title: course ? course.code + ' · ' + course.title : 'Course', roles: ALL_ROLES, page: 'course-detail', courseId: cid, courseTab: tab };
    }
  }
  if (path === '/students') return { key: '/students', title: role === 'Administrator' ? 'Students and instructors' : 'My students', roles: ['Administrator', 'Instructor'], page: 'students' };
  if (path === '/assignments') return { key: '/assignments', title: role === 'Student' ? 'My assignments' : 'Assignments', roles: ['Instructor', 'Student'], page: 'assignments' };
  if (path.startsWith('/assignments/')) {
    let aid = '';
    try { aid = decodeURIComponent(path.slice('/assignments/'.length)); } catch (err) { aid = ''; }
    if (aid) return { key: '/assignments', title: role === 'Student' ? 'My assignment' : 'Assignment', roles: ['Student'], page: 'assignment-workspace', assignmentId: aid };
  }
  if (path === '/integrity') return { key: '/integrity', title: 'Integrity review', roles: ['Instructor', 'Administrator'], page: 'integrity' };
  if (path === '/sessions') return { key: '/sessions', title: 'Coding sessions', roles: ['Instructor'], page: 'sessions' };
  if (path === '/replay') return { key: '/replay', title: 'Replay library', roles: ['Student'], page: 'replay-library' };
  if (path.startsWith('/replay/')) {
    let id = '';
    try { id = decodeURIComponent(path.slice('/replay/'.length)); } catch (err) { id = ''; }
    if (id) return { key: '/replay', title: 'Replay player', roles: ['Student'], page: 'replay-player', replayId: id };
  }
  if (path === '/reports') return { key: '/reports', title: 'Reports', roles: ['Instructor'], page: 'reports' };
  if (path === '/users') return { key: '/users', title: 'Users and roles', roles: ['Administrator'], page: 'users' };
  if (path === '/audit') return { key: '/audit', title: 'Audit log', roles: ['Administrator'], page: 'audit' };
  if (path === '/activity') return { key: '/activity', title: role === 'Student' ? 'My activity' : 'Institution activity', roles: ['Administrator', 'Student'], page: 'activity' };
  if (path === '/settings') return { key: '/settings', title: 'Privacy and settings', roles: ['Administrator'], page: 'settings' };
  return { key: null, title: 'Page not found', roles: null, page: 'not-found' };
}

function navItems(role) {
  if (role === 'Administrator') return [
    { label: 'Overview', href: '#/overview', icon: 'grid' },
    { label: 'Courses', href: '#/courses', icon: 'book' },
    { label: 'Students and instructors', href: '#/students', icon: 'users' },
    { label: 'Users and roles', href: '#/users', icon: 'users' },
    { label: 'Integrity review', href: '#/integrity', icon: 'flag' },
    { label: 'Institution activity', href: '#/activity', icon: 'activity' },
    { label: 'Audit log', href: '#/audit', icon: 'list' },
    { label: 'Privacy and settings', href: '#/settings', icon: 'settings' }
  ];
  if (role === 'Instructor') return [
    { label: 'Overview', href: '#/overview', icon: 'grid' },
    { label: 'My courses', href: '#/courses', icon: 'book' },
    { label: 'My students', href: '#/students', icon: 'users' },
    { label: 'Assignments', href: '#/assignments', icon: 'file-text' },
    { label: 'Integrity review', href: '#/integrity', icon: 'flag', count: openCaseCountForCurrentRole() },
    { label: 'Coding sessions', href: '#/sessions', icon: 'monitor' },
    { label: 'Reports', href: '#/reports', icon: 'bar-chart' }
  ];
  return [
    { label: 'Overview', href: '#/overview', icon: 'grid' },
    { label: 'My courses', href: '#/courses', icon: 'book' },
    { label: 'My assignments', href: '#/assignments', icon: 'file-text' },
    { label: 'Replay library', href: '#/replay', icon: 'play' },
    { label: 'My activity', href: '#/activity', icon: 'activity' }
  ];
}

function enhanceTables(root) {
  const scope = root && root.querySelectorAll ? root : document;
  const tables = [];
  if (scope.matches && scope.matches('.data-table')) tables.push(scope);
  if (scope.querySelectorAll) scope.querySelectorAll('.data-table').forEach(t => tables.push(t));
  tables.forEach(table => {
    const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent.trim());
    table.setAttribute('role', 'table');
    const thead = table.querySelector('thead'); if (thead) thead.setAttribute('role', 'rowgroup');
    const tbody = table.querySelector('tbody'); if (tbody) tbody.setAttribute('role', 'rowgroup');
    table.querySelectorAll('thead tr').forEach(tr => tr.setAttribute('role', 'row'));
    table.querySelectorAll('thead th').forEach(th => th.setAttribute('role', 'columnheader'));
    table.querySelectorAll('tbody tr').forEach(tr => {
      tr.setAttribute('role', 'row');
      Array.from(tr.children).forEach((cell, i) => {
        if (cell.tagName !== 'TD') return;
        cell.setAttribute('role', 'cell');
        cell.dataset.label = headers[i] || '';
      });
    });
    table.classList.toggle('has-actions', headers.length > 0 && headers[headers.length - 1] === 'Actions');
  });
}

function syncSearchPlaceholder() {
  const input = $('#global-search');
  if (!input) return;
  input.placeholder = window.matchMedia('(max-width: 940px)').matches ? 'Search' : 'Search courses, people, work';
}

function hydrateStaticIcons() {
  $$('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
}

function updateBellButton() {
  const btn = $('#bell-btn');
  if (!btn) return;
  const n = unreadCount();
  btn.innerHTML = icon('bell') + (n > 0 ? '<span class="bell-dot" aria-hidden="true"></span>' : '');
  btn.setAttribute('aria-label', n > 0 ? 'Open notifications, ' + n + ' unread' : 'Open notifications');
}

function renderChrome(route, activeKey) {
  const u = currentUser();
  if (!u) return;
  const role = u.role;
  const brand = $('#sidebar-brand'); if (brand) brand.innerHTML = logoMark() + '<span class="brand-word">Provenance</span>';
  const nav = $('#nav-links');
  if (nav) nav.innerHTML = navItems(role).map(item => {
    const active = activeKey && item.href === '#' + activeKey;
    return '<a class="nav-link" href="' + item.href + '" data-nav data-label="' + esc(item.label) + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(item.icon, 'icon-sm') + '<span>' + esc(item.label) + '</span>' +
      (item.count ? '<span class="nav-count">' + item.count + '<span class="sr-only"> open ' + plural(item.count, 'case') + '</span></span>' : '') + '</a>';
  }).join('');
  const titleEl = $('#topbar-title'); if (titleEl) titleEl.textContent = route.title;
  const sideAcc = $('#sidebar-account'), topAcc = $('#topbar-account');
  const accInner = '<span class="avatar" aria-hidden="true">' + esc(initials(u.name)) + '</span><span class="account-trigger-text"><span class="account-trigger-name">' + esc(u.name) + '</span><span class="small account-trigger-role">' + esc(u.role) + '</span></span>';
  if (sideAcc) { sideAcc.innerHTML = accInner; sideAcc.setAttribute('aria-label', 'Open account menu for ' + u.name + ', ' + u.role); sideAcc.setAttribute('aria-expanded', 'false'); }
  if (topAcc) { topAcc.innerHTML = '<span class="avatar" aria-hidden="true">' + esc(initials(u.name)) + '</span>'; topAcc.setAttribute('aria-label', 'Open account menu for ' + u.name + ', ' + u.role); topAcc.setAttribute('aria-expanded', 'false'); }
  updateBellButton();
  const termBar = $('#term-bar');
  if (termBar) {
    termBar.hidden = route.page === 'replay-player';
    const opts = availableTermsForCurrentUser();
    termBar.innerHTML = '<label class="label term-bar-label" for="term-select">Term</label>' +
      '<select class="select term-select" id="term-select">' + opts.map(t => '<option value="' + esc(t.id) + '"' + (t.id === selectedTermId() ? ' selected' : '') + '>' + esc(termLabel(t)) + ' · ' + esc(termStatus(t)) + '</option>').join('') + '</select>';
    const selEl = $('#term-select');
    if (selEl) selEl.addEventListener('change', onTermSelectChange);
  }
  applySidebarCollapse();
}
function applyTermSelection(val, opts) {
  const o = opts || {};
  if (!val) return false;
  const allowed = availableTermsForCurrentUser().some(t => t.id === val);
  if (!allowed) { renderRoute({ focusMain: false }); return false; }
  state.selectedTermId = val;
  persistState();
  closeAllDialogs();
  closePopover({ restoreFocus: false });
  closeSearch();
  stopPlayerTimer();
  if (o.toast !== false) showToast('Showing ' + selectedTermLabel() + '.');
  renderRoute({ focusMain: !!o.focusMain });
  if (o.refocus) { const el = document.querySelector(o.refocus); if (el) el.focus(); }
  return true;
}
function onTermSelectChange(e) {
  applyTermSelection(e.target.value, { toast: true, focusMain: false, refocus: '#term-select' });
}
const MUTATING_ACTIONS = {
  'course-new': 1, 'course-edit': 1, 'assignment-new': 1, 'assignment-edit': 1, 'assignment-write': 1,
  'writing-save': 1, 'writing-submit': 1, 'writing-format': 1, 'open-explanation': 1,
  'recording-start': 1, 'checkpoint-capture': 1, 'recording-finish': 1, 'recording-discard-ask': 1
};

function accessDeniedHTML() {
  return '<div class="access-denied"><div class="banner banner-warning" role="alert">' + icon('alert-triangle') +
    '<div><h1 id="access-title" tabindex="-1">This page isn\'t available for your role.</h1>' +
    '<p>The address stays the same, and no page content is shown. Use the navigation to open a page for your role.</p>' +
    '<div class="banner-action"><a class="btn btn-secondary" href="#/overview">Go to Overview</a></div></div></div></div>';
}

function setupSettingsPage() {
  $$('[data-setting]').forEach(input => {
    input.addEventListener('change', () => {
      state.settings[input.dataset.setting] = input.checked;
      const label = input.closest('.switch') ? input.closest('.switch').querySelector('.switch-text .label') : null;
      if (label) label.textContent = input.checked ? 'On' : 'Off';
      persistState();
      updateSettingsStorageDisplay();
      showToast(storageMessage('Settings saved.'));
    });
  });
}
function updateSettingsStorageDisplay() {
  const status = $('#settings-storage-status'), chipEl = $('#settings-storage-chip');
  if (status) status.textContent = storageBlocked ? 'Blocked. Role, settings and user changes stay in this tab only and will be lost when you reload.' : 'Available. Only the role, settings and edited user list are saved in this browser.';
  if (chipEl) chipEl.innerHTML = storageBlocked ? chip('Blocked', 'chip-amber', 'alert-triangle') : chip('Available', 'chip-ink', 'check');
}

function renderSignIn() {
  closePopover({ restoreFocus: false });
  closeSearch();
  stopPlayerTimer();
  const shell = $('#app-shell'), signin = $('#signin-view');
  if (shell) shell.hidden = true;
  if (signin) { signin.hidden = false; signin.innerHTML = signInHTML(); }
  const skip = $('#skip-link'); if (skip) skip.setAttribute('href', '#signin-main');
  document.title = 'Sign in — Provenance';
  setupSignIn();
  const themeBtn = $('#signin-theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  updateThemeButtons();
  writingRuntime = null;
}

function renderRoute(opts) {
  const o = opts || {};
  const focusMain = o.focusMain !== false;
  const path = getRoutePath();
  const u = currentUser();
  const shell = $('#app-shell'), signin = $('#signin-view'), main = $('#main-content'), skip = $('#skip-link');

  if (!u && path !== '/') {
    closeAllDialogs();
    location.replace('#/');
    return;
  }
  if (u && path === '/') {
    location.hash = '#/overview';
    return;
  }
  if (!u) {
    renderSignIn();
    return;
  }
  if (path === '/writing' || path === '/coding') {
    location.replace('#/assignments');
    return;
  }

  closePopover({ restoreFocus: false });
  closeSearch();
  const route = resolveRoute(path, u.role);
  const seq = ++routeSeq;
  if (shell) shell.hidden = false;
  if (signin) { signin.hidden = true; signin.innerHTML = ''; }
  if (skip) skip.setAttribute('href', '#main-content');

  const accessDenied = route.roles && !route.roles.includes(u.role);
  const activeKey = accessDenied ? null : route.key;
  renderChrome(route, activeKey);
  document.title = route.title + ' — Provenance';

  if (route.page !== 'replay-player') stopPlayerTimer();
  if (route.page !== 'writing' && route.page !== 'assignment-workspace') writingRuntime = null;

  let html = '';
  let page = route.page;
  try {
    if (accessDenied) {
      html = accessDeniedHTML();
      page = 'access';
    } else if (route.page === 'not-found') {
      html = systemNotFoundPage();
    } else if (route.page === 'overview') html = overviewPage(u.role);
    else if (route.page === 'courses') html = coursesPage(u.role);
    else if (route.page === 'course-detail') {
      const course = getCourse(route.courseId);
      const allowed = course && coursesForCurrentUser().some(x => x.id === course.id);
      html = allowed ? courseDetailPage(course.id, route.courseTab) : courseMissingPage();
    }
    else if (route.page === 'students') html = studentsPage(u.role);
    else if (route.page === 'assignments') html = assignmentsPage(u.role);
    else if (route.page === 'assignment-workspace') {
      const a = getAssignment(route.assignmentId);
      const allowed = a && assignmentsForCurrentUser().some(x => x.id === a.id);
      if (!allowed) html = assignmentWorkspaceMissing();
      else {
        const type = a.type || 'Essay';
        if (type === 'Coding') {
          const match = state.projects.find(p => (p.language || '') === assignmentLanguage(a));
          if (match) {
            ui.lab.projectId = match.id;
            if (!match.files.some(f => f.name === ui.lab.file)) ui.lab.file = match.files[0].name;
          }
          html = codingPage(true);
        }
        else if (type === 'Other') html = writingPage(u.role, { assignmentId: a.id, other: true });
        else html = writingPage(u.role, { assignmentId: a.id });
      }
    }
    else if (page === 'integrity') html = integrityPage();
    else if (route.page === 'sessions') html = sessionsPage();
    else if (route.page === 'replay-library') html = replayLibraryPage();
    else if (route.page === 'replay-player') {
      const saved = savedReplayStep(route.replayId);
      const startStep = state.settings.replayConsent && saved >= 0 ? saved : 0;
      html = replayPlayerPage(route.replayId, startStep);
    }
    else if (route.page === 'reports') html = reportsPage();
    else if (route.page === 'users') html = usersPage();
    else if (route.page === 'audit') html = auditPage();
    else if (route.page === 'activity') html = activityPage(u.role);
    else if (route.page === 'settings') html = settingsPage();
    else html = systemNotFoundPage();
  } catch (err) {
    console.error(err);
    html = systemErrorPage();
    page = 'error';
  }
  if (seq !== routeSeq) return;
  const pastTerm = isSelectedTermPast();
  if (pastTerm) {
    html = '<div class="page-stack"><div class="banner banner-neutral term-past-banner" role="status">' + icon('lock') + '<p>This term is past. Records are read-only.</p></div>' + html + '</div>';
  }
  if (main) main.classList.toggle('is-replay-page', page === 'replay-player' && !pastTerm && !accessDenied && !!(route.replayId && getReplay(route.replayId)));
  if (main) main.innerHTML = html;
  window.scrollTo(0, 0);
  if (main && page === 'course-detail' && ui.courses.focusTab) {
    const tabEl = $('.course-tabs [aria-selected="true"]');
    if (tabEl) tabEl.focus({ preventScroll: true });
    ui.courses.focusTab = false;
  } else if (ui.courses.focusTab) {
    ui.courses.focusTab = false;
  }
  if (main) {
    if (page === 'access') {
      if (focusMain && !dialogStack.length) { const h = $('#access-title'); if (h) h.focus({ preventScroll: true }); }
    } else if (focusMain && !dialogStack.length) {
      const h = main.querySelector('h1');
      if (h) h.focus({ preventScroll: false });
    }
  }
  try {
    if (page === 'courses') setupCoursesFilters();
    else if (page === 'course-detail') setupWorkspaceTabs('.course-tabs');
    else if (page === 'students') setupStudentsFilters();
    else if (page === 'assignments') setupAssignmentsFilters();
    else if (page === 'integrity') setupIntegrityFilters();
    else if (page === 'users') setupUsersFilters();
    else if (page === 'audit') setupAuditFilters();
    else if (page === 'sessions') setupSessionsFilters();
    else if (page === 'replay-library') setupReplayFilters();
    else if (page === 'replay-player' && route.replayId && getReplay(route.replayId)) {
      const saved = savedReplayStep(route.replayId);
      const startStep = state.settings.replayConsent && saved >= 0 ? saved : 0;
      setupReplayPlayer(route.replayId, startStep);
    }
    else if (page === 'writing') setupWritingPage();
    else if (page === 'assignment-workspace' && $('#writing-editor')) setupWritingPage();
    else if (page === 'assignment-workspace' && $('.lab-workspace-tabs')) { setupWorkspaceTabs('.lab-workspace-tabs'); setupLabProject(); }
    else if (page === 'settings') setupSettingsPage();
  } catch (err) {
    console.error(err);
    if (main) main.innerHTML = systemErrorPage();
    page = 'error';
  }
  if (main) enhanceTables(main);
}

function setupShellEvents() {
  const menu = $('#menu-btn'), close = $('#drawer-close'), scrim = $('#drawer-scrim'), toggle = $('#sidebar-toggle');
  if (menu) menu.addEventListener('click', () => { if (drawerOpen) closeDrawer(); else openDrawer(); });
  if (close) close.addEventListener('click', () => closeDrawer());
  if (scrim) scrim.addEventListener('click', () => closeDrawer());
  if (toggle) toggle.addEventListener('click', toggleSidebarCollapsed);
  const themeBtn = $('#theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  const bell = $('#bell-btn');
  if (bell) bell.addEventListener('click', () => openPopover('notifications', bell));
  ['#sidebar-account', '#topbar-account'].forEach(sel => {
    const btn = $(sel);
    if (btn) btn.addEventListener('click', () => openPopover('account', btn));
  });
  const search = $('#global-search');
  if (search) {
    search.addEventListener('input', onSearchInput);
    search.addEventListener('search', onSearchInput);
    search.addEventListener('keydown', searchKeydown);
  }
  if (drawerQuery.addEventListener) drawerQuery.addEventListener('change', syncSidebarMode);

  document.addEventListener('keydown', () => { lastInputWasKeyboard = true; }, true);
  document.addEventListener('pointerdown', () => { lastInputWasKeyboard = false; }, true);

  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      if (actionEl.disabled) return;
      if (isSelectedTermPast() && MUTATING_ACTIONS[actionEl.dataset.action]) {
        showToast('This term is past. Records are read-only.', { tone: 'info' });
        return;
      }
      const fn = actions[actionEl.dataset.action];
      if (fn) {
        e.preventDefault();
        fn(actionEl, e);
        return;
      }
    }
    const navEl = e.target.closest('a[data-nav], a.nav-link');
    if (navEl) {
      const wasOpen = drawerOpen;
      if (wasOpen) closeDrawer({ restoreFocus: false });
      const href = navEl.getAttribute('href');
      if (wasOpen && href === (location.hash || '#/')) {
        setTimeout(() => {
          const h = $('#access-title') || ($('#main-content') ? $('#main-content').querySelector('h1') : null);
          if (h) h.focus({ preventScroll: true });
          else { const mb = $('#menu-btn'); if (mb) mb.focus({ preventScroll: true }); }
        }, 0);
      }
    }
  });

  window.addEventListener('hashchange', () => { renderRoute({ focusMain: true }); });
}

function boot() {
  applyTheme();
  hydrateStaticIcons();
  updateThemeButtons();
  state = initState();
  setupShellEvents();
  syncSidebarMode();
  syncSearchPlaceholder();
  window.addEventListener('resize', syncSearchPlaceholder);
  renderRoute({ focusMain: false });
}

boot();
})();
