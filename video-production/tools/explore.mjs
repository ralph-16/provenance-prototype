import puppeteer from 'puppeteer-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const URL = 'file://' + process.cwd() + '/../provenance/outputs/provenance-prototype.html';
const b = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
async function login(email) {
  await p.goto(URL, { waitUntil: 'networkidle0' });
  await p.evaluate(() => localStorage.clear());
  await p.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 800));
  await p.click(`[data-action="demo-signin"][data-email="${email}"]`);
  await new Promise(r => setTimeout(r, 700));
}
async function dump(label) {
  const d = await p.evaluate(() => {
    const acts = [...document.querySelectorAll('[data-action]')].filter(e => e.offsetParent || e.getClientRects().length).map(e => ({a: e.dataset.action, t: (e.innerText||e.value||'').trim().slice(0,40), id: e.id, cls: e.className.slice(0,30)}));
    const inputs = [...document.querySelectorAll('input,textarea,select')].filter(e => e.getClientRects().length).map(e => ({tag: e.tagName, name: e.name, id: e.id, type: e.type, ph: e.placeholder, val: (e.value||'').slice(0,30)}));
    return { acts, inputs, dialogs: [...document.querySelectorAll('dialog, .dialog, [role="dialog"]')].map(e => e.id + ':' + e.className.slice(0,40)) };
  });
  console.log('==== ' + label);
  console.log('dialogs', JSON.stringify(d.dialogs));
  console.log('actions', d.acts.map(x => x.a + '|' + x.t + (x.id ? '#'+x.id : '')).join(' ;; '));
  console.log('inputs', d.inputs.map(x => x.tag + ':' + (x.name||x.id||'') + ':' + x.type + ':' + (x.ph||'') + '=' + x.val).join(' ;; '));
}
await login('admin@provenance.demo'); await p.goto(URL + '#/users', {waitUntil:'networkidle0'}); await new Promise(r=>setTimeout(r,500)); await dump('ADMIN users');
await p.click('[data-action="user-add"]'); await new Promise(r=>setTimeout(r,400)); await dump('ADMIN add user dialog');
await p.goto(URL + '#/audit'); await new Promise(r=>setTimeout(r,500)); await dump('ADMIN audit');
await p.goto(URL + '#/settings'); await new Promise(r=>setTimeout(r,500)); await dump('ADMIN settings');
await login('instructor@provenance.demo'); await p.goto(URL + '#/assignments'); await new Promise(r=>setTimeout(r,500)); await dump('INSTR assignments');
await p.click('[data-action="assignment-new"]'); await new Promise(r=>setTimeout(r,400)); await dump('INSTR assignment dialog');
await p.keyboard.press('Escape'); await p.goto(URL + '#/integrity'); await new Promise(r=>setTimeout(r,500)); await p.click('[data-action="open-case"]'); await new Promise(r=>setTimeout(r,400)); await dump('INSTR case dialog');
await p.keyboard.press('Escape'); await p.goto(URL + '#/sessions'); await new Promise(r=>setTimeout(r,500)); await dump('INSTR sessions');
await p.click('[data-action="recording-start"]'); await new Promise(r=>setTimeout(r,400)); await dump('INSTR start recording dialog');
await login('student@provenance.demo'); await p.goto(URL + '#/assignments'); await new Promise(r=>setTimeout(r,600)); await dump('STUDENT assignments');
await p.goto(URL + '#/assignments/a1'); await new Promise(r=>setTimeout(r,800)); await dump('STUDENT a1');
await p.goto(URL + '#/assignments/a8'); await new Promise(r=>setTimeout(r,800)); await dump('STUDENT a8');
await p.goto(URL + '#/replay/rs104'); await new Promise(r=>setTimeout(r,800)); await dump('STUDENT replay rs104');
await b.close();
