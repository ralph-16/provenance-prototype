import puppeteer from 'puppeteer-core';
const exe = process.env.HOME + '/.cache/ms-playwright/chromium-1259/chrome-linux64/chrome';
const b = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await p.goto('file://' + process.cwd() + '/../provenance/outputs/provenance-prototype.html', { waitUntil: 'networkidle0', timeout: 30000 }).catch(e => console.log('goto err', e.message));
await new Promise(r => setTimeout(r, 2500));
const res = await p.evaluate(async () => {
  await document.fonts.ready;
  const loaded = [...document.fonts].map(f => f.family + ' ' + f.weight + ' ' + f.status);
  return {
    fonts: [...new Set(loaded)],
    checkInstrument: document.fonts.check('600 20px "Instrument Sans"'),
    checkGeist: document.fonts.check('400 20px "Geist"'),
    checkMono: document.fonts.check('400 20px "Geist Mono"'),
    h1: getComputedStyle(document.querySelector('.page-title') || document.body).fontFamily,
    body: getComputedStyle(document.body).fontFamily
  };
});
console.log(JSON.stringify(res, null, 1));
await p.screenshot({ path: 'logs/fontcheck.png' });
await b.close();
