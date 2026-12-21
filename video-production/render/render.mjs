/* Frame-accurate renderer: Chromium (puppeteer-core) -> JPEG frames -> ffmpeg segments -> concat mp4.
   Usage:
     node render/render.mjs stills <promo|walkthrough|titlecard> 1.2,4.5,...   -> qa/dev/<which>_<t>.jpg
     node render/render.mjs video  <promo|walkthrough|titlecard> [workers]     -> render/out/<which>.mp4 (video only)
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const CHROME = process.env.CHROME || path.join(process.env.HOME, '.cache/ms-playwright/chromium-1259/chrome-linux64/chrome');
const FPS = 30, SEG = 150;

const [mode, which, arg3] = process.argv.slice(2);
if (!mode || !which) { console.error('usage: render.mjs stills|video <which> [times|workers]'); process.exit(2); }
const specPath = path.join(HERE, 'spec-' + which + '.json');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const totalFrames = Math.round(spec.duration * FPS);

async function openPage(browser) {
  const page = await browser.newPage();
  page.on('pageerror', (e) => { console.error('PAGEERROR ' + e.message); process.exitCode = 1; });
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.error('CONSOLE[' + m.type() + '] ' + m.text()); });
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(HERE, 'player.html')).href, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate((s) => window.init(s), spec);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  return page;
}

async function launch() {
  return puppeteer.launch({
    executablePath: CHROME, headless: true,
    args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-color-profile=srgb', '--disable-lcd-text',
      '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--font-render-hinting=none', '--no-sandbox']
  });
}

if (mode === 'stills') {
  const times = String(arg3 || '1').split(',').map(Number);
  const outDir = path.join(ROOT, 'qa/dev');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await launch();
  const page = await openPage(browser);
  const fonts = await page.evaluate(() => [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')))]);
  console.log('loaded fonts: ' + fonts.join(', '));
  for (const t of times) {
    const tt = Math.max(0, Math.min(spec.duration - 0.001, t));
    await page.evaluate((x) => window.renderAt(x), tt);
    const file = path.join(outDir, which + '_' + tt.toFixed(2).padStart(6, '0') + '.jpg');
    await page.screenshot({ type: 'jpeg', quality: 88, path: file });
    console.log('wrote ' + path.relative(ROOT, file));
  }
  await browser.close();
  process.exit(process.exitCode || 0);
}

if (mode === 'video') {
  const workers = Math.max(1, parseInt(arg3 || '5', 10));
  const outDir = path.join(HERE, 'out'); fs.mkdirSync(outDir, { recursive: true });
  const tmpDir = path.join(HERE, 'tmp', which); fs.rmSync(tmpDir, { recursive: true, force: true }); fs.mkdirSync(tmpDir, { recursive: true });
  const nSeg = Math.ceil(totalFrames / SEG);
  const t0 = Date.now();
  let doneFrames = 0, lastLog = 0;

  async function renderSegment(browser, page, si) {
    const f0 = si * SEG, f1 = Math.min(totalFrames, f0 + SEG);
    const segFile = path.join(tmpDir, 'seg_' + String(si).padStart(3, '0') + '.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', '-',
      '-an', '-vf', 'format=rgb24,scale=out_color_matrix=bt709:out_range=tv:flags=bicubic,format=yuv420p',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS),
      '-g', '60', '-keyint_min', '60', '-x264-params', 'keyint=60:min-keyint=60:scenecut=0', '-video_track_timescale', '15360',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', segFile],
      { stdio: ['pipe', 'inherit', 'inherit'] });
    const ffDone = new Promise((res, rej) => ff.on('close', (code) => code === 0 ? res() : rej(new Error('ffmpeg seg ' + si + ' exit ' + code))));
    for (let i = f0; i < f1; i++) {
      const t = (i + 0.5) / FPS;
      await page.evaluate((x) => window.renderAt(x), t);
      const buf = await page.screenshot({ type: 'jpeg', quality: 96 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      doneFrames++;
      if (Date.now() - lastLog > 15000) { lastLog = Date.now(); const el = (Date.now() - t0) / 1000; console.log(which + ': ' + doneFrames + '/' + totalFrames + ' frames, ' + el.toFixed(0) + ' s elapsed, eta ' + ((totalFrames - doneFrames) / (doneFrames / el)).toFixed(0) + ' s'); }
    }
    ff.stdin.end();
    await ffDone;
  }

  // split segments across workers
  const browsers = [], pages = [];
  for (let w = 0; w < workers; w++) { const b = await launch(); browsers.push(b); pages.push(await openPage(b)); }
  const fonts = await pages[0].evaluate(() => [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')))]);
  console.log(which + ': ' + totalFrames + ' frames, ' + nSeg + ' segments, ' + workers + ' workers; fonts: ' + fonts.join(', '));
  let next = 0, failed = null;
  await Promise.all(pages.map(async (page) => {
    while (!failed) {
      const si = next++; if (si >= nSeg) break;
      try { await renderSegment(browsers[pages.indexOf(page)], page, si); } catch (e) { failed = e; break; }
    }
  }));
  await Promise.all(browsers.map((b) => b.close()));
  if (failed) { console.error('render failed: ' + failed.message); process.exit(1); }
  const list = path.join(tmpDir, 'list.txt');
  fs.writeFileSync(list, Array.from({ length: nSeg }, (_, i) => "file '" + path.join(tmpDir, 'seg_' + String(i).padStart(3, '0') + '.mp4') + "'").join('\n') + '\n');
  const outFile = path.join(outDir, which + '.mp4');
  await new Promise((res, rej) => {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', outFile], { stdio: 'inherit' });
    ff.on('close', (c) => c === 0 ? res() : rej(new Error('concat exit ' + c)));
  });
  console.log(which + ': wrote ' + path.relative(ROOT, outFile) + ' in ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s (' + (fs.statSync(outFile).size / 1048576).toFixed(1) + ' MB)');
  process.exit(0);
}
console.error('unknown mode ' + mode); process.exit(2);
