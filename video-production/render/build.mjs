/* Build plain-JSON render specs from timing.json + captures.json + scene defs. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSpec } from './scenes.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const timing = JSON.parse(fs.readFileSync(path.join(ROOT, 'timing.json'), 'utf8'));
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'captures/captures.json'), 'utf8'));

let errors = 0, warnings = 0;
function err(msg) { errors++; console.error('ERROR ' + msg); }
function warn(msg) { warnings++; console.warn('WARN  ' + msg); }

function checkImg(where, img) {
  const cap = meta[img];
  if (!cap) { err(where + ': unknown capture ' + img); return null; }
  if (!fs.existsSync(path.join(ROOT, cap.file))) err(where + ': missing file ' + cap.file);
  return cap;
}
function checkBox(where, cap, key) {
  if (!cap) return;
  if (!cap.boxes || !cap.boxes[key]) warn(where + ': box "' + key + '" not in capture boxes [' + Object.keys(cap.boxes || {}).join(', ') + ']');
}
function checkView(where, beats, device) {
  for (const b of beats || []) {
    const cap = checkImg(where + '/' + b.img, b.img);
    for (const c of b.cam || []) if (c.box) checkBox(where + '/' + b.img + '/cam', cap, c.box);
    for (const c of b.callouts || []) if (c.box && !c.rect) checkBox(where + '/' + b.img + '/callout', cap, c.box);
    for (const k of b.cursor || []) if (k.box) checkBox(where + '/' + b.img + '/cursor', cap, k.box);
    if (b.start != null && b.start < 0) err(where + ': negative beat start');
  }
}
function checkDef(sc) {
  const w = sc.id + ' (' + sc.type + ')';
  if (sc.type === 'product') {
    if (!Array.isArray(sc.headline)) err(w + ': product needs headline array');
    if (!['desktop', 'phone'].includes(sc.device)) err(w + ': bad device ' + sc.device);
    checkView(w, sc.beats, sc.device);
  } else if (sc.type === 'montage') {
    for (const c of sc.cards) { const cap = checkImg(w + '/' + c.img, c.img); if (cap && cap.view !== c.device) warn(w + ': card view ' + cap.view + ' vs ' + c.device); }
  } else if (sc.type === 'duo') {
    if (!Array.isArray(sc.headline)) err(w + ': duo headline must be array');
    for (const p of sc.panes) checkView(w + '/' + p.img, [{ img: p.img, cam: p.cam, cursor: p.cursor, callouts: p.callouts }], 'desktop');
  } else if (sc.type === 'chapter') {
    const cap = checkImg(w + '/' + sc.capture, sc.capture);
    if (cap && sc.device && cap.view !== sc.device) err(w + ': chapter device ' + sc.device + ' vs capture ' + cap.view);
    for (const k of ['chapter', 'initials', 'name', 'unit']) if (!sc[k]) err(w + ': missing ' + k);
  } else if (sc.type === 'handoff') {
    for (const n of [sc.from, sc.to]) { const cap = checkImg(w + '/' + n.cap, n.cap); if (cap && cap.view !== n.device) err(w + ': handoff node device ' + n.device + ' vs ' + cap.view); }
    if (typeof sc.headline !== 'string') err(w + ': handoff headline must be string');
  } else if (sc.type === 'intro') {
    checkImg(w + '/' + sc.img, sc.img);
    if (!Array.isArray(sc.headline)) err(w + ': intro headline array');
    if (!sc.dur) err(w + ': intro needs dur');
  } else if (sc.type === 'typo' || sc.type === 'brand' || sc.type === 'outro' || sc.type === 'map' || sc.type === 'titlecard') {
    // static checks below
  } else err(w + ': unknown type');
  // every scene must have at least one beat/effect timed inside the scene
}

const out = {};
for (const which of ['promo', 'walkthrough', 'titlecard']) {
  const spec = buildSpec(which, timing, meta);
  for (const sc of spec.scenes) checkDef(sc);
  // sfx bounds
  for (const e of spec.sfx) if (e.t < 0 || e.t > spec.duration + 0.05) warn(which + ': sfx outside duration ' + JSON.stringify(e));
  out[which] = spec;
  const f = path.join(HERE, 'spec-' + which + '.json');
  fs.writeFileSync(f, JSON.stringify(spec));
  console.log(which + ': ' + spec.scenes.length + ' scenes, ' + spec.sfx.length + ' sfx, ' + spec.duration + ' s -> ' + path.relative(ROOT, f) + ' (' + (fs.statSync(f).size / 1024).toFixed(0) + ' KB)');
  for (const sc of spec.scenes) console.log('  ' + sc.id.padEnd(6) + String(sc.start.toFixed(2)).padStart(7) + ' → ' + String(sc.end.toFixed(2)).padStart(7) + '  ' + sc.type);
}
console.log('warnings: ' + warnings + ', errors: ' + errors);
if (errors) process.exit(1);
