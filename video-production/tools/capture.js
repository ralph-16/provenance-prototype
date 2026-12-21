#!/usr/bin/env node
/* Capture real screens from provenance/outputs/provenance-prototype.html with the seeded demo data.
   - Desktop: 1440x900 viewport @2x; Phone: 390x844 viewport @2x (Asia/Manila timezone).
   - Capture-only clock pin: 2026-12-10 10:00 +08 (inside term t1), so the app treats the seeded term
     as current and its real mutation flows (create assignment, record, submit, explain) are enabled.
     No app source is modified.
   - Capture-only CSS: hides the sign-in fine print and demo account email lines (privacy) and turns
     off CSS transitions/animations for deterministic stills. All state changes are produced by
     real clicks, typing and app handlers. */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const CAPTURES = path.join(ROOT, 'captures');
const META_PATH = path.join(ROOT, 'captures', 'captures.json');
const EXE = process.env.HOME + '/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const APP = 'file://' + path.resolve(ROOT, '..', 'provenance', 'outputs', 'provenance-prototype.html');
fs.mkdirSync(CAPTURES, { recursive: true });

const VIEW = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 2 },
  phone: { width: 390, height: 844, deviceScaleFactor: 2 },
};
const EMAIL = { admin: 'admin@provenance.demo', instructor: 'instructor@provenance.demo', student: 'student@provenance.demo' };

let meta = {};
const only = process.argv.slice(2);
if (only.length && fs.existsSync(META_PATH)) {
  try { meta = JSON.parse(fs.readFileSync(META_PATH, 'utf8')); } catch (e) { meta = {}; }
}
const saveMeta = () => fs.writeFileSync(META_PATH, JSON.stringify(meta, null, 1));
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const errors = [];

const browser = await puppeteer.launch({
  executablePath: EXE, headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none', '--force-color-profile=srgb'],
});

async function newScene(view) {
  const page = await browser.newPage();
  page._view = view;
  await page.setViewport(VIEW[view]);
  await page.emulateTimezone('Asia/Manila');
  await page.evaluateOnNewDocument(() => {
    const FIXED = new Date('2026-12-10T10:00:00+08:00').getTime();
    const RealDate = Date;
    class MockDate extends RealDate {
      constructor(...args) { if (args.length === 0) super(FIXED); else super(...args); }
      static now() { return FIXED; }
    }
    window.Date = MockDate;
    const css = '.signin-fine,.demo-account-email{display:none!important}' +
      '*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}';
    const add = () => { const st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st); };
    if (document.documentElement) add(); else document.addEventListener('DOMContentLoaded', add, { once: true });
  });
  const client = await page.createCDPSession();
  await client.send('Page.setDownloadBehavior', { behavior: 'deny' }).catch(() => {});
  await page.goto(APP, { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle0' });
  await wait(900);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function waitToastGone(page) {
  for (let i = 0; i < 40; i++) {
    const has = await page.evaluate(() => !!document.querySelector('.toast'));
    if (!has) break;
    await wait(150);
  }
}

async function login(page, who) {
  await page.click(`[data-action="demo-signin"][data-email="${EMAIL[who]}"]`);
  await wait(900);
  await waitToastGone(page);
  await page.evaluate(() => document.fonts.ready);
}

async function go(page, hash) {
  await page.evaluate((h) => { location.hash = h; }, hash);
  await wait(750);
  await waitToastGone(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(120);
}

async function scrollTo(page, selector, block = 'start') {
  await page.evaluate((sel, b) => { const el = document.querySelector(sel); if (el) el.scrollIntoView({ block: b }); }, selector, block);
  await wait(200);
}

async function fill(page, selector, text) {
  await page.click(selector);
  await page.type(selector, text, { delay: 1 });
}

function resolveBox(v) {
  if (typeof v === 'string') return document.querySelector(v);
  if (v && v.sel && v.text) {
    const list = [...document.querySelectorAll(v.sel)];
    const root = list.find(e => (e.innerText || '').includes(v.text));
    if (!root) return null;
    return v.within ? root.querySelector(v.within) : root;
  }
  return null;
}

async function snap(page, name, boxMap = {}) {
  await wait(140);
  const data = await page.evaluate((map, resolveSrc) => {
    const ae = document.activeElement;
    if (ae && ae !== document.body && (ae.matches('h1') || ae.classList.contains('page-title'))) ae.blur();
    const resolve = eval('(' + resolveSrc + ')');
    const rect = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.x * 10) / 10, Math.round(r.y * 10) / 10, Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10]; };
    const boxes = {};
    for (const [k, v] of Object.entries(map)) {
      const el = resolve(v);
      if (el) boxes[k] = rect(el);
    }
    return {
      boxes, scrollY: Math.round(window.scrollY), scrollH: document.documentElement.scrollHeight,
      toast: ((document.querySelector('.toast') || {}).innerText || '').trim(),
      dialog: !!document.querySelector('.dialog-panel'),
    };
  }, boxMap, resolveBox.toString());
  const file = name + '.png';
  await page.screenshot({ path: path.join(CAPTURES, file) });
  meta[name] = { file: 'captures/' + file, view: page._view, ...data };
  saveMeta();
  console.log('shot', name, JSON.stringify(data.boxes), data.toast ? 'toast=' + data.toast.slice(0, 40) : '');
}

async function step(label, fn) {
  if (only.length && !only.some(o => label.startsWith(o))) return;
  try { await fn(); } catch (err) {
    console.error('FAILED', label, err.message.split('\n')[0]);
    errors.push({ label, error: err.message.split('\n')[0] });
  }
}

async function pressEscape(page) { await page.keyboard.press('Escape'); await wait(250); }

/* ============================== SIGN IN ============================== */
await step('signin', async () => {
  const p = await newScene('desktop');
  await snap(p, 'signin', { card: '.signin-card', demoList: '.demo-list', brand: '.signin-brand', cardTop: '.signin-form' });
  await p.close();
});

/* ============================== ADMIN ============================== */
await step('admin', async () => {
  const p = await newScene('desktop');
  await login(p, 'admin');
  await go(p, '/overview');
  await snap(p, 'admin_overview', {
    kpis: '.kpi-grid', bands: 'figure.card', states: 'section.card:has(.dist-row)',
    queue: 'section.card:has(.list-rows)', heading: '.page-heading', sidebar: '#sidebar'
  });
  // queue = review queue section; locate by text fallback
  await scrollTo(p, '.page-heading', 'start');
  const sections = await p.$$('section.card, figure.card');
  for (const s of sections) {
    const t = await p.evaluate(el => el.innerText.slice(0, 40), s);
    if (t.includes('Review queue')) {
      await p.evaluate(el => el.scrollIntoView({ block: 'start' }), s);
      await wait(250);
      await snap(p, 'admin_overview_queue', { queue: '.list-rows', heading: '.page-heading' });
      break;
    }
  }
  await go(p, '/users');
  await snap(p, 'admin_users', { addBtn: '[data-action="user-add"]', table: '.table-wrap', rows: '.data-table tbody' });
  await p.click('[data-action="user-add"]'); await wait(500);
  await fill(p, '#user-form input[name="name"]', 'Rina Domingo');
  await fill(p, '#user-form input[name="email"]', 'rina@provenance.demo');
  await p.select('#user-form select[name="role"]', 'Student');
  await fill(p, '#user-form input[name="unit"]', 'BA Literature, 2nd year');
  await snap(p, 'admin_adduser_form', { dialog: '[data-dialog-id="add-user"] .dialog-panel', name: '#user-form input[name="name"]', role: '#user-form select[name="role"]', save: '[data-dialog-id="add-user"] .dialog-footer .btn-primary' });
  await p.click('[data-dialog-id="add-user"] .dialog-footer .btn-primary'); await wait(700);
  await snap(p, 'admin_adduser_saved', {
    row: { sel: '#users-list tr, .data-table tbody tr', text: 'Rina Domingo' },
    table: '.data-table tbody', toast: '.toast', heading: '.page-heading'
  });
  await go(p, '/settings');
  await snap(p, 'admin_settings', { terms: 'section.card:has([data-action="term-new"])', termsCard: 'section.card', switches: '.settings-list', heading: '.page-heading' });
  await p.evaluate(() => { const el = [...document.querySelectorAll('section.card')].find(s => s.innerText.includes('Privacy controls')); if (el) el.scrollIntoView({ block: 'start' }); });
  await wait(250);
  await snap(p, 'admin_settings_privacy', { privacy: 'section.card:has(#setting-replay)', switches: '.settings-list', retention: 'select[name="setting-retention"]', saveRetention: '[data-action="save-retention"]' });
  await go(p, '/audit');
  await snap(p, 'admin_audit', { exportBtn: '#audit-export', table: '.table-wrap', firstRow: '.data-table tbody tr', search: '#audit-search' });
  await p.click('[data-action="open-audit-event"]'); await wait(500);
  await snap(p, 'admin_audit_event', { dialog: '[data-dialog-id="audit-event"] .dialog-panel', list: '[data-dialog-id="audit-event"] .detail-list' });
  await pressEscape(p);
  await p.click('#audit-export'); await wait(250);
  await snap(p, 'admin_audit_exported', { exportBtn: '#audit-export', toast: '.toast', table: '.table-wrap' });
  await p.close();
});

/* ============================== INSTRUCTOR ============================== */
await step('instructor', async () => {
  const p = await newScene('desktop');
  await login(p, 'instructor');
  await go(p, '/courses');
  await snap(p, 'instr_courses', { heading: '.page-heading', cards: '#course-list' });
  await go(p, '/courses/c1/assignments');
  await snap(p, 'instr_course_lit201', { tabs: '.course-tabs', heading: '.page-heading', main: '#main-content', groupUpcoming: '.assignment-group[aria-label="Upcoming assignments"]', groupPast: '.assignment-group[aria-label="Past due assignments"]' });
  await p.evaluate(() => { const g = [...document.querySelectorAll('.group-heading, h2, h3')].find(x => /past due/i.test(x.innerText)); if (g) g.scrollIntoView({ block: 'start' }); });
  await wait(250);
  await snap(p, 'instr_course_lit201_past', { tabs: '.course-tabs', main: '#main-content' });

  await go(p, '/assignments');
  await snap(p, 'instr_assignments', { createBtn: '[data-action="assignment-new"]', table: '#assignment-list', search: '#assignment-search', heading: '.page-heading' });
  await p.click('[data-action="assignment-new"]'); await wait(500);
  await snap(p, 'instr_assign_empty', { dialog: '[data-dialog-id="assignment-form"] .dialog-panel', courses: 'fieldset:has(input[name="courseCodes"])', sections: 'fieldset:has(input[name="sections"])' });
  await fill(p, '#assignment-form input[name="title"]', 'Reading journal: one passage');
  await fill(p, '#assignment-form textarea[name="instructions"]', 'Choose one passage from the chapter and write a short reading journal. Say what the passage shows, why it matters, and one question you still have.');
  await p.click('#assignment-form input[name="courseCodes"][value="LIT 305"]');
  await p.click('#assignment-form input[name="sections"][value="Section B"]');
  await wait(200);
  await p.evaluate(() => { const el = document.querySelector('#assignment-form fieldset'); if (el) el.scrollIntoView({ block: 'start' }); });
  await wait(200);
  await snap(p, 'instr_assign_filled', {
    dialog: '[data-dialog-id="assignment-form"] .dialog-panel', courses: 'fieldset:has(input[name="courseCodes"])',
    sections: 'fieldset:has(input[name="sections"])', save: '[data-dialog-id="assignment-form"] .dialog-footer .btn-primary',
    courseLIT201: '#assignment-form input[name="courseCodes"][value="LIT 201"]',
    courseLIT305: '#assignment-form input[name="courseCodes"][value="LIT 305"]',
    secA: '#assignment-form input[name="sections"][value="Section A"]', secB: '#assignment-form input[name="sections"][value="Section B"]'
  });
  await p.click('[data-dialog-id="assignment-form"] .dialog-footer .btn-primary'); await wait(800);
  await snap(p, 'instr_assign_saved', {
    row: { sel: '#assignment-list tr', text: 'Reading journal: one passage' },
    table: '#assignment-list', toast: '.toast', heading: '.page-heading'
  });
  await p.evaluate(() => { const tr = [...document.querySelectorAll('#assignment-list tr')].find(tr => tr.innerText.includes('Reading journal')); if (tr) tr.scrollIntoView({ block: 'center' }); });
  await wait(250);
  await snap(p, 'instr_assign_saved_row', {
    row: { sel: '#assignment-list tr', text: 'Reading journal: one passage' },
    table: '#assignment-list', toast: '.toast'
  });

  await go(p, '/integrity');
  await snap(p, 'instr_integrity', { row2041: { sel: '.data-table tbody tr', text: 'IN-2041' }, table: '.table-wrap', heading: '.page-heading', search: '#integrity-search' });
  await p.click('[data-action="open-case"][data-id="IN-2041"]'); await wait(600);
  await snap(p, 'instr_case_top', {
    dialog: '[data-dialog-id="case-review"] .dialog-panel', body: '[data-dialog-id="case-review"] .dialog-body',
    signalCard: '[data-dialog-id="case-review"] .notice-card', score: '[data-dialog-id="case-review"] .signal-score',
    band: '[data-dialog-id="case-review"] .signal-score-row .chip', reasons: '[data-dialog-id="case-review"] .signal-reasons'
  });
  await p.evaluate(() => { const b = document.querySelector('[data-dialog-id="case-review"] .dialog-body'); if (b) b.scrollTop = b.scrollHeight; });
  await wait(300);
  await snap(p, 'instr_case_bottom', {
    dialog: '[data-dialog-id="case-review"] .dialog-panel', body: '[data-dialog-id="case-review"] .dialog-body',
    decision: '[data-dialog-id="case-review"] input[name="decision"][value="Clear flag"]',
    decisionField: '[data-dialog-id="case-review"] fieldset', note: '#f-note',
    save: '[data-dialog-id="case-review"] .dialog-footer .btn-primary'
  });
  await p.click('[data-dialog-id="case-review"] input[name="decision"][value="Clear flag"]');
  await fill(p, '#f-note', 'I reviewed the draft with Ariana. The signal reflects pasted template text, and her explanation matches the document history. No follow-up is needed.');
  await wait(200);
  await snap(p, 'instr_case_decision', {
    dialog: '[data-dialog-id="case-review"] .dialog-panel', body: '[data-dialog-id="case-review"] .dialog-body',
    decisionField: '[data-dialog-id="case-review"] fieldset', note: '#f-note',
    save: '[data-dialog-id="case-review"] .dialog-footer .btn-primary', clear: '[data-dialog-id="case-review"] input[name="decision"][value="Clear flag"]'
  });
  await p.click('[data-dialog-id="case-review"] .dialog-footer .btn-primary'); await wait(800);
  await snap(p, 'instr_case_saved', {
    row2041: { sel: '.data-table tbody tr', text: 'IN-2041' },
    rowChip: { sel: '.data-table tbody tr', text: 'IN-2041', within: '.chip' },
    table: '.table-wrap', toast: '.toast', heading: '.page-heading'
  });

  await go(p, '/sessions');
  await snap(p, 'instr_sessions', { startBtn: '[data-action="recording-start"]', kpis: '.kpi-grid', table: '.table-wrap', heading: '.page-heading' });
  await p.click('[data-action="recording-start"]'); await wait(500);
  await snap(p, 'instr_start_empty', { dialog: '[data-dialog-id="start-recording"] .dialog-panel', title: '#start-recording-form input[name="title"]', course: '#start-recording-form select[name="courseId"]', language: '#start-recording-form select[name="language"]' });
  await fill(p, '#start-recording-form input[name="title"]', 'Counting words with Python');
  await p.select('#start-recording-form select[name="courseId"]', 'c2');
  await p.select('#start-recording-form select[name="language"]', 'Python');
  await snap(p, 'instr_start_filled', { dialog: '[data-dialog-id="start-recording"] .dialog-panel', title: '#start-recording-form input[name="title"]', course: '#start-recording-form select[name="courseId"]', language: '#start-recording-form select[name="language"]', save: '[data-dialog-id="start-recording"] .dialog-footer .btn-primary' });
  await p.click('[data-dialog-id="start-recording"] .dialog-footer .btn-primary'); await wait(800);
  await snap(p, 'instr_recording_live', { recCard: 'section.card:has([data-action="checkpoint-capture"])', captureBtn: '[data-action="checkpoint-capture"]', finishBtn: '[data-action="recording-finish"]', heading: '.page-heading' });
  await p.click('[data-action="checkpoint-capture"]'); await wait(500);
  await fill(p, '#checkpoint-form input[name="title"]', 'Split the sample text into words');
  await fill(p, '#checkpoint-form textarea[name="note"]', 'Take the paragraph, lowercase it and split on spaces so each word can be counted.');
  await fill(p, '#checkpoint-form textarea[name="code"]', 'words = text.lower().split()\nprint(len(words))');
  await snap(p, 'instr_checkpoint_form', { dialog: '[data-dialog-id="capture-checkpoint"] .dialog-panel', title: '#checkpoint-form input[name="title"]', note: '#checkpoint-form textarea[name="note"]', save: '[data-dialog-id="capture-checkpoint"] .dialog-footer .btn-primary' });
  await p.click('[data-dialog-id="capture-checkpoint"] .dialog-footer .btn-primary'); await wait(700);
  await snap(p, 'instr_checkpoint_saved', { recCard: 'section.card:has([data-action="checkpoint-capture"])', list: '.list-rows', captureBtn: '[data-action="checkpoint-capture"]', finishBtn: '[data-action="recording-finish"]', toast: '.toast' });
  await p.click('[data-action="checkpoint-capture"]'); await wait(500);
  await fill(p, '#checkpoint-form input[name="title"]', 'Count each word in a dictionary');
  await fill(p, '#checkpoint-form textarea[name="note"]', 'Loop over the words and add one to each count.');
  await fill(p, '#checkpoint-form textarea[name="code"]', 'counts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1');
  await p.click('[data-dialog-id="capture-checkpoint"] .dialog-footer .btn-primary'); await wait(700);
  await snap(p, 'instr_recording_two', { recCard: 'section.card:has([data-action="checkpoint-capture"])', list: '.list-rows', finishBtn: '[data-action="recording-finish"]' });
  await p.click('[data-action="recording-finish"]'); await wait(800);
  await snap(p, 'instr_sessions_saved', {
    row: { sel: '.data-table tbody tr', text: 'Counting words with Python' },
    table: '.table-wrap', toast: '.toast', kpis: '.kpi-grid', heading: '.page-heading'
  });

  await go(p, '/reports');
  await snap(p, 'instr_reports', { exportBtn: '[data-action="export-reports"]', kpis: '.kpi-grid', charts: '.grid-2', heading: '.page-heading' });
  const table = await p.$('section.card:has(.data-table)');
  if (table) { await p.evaluate(el => el.scrollIntoView({ block: 'start' }), table); await wait(250); }
  await snap(p, 'instr_reports_table', { table: '.data-table', heading: '.page-heading' });
  await p.evaluate(() => window.scrollTo(0, 0)); await wait(200);
  await p.click('[data-action="export-reports"]'); await wait(250);
  await snap(p, 'instr_reports_exported', { exportBtn: '[data-action="export-reports"]', toast: '.toast', kpis: '.kpi-grid' });
  await p.close();
});

/* ============================== STUDENT (desktop captures for promo) ============================== */
const ESSAY_1 = 'In the opening chapter, the archive is not a quiet room. It is a place where memory is sorted, labelled and sometimes set aside. The narrator reads the shelves the way a stranger reads a map: slowly, and with care for what has been left out.';
const PASTE_1 = ' The archive keeps what the institution decides to remember and forget.';
const PASTE_2 = ' What is left out of the archive still shapes the story.';

async function typeEssay(p, editorSel, typed, pasted) {
  await p.click(editorSel);
  await p.type(editorSel, typed, { delay: 1 });
  await wait(150);
  await p.evaluate((sel, quote) => {
    const editor = document.querySelector(sel);
    editor.focus();
    const selObj = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
    selObj.removeAllRanges();
    selObj.addRange(range);
    const dt = new DataTransfer();
    dt.setData('text/plain', quote);
    editor.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  }, editorSel, pasted);
  await wait(250);
}

await step('student_desktop', async () => {
  const p = await newScene('desktop');
  await login(p, 'student');
  await go(p, '/assignments/a1');
  await snap(p, 'student_a1_empty', {
    editor: '#writing-editor', signal: 'section.card:has(#signal-body)', signalBody: '#signal-body',
    signalCard: 'aside.writing-side section.card', how: '[data-action="open-how-signals"]',
    submit: '[data-action="writing-submit"]', heading: '.page-heading'
  });
  await typeEssay(p, '#writing-editor', ESSAY_1, PASTE_1);
  await snap(p, 'student_a1_typed', {
    editor: '#writing-editor', signal: 'section.card:has(#signal-body)', signalBody: '#signal-body',
    signalCard: 'aside.writing-side section.card', score: '.signal-score', band: '.signal-score-row .chip',
    reasons: '.signal-reasons', how: '[data-action="open-how-signals"]', count: '#writing-count'
  });
  await p.evaluate(() => { const ed = document.querySelector('#writing-editor'); ed.scrollTop = ed.scrollHeight; ed.scrollIntoView({ block: 'center' }); });
  await wait(250);
  await snap(p, 'student_a1_typed_end', { editor: '#writing-editor', count: '#writing-count', meta: '#writing-meta', submit: '[data-action="writing-submit"]' });
  await p.evaluate(() => window.scrollTo(0, 0)); await wait(150);
  await p.click('[data-action="open-how-signals"]'); await wait(500);
  await snap(p, 'student_how_signals', { dialog: '.dialog-panel', body: '.dialog-body' });
  await pressEscape(p);

  await go(p, '/assignments/a8');
  await snap(p, 'student_a8_editor', {
    runBtn: '[data-action="lab-run"]', output: '#lab-console-text', consoleBox: '#lab-console',
    editorBox: '.lab-editor', preview: '.lab-preview-col', project: '#lab-project', heading: '.page-heading'
  });
  await p.click('[data-action="lab-run"]'); await wait(1500);
  await snap(p, 'student_a8_ran', { runBtn: '[data-action="lab-run"]', output: '#lab-console-text', consoleBox: '#lab-console', outputTab: '#lab-tab-Output', editorBox: '.lab-editor', preview: '.lab-preview-col' });
  await p.click('#lab-ws-tab-files'); await wait(400);
  await snap(p, 'student_a8_files', { folder: '.project-folder-card', preview: '#lab-file-preview', files: '.project-files', tabs: '.lab-workspace-tabs' });

  await go(p, '/replay/rs104');
  await wait(500);
  await snap(p, 'student_replay_initial', {
    controls: '.replay-player-controls', play: '#replay-play', copy: '#replay-copy-instructor',
    instructorPane: '#pane-instructor', studentPane: '#pane-student', range: '#replay-range', ticks: '.replay-ticks'
  });
  await p.click('#replay-play'); await wait(2600);
  await snap(p, 'student_replay_playing', {
    controls: '.replay-player-controls', play: '#replay-play', copy: '#replay-copy-instructor',
    instructorPane: '#pane-instructor', instructorCode: '#replay-instructor-code', typing: '#replay-typing-status',
    range: '#replay-range', time: '#replay-time-display'
  });
  await p.click('#replay-play'); await wait(300);
  await p.evaluate(() => { const r = document.querySelector('#replay-range'); r.value = Math.round(Number(r.max) * 0.52); r.dispatchEvent(new Event('input', { bubbles: true })); });
  await wait(500);
  await snap(p, 'student_replay_scrubbed', { controls: '.replay-player-controls', range: '#replay-range', time: '#replay-time-display', instructorCode: '#replay-instructor-code', ticks: '.replay-ticks' });
  await p.click('#replay-copy-instructor'); await wait(500);
  await snap(p, 'student_replay_copied', {
    copy: '#replay-copy-instructor', controls: '.replay-player-controls', studentPane: '#pane-student',
    studentCode: '#replay-student-code', toast: '.toast', status: '#replay-save-status'
  });
  await p.close();
});

/* ============================== STUDENT (phone) ============================== */
await step('student_phone', async () => {
  const p = await newScene('phone');
  await login(p, 'student');
  await go(p, '/assignments');
  await snap(p, 'phone_assignments', { tabs: '#assignment-tabs', list: '#assignment-list', heading: '.page-heading' });
  await p.click('[data-action="assignment-tab"][data-tab="pastdue"]'); await wait(350);
  await snap(p, 'phone_assignments_pastdue', { tabs: '#assignment-tabs', list: '#assignment-list', heading: '.page-heading' });
  await p.click('[data-action="assignment-tab"][data-tab="completed"]'); await wait(350);
  await snap(p, 'phone_assignments_completed', { tabs: '#assignment-tabs', list: '#assignment-list', heading: '.page-heading' });
  await p.click('[data-action="assignment-tab"][data-tab="upcoming"]'); await wait(300);
  await snap(p, 'phone_assignments_upcoming', { tabs: '#assignment-tabs', list: '#assignment-list', rowA1: { sel: '#assignment-list .list-row, #assignment-list tr', text: 'Critical reading essay' } });

  await go(p, '/assignments/a1');
  await wait(400);
  await snap(p, 'phone_a1_top', { editor: '#writing-editor', heading: '.page-heading', meta: '#writing-meta', submit: '[data-action="writing-submit"]' });
  await typeEssay(p, '#writing-editor', ESSAY_1, PASTE_2);
  await snap(p, 'phone_a1_typed', { editor: '#writing-editor', count: '#writing-count', meta: '#writing-meta', submit: '[data-action="writing-submit"]' });
  await p.evaluate(() => { const ed = document.querySelector('#writing-editor'); ed.scrollTop = ed.scrollHeight; ed.scrollIntoView({ block: 'center' }); });
  await wait(250);
  await snap(p, 'phone_a1_typed_end', { editor: '#writing-editor', count: '#writing-count', meta: '#writing-meta', submit: '[data-action="writing-submit"]' });
  await scrollTo(p, 'aside.writing-side', 'start');
  await wait(300);
  await snap(p, 'phone_a1_signal', {
    signalCard: 'aside.writing-side section.card', signalBody: '#signal-body', score: '.signal-score',
    band: '.signal-score-row .chip', reasons: '.signal-reasons', how: '[data-action="open-how-signals"]'
  });
  await p.click('[data-action="open-how-signals"]'); await wait(500);
  await snap(p, 'phone_a1_how', { dialog: '.dialog-panel', body: '.dialog-body' });
  await pressEscape(p);
  await scrollTo(p, '.editor-foot', 'center');
  await wait(300);
  await snap(p, 'phone_a1_footer', { foot: '.editor-foot', submit: '[data-action="writing-submit"]', save: '[data-action="writing-save"]', preview: '[data-action="writing-preview"]' });
  await p.click('[data-action="writing-submit"]'); await wait(500);
  await snap(p, 'phone_submit_confirm', { dialog: '[data-dialog-id="confirm"] .dialog-panel', confirm: '[data-dialog-id="confirm"] [data-confirm-yes]' });
  await p.click('[data-dialog-id="confirm"] [data-confirm-yes]'); await wait(500);
  await snap(p, 'phone_submitted', { toast: '.toast', heading: '.page-heading', foot: '.editor-foot', main: '#main-content' });

  await go(p, '/assignments/a2');
  await wait(400);
  await p.evaluate(() => { const el = [...document.querySelectorAll('aside.writing-side section.card')].find(s => s.innerText.includes('Student explanation')); if (el) el.scrollIntoView({ block: 'start' }); });
  await wait(300);
  await snap(p, 'phone_a2_context', {
    explanationCard: 'aside.writing-side section.card:has([data-action="open-explanation"])',
    addBtn: '[data-action="open-explanation"]', heading: '.page-heading'
  });
  await p.click('[data-action="open-explanation"]'); await wait(500);
  await fill(p, '#explanation-form textarea[name="text"]', 'I wrote the first draft in my notebook, then typed it into the workspace and changed the opening paragraph. The two quoted lines come from the memory map prompt we read in class.');
  await snap(p, 'phone_context_form', { dialog: '[data-dialog-id="student-explanation"] .dialog-panel', text: '#explanation-form textarea[name="text"]', submit: '[data-dialog-id="student-explanation"] .dialog-footer .btn-primary' });
  await p.click('[data-dialog-id="student-explanation"] .dialog-footer .btn-primary'); await wait(600);
  await p.evaluate(() => { const el = [...document.querySelectorAll('aside.writing-side section.card')].find(s => s.innerText.includes('Student explanation')); if (el) el.scrollIntoView({ block: 'start' }); });
  await wait(250);
  await snap(p, 'phone_context_submitted', {
    explanationCard: 'aside.writing-side section.card:has([data-action="open-explanation"])',
    explanationBox: '.explanation-box', toast: '.toast', heading: '.page-heading'
  });

  await go(p, '/assignments/a8');
  await wait(500);
  await snap(p, 'phone_a8_editor', { runBtn: '[data-action="lab-run"]', editorBox: '.lab-editor', tabs: '.lab-workspace-tabs', heading: '.page-heading', consoleBox: '#lab-console' });
  await p.click('[data-action="lab-run"]'); await wait(1500);
  await p.evaluate(() => { const el = document.querySelector('#lab-console'); if (el) el.scrollIntoView({ block: 'center' }); });
  await wait(300);
  await snap(p, 'phone_a8_ran', { runBtn: '[data-action="lab-run"]', output: '#lab-console-text', consoleBox: '#lab-console', outputTab: '#lab-tab-Output', tabs: '.lab-workspace-tabs' });
  await p.evaluate(() => window.scrollTo(0, 0)); await wait(200);
  await p.click('#lab-ws-tab-files'); await wait(400);
  await snap(p, 'phone_a8_files', { folder: '.project-folder-card', preview: '#lab-file-preview', files: '.project-files', tabs: '.lab-workspace-tabs' });

  await go(p, '/replay');
  await snap(p, 'phone_replay_library', { list: '#replay-list', card: '.replay-card', openRs104: '[data-action="open-replay"][data-id="rs104"]', heading: '.page-heading' });
  await p.click('[data-action="open-replay"][data-id="rs104"]'); await wait(1000);
  await p.evaluate(() => { const btn = document.querySelector('[data-action="replay-pane"][data-pane="instructor"]'); if (btn) btn.click(); });
  await wait(500);
  await p.evaluate(() => { const el = document.querySelector('.replay-player-controls'); if (el) el.scrollIntoView({ block: 'center' }); });
  await wait(250);
  await snap(p, 'phone_replay_initial', { controls: '.replay-player-controls', play: '#replay-play', copy: '#replay-copy-instructor', instructorPane: '#pane-instructor', tabs: '.replay-pane-tabs', instructorCode: '#replay-instructor-code' });
  await p.click('#replay-play'); await wait(2400);
  await p.evaluate(() => { const el = document.querySelector('.replay-player-controls'); if (el) el.scrollIntoView({ block: 'center' }); });
  await wait(200);
  await snap(p, 'phone_replay_playing', { controls: '.replay-player-controls', play: '#replay-play', copy: '#replay-copy-instructor', instructorCode: '#replay-instructor-code', typing: '#replay-typing-status', time: '#replay-time-display' });
  await p.click('#replay-play'); await wait(250);
  await p.evaluate(() => { const r = document.querySelector('#replay-range'); if (r) { r.value = Math.round(Number(r.max) * 0.52); r.dispatchEvent(new Event('input', { bubbles: true })); } });
  await wait(400);
  await snap(p, 'phone_replay_scrubbed', { controls: '.replay-player-controls', range: '#replay-range', time: '#replay-time-display', instructorCode: '#replay-instructor-code' });
  await p.click('#replay-copy-instructor'); await wait(450);
  await snap(p, 'phone_replay_copied', { copy: '#replay-copy-instructor', controls: '.replay-player-controls', studentCode: '#replay-student-code', toast: '.toast' });

  await go(p, '/activity');
  await snap(p, 'phone_activity_top', { kpis: '.kpi-grid', banner: '.banner', heading: '.page-heading' });
  await scrollTo(p, '.split', 'start');
  await wait(300);
  await snap(p, 'phone_activity_lower', { timeline: '.split > section.card', progress: '.split .section-stack', heading: '.page-heading' });
  await p.close();
});

await browser.close();
if (errors.length) {
  fs.writeFileSync(path.join(ROOT, 'logs', 'capture_errors.json'), JSON.stringify(errors, null, 1));
  console.error('DONE WITH ERRORS:', errors.length);
  for (const e of errors) console.error(' -', e.label, ':', e.error);
  process.exitCode = 1;
} else {
  console.log('ALL CAPTURES OK');
}
