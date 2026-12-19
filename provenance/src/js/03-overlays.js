/* ============================================================
   Toasts, live region, and focus traps
   ============================================================ */
let toastTimer = null;
function showToast(message, opts) {
  const o = opts || {};
  const region = $('#toast-region');
  if (!region) return;
  clearTimeout(toastTimer);
  const el = document.createElement('div');
  el.className = 'toast' + (lastInputWasKeyboard ? ' no-motion' : '');
  const iconName = o.tone === 'error' ? 'alert-circle' : (o.tone === 'info' ? 'info' : 'check');
  el.innerHTML = icon(iconName, 'icon-sm') + '<span>' + esc(message) + '</span>';
  region.innerHTML = '';
  region.appendChild(el);
  toastTimer = setTimeout(() => {
    if (!el.isConnected) return;
    el.classList.add('is-leaving');
    setTimeout(() => { if (el.isConnected) el.remove(); }, 220);
  }, 3400);
}
let announceTimer = null;
function announce(message) {
  const region = $('#live-region');
  if (!region) return;
  clearTimeout(announceTimer);
  region.textContent = '';
  announceTimer = setTimeout(() => { region.textContent = message; }, 40);
}

const trapStack = [];
function focusableIn(container) {
  if (!container) return [];
  const nodes = $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container);
  return nodes.filter(el => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden');
}
function pushTrap(config) {
  const trap = Object.assign({ container: config.container, onEscape: config.onEscape || (() => {}) }, config);
  trapStack.push(trap);
  return trap;
}
function popTrap(trap) {
  const i = trapStack.indexOf(trap);
  if (i !== -1) trapStack.splice(i, 1);
}
document.addEventListener('keydown', (e) => {
  const top = trapStack[trapStack.length - 1];
  if (!top) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    top.onEscape(e);
    return;
  }
  if (e.key === 'Tab') {
    const list = focusableIn(top.container);
    if (!list.length) {
      e.preventDefault();
      if (typeof top.container.focus === 'function') top.container.focus();
      return;
    }
    const first = list[0], last = list[list.length - 1];
    const active = document.activeElement;
    const inside = top.container.contains(active);
    if (e.shiftKey) {
      if (!inside || active === first) { e.preventDefault(); last.focus(); }
    } else if (!inside || active === last) {
      e.preventDefault(); first.focus();
    }
  }
});

/* ============================================================
   Shared dialog engine — used by every dialog
   ============================================================ */
const dialogStack = [];
let dialogSeq = 0;
let pendingDialogFocus = null;

function dialogFocusable(el) {
  return !!(el && el.isConnected && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
}

function openDialog(cfg) {
  if (!dialogStack.length) pendingDialogFocus = null;
  const size = cfg.size === 'slim' ? 'slim' : (cfg.size === 'wide' ? 'wide' : 'default');
  const idNum = ++dialogSeq;
  const layer = document.createElement('div');
  layer.className = 'dialog-layer' + motion();
  layer.dataset.dialogId = cfg.id || 'dialog';
  const titleId = 'dlg-title-' + idNum;
  const subtitleId = cfg.subtitle ? ('dlg-sub-' + idNum) : '';
  layer.innerHTML =
    '<div class="dialog-backdrop" data-dialog-dismiss></div>' +
    '<section class="dialog-panel dialog-' + size + '" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '"' + (subtitleId ? ' aria-describedby="' + subtitleId + '"' : '') + ' tabindex="-1">' +
      '<header class="dialog-header">' +
        '<div><h2 class="dialog-title" id="' + titleId + '">' + esc(cfg.title || '') + '</h2>' +
        (cfg.subtitle ? '<p class="small dialog-subtitle" id="' + subtitleId + '">' + esc(cfg.subtitle) + '</p>' : '') + '</div>' +
        '<button type="button" class="icon-btn dialog-close" data-dialog-close aria-label="Close dialog">' + icon('x') + '</button>' +
      '</header>' +
      '<div class="dialog-body">' + (cfg.body || '') + '</div>' +
      '<footer class="dialog-footer">' + (cfg.footer || '<button type="button" class="btn btn-secondary" data-dialog-close>Close dialog</button>') + '</footer>' +
    '</section>';
  const panel = $('.dialog-panel', layer);
  const trigger = cfg.trigger || (document.activeElement && document.activeElement !== document.body ? document.activeElement : null);
  layer._cfg = Object.assign({}, cfg, { trigger: trigger });

  const trap = pushTrap({
    container: panel,
    onEscape: () => requestCloseDialog(layer)
  });
  layer._trap = trap;

  layer.addEventListener('click', (e) => {
    if (e.target.closest('[data-dialog-dismiss]') || e.target.closest('[data-dialog-close]')) {
      e.preventDefault();
      requestCloseDialog(layer);
    }
  });

  $('#dialog-root').appendChild(layer);
  enhanceTables(layer);
  dialogStack.push(layer);

  const api = {
    layer: layer,
    panel: panel,
    close: (force) => closeDialog(layer, force),
    requestClose: () => requestCloseDialog(layer)
  };
  if (typeof cfg.onMount === 'function') cfg.onMount(layer, api);

  let target = null;
  if (cfg.initialFocus) target = $(cfg.initialFocus, layer);
  if (!target) {
    const bodyFocusable = focusableIn($('.dialog-body', layer));
    target = bodyFocusable[0] || panel;
  }
  if (target) target.focus({ preventScroll: false });
  return api;
}

function requestCloseDialog(layer) {
  if (!layer || layer._closed) return;
  const cfg = layer._cfg;
  if (typeof cfg.isDirty === 'function' && cfg.isDirty()) {
    openConfirm({
      title: 'Discard changes?',
      message: 'This form has input that has not been saved. If you discard changes, that input is lost.',
      confirmLabel: 'Discard changes',
      cancelLabel: 'Keep editing',
      danger: true,
      onConfirm: () => { closeDialog(layer, true); }
    });
    return;
  }
  closeDialog(layer);
}

function closeDialog(layer, force) {
  if (!layer || layer._closed) return;
  if (!force && layer._cfg && typeof layer._cfg.isDirty === 'function' && layer._cfg.isDirty()) {
    requestCloseDialog(layer);
    return;
  }
  layer._closed = true;
  popTrap(layer._trap);
  const i = dialogStack.indexOf(layer);
  if (i !== -1) dialogStack.splice(i, 1);
  const cfg = layer._cfg || {};
  if (typeof cfg.onClose === 'function') cfg.onClose();
  const trigger = cfg.trigger;
  layer.remove();
  if (!trapStack.length) {
    const target = dialogFocusable(trigger) ? trigger : (dialogFocusable(pendingDialogFocus) ? pendingDialogFocus : null);
    pendingDialogFocus = null;
    if (target) {
      target.focus({ preventScroll: true });
    } else {
      const main = $('#main-content');
      if (main && !$('#app-shell').hidden) main.focus({ preventScroll: true });
    }
  } else if (dialogFocusable(trigger)) {
    // A parent dialog is closing below a confirm. Remember where focus should
    // land once the remaining dialog closes.
    pendingDialogFocus = trigger;
  }
}

function openConfirm(o) {
  const confirmName = o.confirmLabel || 'Confirm action';
  openDialog({
    id: 'confirm',
    size: 'slim',
    title: o.title || 'Confirm action',
    body: '<p class="measure">' + esc(o.message || '') + '</p>',
    footer: '<button type="button" class="btn btn-secondary" data-dialog-close>' + esc(o.cancelLabel || 'Go back') + '</button>' +
      '<button type="button" class="btn ' + (o.danger ? 'btn-danger' : 'btn-primary') + '" data-confirm-yes>' + esc(confirmName) + '</button>',
    initialFocus: '[data-dialog-close]',
    onMount: (layer, api) => {
      $('[data-confirm-yes]', layer).addEventListener('click', () => {
        let result = true;
        if (typeof o.onConfirm === 'function') result = o.onConfirm(api);
        if (result !== false) {
          api.close(true);
          if (typeof o.after === 'function') o.after();
        }
      });
    }
  });
}

/* ============================================================
   Form validation helpers
   ============================================================ */
function fieldControl(form, name) {
  const f = form.elements[name];
  if (!f) return null;
  if (f.nodeType === 1) return f;
  return f[0] || null;
}
function focusField(form, name) {
  const el = fieldControl(form, name);
  if (el) { el.focus({ preventScroll: false }); if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
}
function renderFormErrors(form, errors, opts) {
  const focus = !!(opts && opts.focus);
  const keys = Object.keys(errors);
  $$('.field-error', form).forEach(el => {
    el.hidden = true;
    const text = el.querySelector('span:last-child');
    if (text) text.textContent = '';
  });
  $$('[aria-invalid="true"]', form).forEach(el => {
    el.removeAttribute('aria-invalid');
    if (el.dataset.baseDescribedby !== undefined) {
      const base = el.dataset.baseDescribedby;
      if (base) el.setAttribute('aria-describedby', base); else el.removeAttribute('aria-describedby');
    }
  });
  const summary = $('.error-summary', form);
  if (summary) {
    summary.hidden = true;
    const list = $('ul', summary);
    if (list) list.innerHTML = '';
  }
  keys.forEach(name => {
    const errEl = form.querySelector('[data-error-for="' + name + '"]');
    const el = fieldControl(form, name);
    if (errEl) {
      errEl.id = form.id + '-err-' + name;
      errEl.hidden = false;
      const text = errEl.querySelector('span:last-child');
      if (text) text.textContent = errors[name];
    }
    if (el) {
      if (el.dataset.baseDescribedby === undefined) el.dataset.baseDescribedby = el.getAttribute('aria-describedby') || '';
      el.setAttribute('aria-invalid', 'true');
      if (errEl) {
        const base = el.dataset.baseDescribedby;
        el.setAttribute('aria-describedby', (base ? base + ' ' : '') + errEl.id);
      }
    }
  });
  if (keys.length > 1 && summary) {
    summary.hidden = false;
    const head = $('.error-summary-head span:last-child', summary);
    if (head) head.textContent = 'Fix ' + keys.length + ' fields before you continue.';
    const list = $('ul', summary);
    if (list) {
      list.innerHTML = keys.map(name => '<li><a href="#' + esc(form.id + '-err-' + name) + '" data-field-link="' + esc(name) + '">' + esc(errors[name]) + '</a></li>').join('');
      $$('a[data-field-link]', list).forEach(a => {
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          focusField(form, a.dataset.fieldLink);
        });
      });
    }
  }
  if (focus) {
    if (keys.length > 1 && summary) {
      summary.focus({ preventScroll: false });
      if (summary.scrollIntoView) summary.scrollIntoView({ block: 'nearest' });
    } else if (keys.length === 1) {
      focusField(form, keys[0]);
    }
  }
}
function errorSummaryHTML() {
  return '<div class="error-summary" role="alert" tabindex="-1" hidden>' +
    '<div class="error-summary-head">' + icon('alert-circle', 'icon-sm') + '<span></span></div><ul></ul></div>';
}
function wireValidatedForm(form, validate, onValid) {
  let submitted = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitted = true;
    const errors = validate();
    renderFormErrors(form, errors, { focus: true });
    if (Object.keys(errors).length === 0) onValid();
  });
  const refresh = () => {
    if (!submitted) return;
    renderFormErrors(form, validate(), { focus: false });
  };
  form.addEventListener('input', refresh);
  form.addEventListener('change', refresh);
}

/* ============================================================
   Notifications and account popovers
   ============================================================ */
let openPopoverState = null;

function closePopover(opts) {
  const o = opts || {};
  if (!openPopoverState) return;
  const cur = openPopoverState;
  openPopoverState = null;
  document.removeEventListener('pointerdown', cur.outside, true);
  popTrap(cur.trap);
  if (cur.trigger) cur.trigger.setAttribute('aria-expanded', 'false');
  const trigger = cur.trigger;
  const el = cur.el;
  if (el && el.isConnected) el.remove();
  if (o.restoreFocus !== false && trigger && trigger.isConnected) trigger.focus({ preventScroll: true });
}

function positionPopover(el, trigger) {
  const r = trigger.getBoundingClientRect();
  const vw = window.innerWidth, vh = window.innerHeight;
  const w = el.offsetWidth, h = el.offsetHeight;
  let left;
  if (r.left + r.width / 2 < vw / 2) left = r.left;
  else left = r.right - w;
  left = clamp(left, 8, Math.max(8, vw - w - 8));
  let top;
  if (r.bottom + 8 + h > vh - 8) top = Math.max(8, r.top - h - 8);
  else top = r.bottom + 8;
  top = clamp(top, 8, Math.max(8, vh - h - 8));
  el.style.left = left + 'px';
  el.style.top = top + 'px';
  const originX = clamp(r.left + r.width / 2 - left, 0, w);
  const originY = clamp(r.top + r.height / 2 - top, 0, h);
  el.style.transformOrigin = originX + 'px ' + originY + 'px';
}

function openPopover(type, trigger) {
  if (openPopoverState && openPopoverState.type === type && openPopoverState.trigger === trigger) {
    closePopover();
    return;
  }
  closePopover({ restoreFocus: false });
  const el = document.createElement('div');
  el.className = 'popover' + motion();
  el.id = type === 'notifications' ? 'notif-popover' : 'account-popover';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', type === 'notifications' ? 'Notifications' : 'Account menu');
  el.setAttribute('tabindex', '-1');

  if (type === 'notifications') {
    const items = notificationItems();
    const unread = unreadCount();
    el.innerHTML = '<div class="popover-head"><h2 class="card-title">Notifications</h2><span class="small secondary">' + (unread ? unread + ' unread' : 'All caught up') + '</span></div>' +
      '<div class="popover-list">' + (items.length ? items.map(item => {
        const isRead = state.readNotifs.has(currentRole() + ':' + item.id);
        return '<button type="button" class="popover-item" data-action="notification-open" data-id="' + esc(item.id) + '" data-page="' + esc(item.page) + '"' + (item.caseId ? ' data-case="' + esc(item.caseId) + '"' : '') + (item.replayId ? ' data-replay="' + esc(item.replayId) + '"' : '') + (item.assignmentId ? ' data-assignment="' + esc(item.assignmentId) + '"' : '') + '>' +
          '<span class="unread-dot' + (isRead ? ' is-read' : '') + '" aria-hidden="true"></span>' +
          '<span class="popover-item-text"><span>' + (isRead ? '' : '<span class="sr-only">Unread. </span>') + esc(item.text) + '</span><span class="small popover-item-meta">' + esc(item.meta) + (isRead ? ' · Read' : '') + '</span></span></button>';
      }).join('') : '<div class="empty-state"><p>No notifications yet. New review requests and replays will appear here.</p></div>') + '</div>';
  } else {
    const u = currentUser();
    if (!u) return;
    el.innerHTML = '<div class="popover-profile"><span class="avatar" aria-hidden="true">' + esc(initials(u.name)) + '</span>' +
      '<span class="popover-profile-text"><span class="popover-profile-name">' + esc(u.name) + '</span><span class="small popover-profile-email">' + esc(u.email) + '</span><span>' + roleChip(u.role) + '</span></span></div><hr>' +
      '<div class="popover-list">' +
        '<button type="button" class="popover-item" data-action="open-role-settings">' + icon('shield', 'icon-sm') + '<span class="popover-item-text">Role settings</span></button>' +
        '<button type="button" class="popover-item" data-action="open-about-demo">' + icon('info', 'icon-sm') + '<span class="popover-item-text">About Provenance</span></button>' +
        '<button type="button" class="popover-item is-danger" data-action="reset-demo-ask">' + icon('rotate-ccw', 'icon-sm') + '<span class="popover-item-text">Reset data</span></button>' +
        '<button type="button" class="popover-item" data-action="signout">' + icon('logout', 'icon-sm') + '<span class="popover-item-text">Sign out</span></button>' +
      '</div>';
  }
  $('#popover-root').appendChild(el);
  el.classList.toggle('no-motion', lastInputWasKeyboard);
  positionPopover(el, trigger);
  trigger.setAttribute('aria-expanded', 'true');
  const outside = (ev) => {
    if (!openPopoverState) return;
    if (openPopoverState.el.contains(ev.target) || openPopoverState.trigger.contains(ev.target)) return;
    const otherTrigger = type === 'notifications' ? null : ev.target.closest('#sidebar-account, #topbar-account');
    if (otherTrigger) return;
    closePopover({ restoreFocus: false });
  };
  document.addEventListener('pointerdown', outside, true);
  const trap = pushTrap({ container: el, onEscape: () => closePopover() });
  openPopoverState = { type: type, el: el, trigger: trigger, trap: trap, outside: outside };
  const first = focusableIn(el)[0];
  if (first) first.focus({ preventScroll: true }); else el.focus({ preventScroll: true });
}
window.addEventListener('resize', () => {
  if (openPopoverState) closePopover({ restoreFocus: false });
  syncSidebarMode();
});

/* ============================================================
   Mobile navigation drawer
   ============================================================ */
let drawerOpen = false;
let drawerTrap = null;
let sidebarCollapsed = false;
const drawerQuery = window.matchMedia('(max-width: 940px)');

function applySidebarCollapse() {
  const shell = $('#app-shell'), sidebar = $('#sidebar'), toggle = $('#sidebar-toggle');
  const mobile = drawerQuery.matches;
  const collapsed = !mobile && sidebarCollapsed;
  if (shell) shell.classList.toggle('is-sidebar-collapsed', collapsed);
  if (sidebar) sidebar.classList.toggle('is-collapsed', collapsed);
  if (toggle) {
    toggle.hidden = mobile;
    toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    toggle.setAttribute('aria-label', collapsed ? 'Expand navigation' : 'Collapse navigation');
    toggle.title = collapsed ? 'Expand navigation' : 'Collapse navigation';
    toggle.innerHTML = icon(collapsed ? 'chevrons-right' : 'chevrons-left');
  }
  const brand = $('#sidebar-brand');
  if (brand) { if (collapsed) brand.title = 'Provenance home'; else brand.removeAttribute('title'); }
  $$('#nav-links .nav-link').forEach(a => {
    if (collapsed) a.title = a.dataset.label || a.textContent.trim();
    else a.removeAttribute('title');
  });
}
function toggleSidebarCollapsed() {
  if (drawerQuery.matches) return;
  sidebarCollapsed = !sidebarCollapsed;
  applySidebarCollapse();
}

function syncSidebarMode() {
  const sidebar = $('#sidebar');
  if (!sidebar) return;
  const mobile = drawerQuery.matches;
  if (!mobile) {
    if (drawerOpen) {
      drawerOpen = false;
      if (drawerTrap) { popTrap(drawerTrap); drawerTrap = null; }
    }
    sidebar.classList.remove('is-open', 'no-motion');
    sidebar.inert = false;
    sidebar.removeAttribute('aria-hidden');
    sidebar.removeAttribute('role');
    sidebar.removeAttribute('aria-modal');
    const scrim = $('#drawer-scrim'); if (scrim) scrim.hidden = true;
    const mb = $('#menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'false');
  } else if (!drawerOpen) {
    sidebar.inert = true;
    sidebar.setAttribute('aria-hidden', 'true');
    sidebar.classList.remove('is-open');
    sidebar.removeAttribute('role');
    sidebar.removeAttribute('aria-modal');
    const scrim = $('#drawer-scrim'); if (scrim) scrim.hidden = true;
    const mb = $('#menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'false');
  }
  applySidebarCollapse();
}
function openDrawer() {
  if (!drawerQuery.matches) return;
  const sidebar = $('#sidebar');
  if (!sidebar) return;
  closePopover({ restoreFocus: false });
  closeSearch();
  drawerOpen = true;
  sidebar.classList.toggle('no-motion', lastInputWasKeyboard);
  sidebar.classList.add('is-open');
  sidebar.inert = false;
  sidebar.removeAttribute('aria-hidden');
  sidebar.setAttribute('role', 'dialog');
  sidebar.setAttribute('aria-modal', 'true');
  sidebar.setAttribute('aria-label', 'Navigation');
  const scrim = $('#drawer-scrim'); if (scrim) scrim.hidden = false;
  const mb = $('#menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'true');
  drawerTrap = pushTrap({ container: sidebar, onEscape: () => closeDrawer() });
  const closeBtn = $('#drawer-close');
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}
function closeDrawer(opts) {
  const o = opts || {};
  if (!drawerOpen) return;
  const sidebar = $('#sidebar');
  drawerOpen = false;
  if (drawerTrap) { popTrap(drawerTrap); drawerTrap = null; }
  sidebar.classList.toggle('no-motion', lastInputWasKeyboard);
  sidebar.classList.remove('is-open');
  sidebar.inert = true;
  sidebar.setAttribute('aria-hidden', 'true');
  sidebar.removeAttribute('role');
  sidebar.removeAttribute('aria-modal');
  sidebar.setAttribute('aria-label', 'Sidebar');
  const scrim = $('#drawer-scrim'); if (scrim) scrim.hidden = true;
  const mb = $('#menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'false');
  if (o.restoreFocus !== false) { if (mb) mb.focus({ preventScroll: true }); }
}

/* ============================================================
   Global search
   ============================================================ */
const searchState = { open: false, results: [], active: -1, query: '' };

function buildSearchResults(query) {
  const q = query.trim().toLowerCase();
  const role = currentRole();
  if (!role || q.length < 2) return [];
  const has = (s) => String(s || '').toLowerCase().includes(q);
  const results = [];
  coursesForCurrentUser().filter(c => has(c.code + ' ' + c.title + ' ' + courseSection(c) + ' ' + c.term)).forEach(c => {
    results.push({ kind: 'course', id: c.id, type: 'Course', icon: 'book', title: c.code + ' · ' + c.title, meta: courseSection(c) + ' · ' + c.term });
  });
  if (role === 'Instructor' || role === 'Student') {
    assignmentsForCurrentUser().filter(a => {
      const c = getCourse(a.courseId);
      return has(a.title + ' ' + (c ? c.code + ' ' + c.title : ''));
    }).forEach(a => {
      const c = getCourse(a.courseId);
      results.push({ kind: 'assignment', id: a.id, type: 'Assignment', icon: 'file-text', title: a.title, meta: (c ? c.code : '') + ' · Due ' + fmtDue(a.dueAt) });
    });
  }
  if (role === 'Administrator') {
    state.users.filter(u => has(u.name + ' ' + u.email + ' ' + u.role)).forEach(u => {
      results.push({ kind: 'person', id: u.id, type: 'Person', icon: 'user', title: u.name, meta: u.email + ' · ' + u.role + (u.active ? '' : ' · Inactive') });
    });
  }
  if (role === 'Instructor') {
    assignmentsForCurrentUser().forEach(a => {
      (a.submissions || []).forEach(s => {
        const st = getUser(s.studentId); const c = getCourse(a.courseId);
        if (has((st ? st.name : '') + ' ' + a.title)) {
          results.push({ kind: 'submission', id: a.id + '::' + s.studentId, type: 'Submission', icon: 'clipboard-check', title: (st ? st.name : 'Student') + ' · ' + a.title, meta: (c ? c.code : '') + ' · ' + s.words + ' words · Submitted ' + fmtShort(s.submittedAt) });
        }
      });
    });
  }
  if (role === 'Student') {
    assignmentsForCurrentUser().forEach(a => {
      (a.submissions || []).filter(s => s.studentId === state.session.userId).forEach(s => {
        const c = getCourse(a.courseId);
        results.push({ kind: 'submission', id: a.id + '::' + s.studentId, type: 'Submission', icon: 'clipboard-check', title: a.title, meta: (c ? c.code : '') + ' · ' + s.words + ' words · Submitted ' + fmtShort(s.submittedAt) });
      });
    });
  }
  if (role === 'Student') {
    termSessions().filter(s => { const c = getCourse(s.courseId); return has(s.title + ' ' + s.summary + ' ' + (c ? c.code : '')); }).forEach(s => {
      const c = getCourse(s.courseId);
      results.push({ kind: 'replay', id: s.id, type: 'Session', icon: 'play', title: s.title, meta: (c ? c.code : '') + ' · ' + s.duration + ' · Replay' });
    });
  }
  if (role === 'Instructor') {
    termSessions().filter(s => s.instructorId === state.session.userId).filter(s => { const c = getCourse(s.courseId); return has(s.title + ' ' + s.summary + ' ' + (c ? c.code : '')); }).forEach(s => {
      const c = getCourse(s.courseId);
      results.push({ kind: 'session', id: s.id, type: 'Session', icon: 'monitor', title: s.title, meta: (c ? c.code : '') + ' · ' + s.duration + ' · Coding session' });
    });
  }
  return results.slice(0, 8);
}

function renderSearchResults() {
  const input = $('#global-search');
  const panel = $('#search-results');
  if (!input || !panel) return;
  if (!searchState.open) {
    panel.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-activedescendant', '');
    return;
  }
  if (!searchState.results.length) {
    panel.innerHTML = '<div class="search-empty">No matches. Try a course code, a name or a title.</div>';
  } else {
    panel.innerHTML = searchState.results.map((r, i) =>
      '<div class="search-result' + (i === searchState.active ? ' is-active' : '') + '" id="search-opt-' + i + '" role="option" aria-selected="' + (i === searchState.active ? 'true' : 'false') + '" data-action="search-choose" data-index="' + i + '">' +
        icon(r.icon, 'icon-sm') + '<span class="search-result-text"><span class="search-result-title">' + esc(r.title) + '</span><span class="small search-result-meta">' + esc(r.meta) + '</span></span><span class="small search-result-type">' + esc(r.type) + '</span></div>'
    ).join('');
  }
  panel.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  if (searchState.active >= 0) {
    input.setAttribute('aria-activedescendant', 'search-opt-' + searchState.active);
    const activeEl = $('#search-opt-' + searchState.active);
    if (activeEl && activeEl.scrollIntoView) activeEl.scrollIntoView({ block: 'nearest' });
  } else {
    input.setAttribute('aria-activedescendant', '');
  }
}

function closeSearch(opts) {
  const o = opts || {};
  const input = $('#global-search');
  searchState.open = false;
  searchState.active = -1;
  searchState.results = [];
  if (o.clear && input) input.value = '';
  const panel = $('#search-results');
  if (panel) panel.hidden = true;
  if (input) {
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-activedescendant', '');
  }
}

function onSearchInput() {
  const input = $('#global-search');
  if (!input) return;
  searchState.query = input.value;
  if (input.value.trim().length < 2) {
    closeSearch();
    return;
  }
  searchState.results = buildSearchResults(input.value);
  searchState.active = -1;
  searchState.open = true;
  renderSearchResults();
}

function searchKeydown(e) {
  const input = $('#global-search');
  if (!input) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!searchState.open || !searchState.results.length) return;
    e.preventDefault();
    const n = searchState.results.length;
    if (e.key === 'ArrowDown') searchState.active = (searchState.active + 1) % n;
    else searchState.active = (searchState.active - 1 + n) % n;
    renderSearchResults();
  } else if (e.key === 'Enter') {
    if (searchState.open && searchState.results.length) {
      e.preventDefault();
      const idx = searchState.active >= 0 ? searchState.active : 0;
      if (typeof actions['search-choose'] === 'function') actions['search-choose']({ dataset: { index: String(idx) } });
    }
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeSearch({ clear: true });
  }
}

document.addEventListener('pointerdown', (e) => {
  if (searchState.open) {
    const wrap = $('#search-wrap');
    if (wrap && !wrap.contains(e.target)) closeSearch();
  }
}, true);
