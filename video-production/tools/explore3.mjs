import puppeteer from 'puppeteer-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const URL = 'file://' + process.cwd() + '/../provenance/outputs/provenance-prototype.html';
const b = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
const p = await b.newPage();
await p.emulateTimezone('Asia/Manila');
await p.evaluateOnNewDocument(() => {
  const FIXED = new Date('2026-12-10T10:00:00+08:00').getTime();
  const RealDate = Date;
  class MockDate extends RealDate {
    constructor(...args) { if (args.length === 0) super(FIXED); else super(...args); }
    static now() { return FIXED; }
  }
  window.Date = MockDate;
});
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await p.goto(URL, { waitUntil: 'networkidle0' });
await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 700));
console.log('term text:', await p.evaluate(() => document.body.innerText.match(/AY 2026[^\n]*/)?.[0]));
await p.click('[data-action="demo-signin"][data-email="instructor@provenance.demo"]');
await new Promise(r => setTimeout(r, 700));
console.log('term after login:', await p.evaluate(() => document.querySelector('#term-select')?.selectedOptions[0]?.textContent));
await p.goto(URL + '#/assignments'); await new Promise(r=>setTimeout(r,500));
await p.click('[data-action="assignment-new"]'); await new Promise(r=>setTimeout(r,500));
console.log('dialog:', await p.evaluate(() => document.querySelector('.dialog-panel')?.innerText.slice(0,160)));
await p.screenshot({ path: 'logs/test-assign-dialog.png' });
await b.close();
