/* Scene registry + spec builder. Timing-dependent values are resolved here into plain JSON. */
import promo from './scenes-promo.js';
import walkA from './scenes-walk-a.js';
import walkB from './scenes-walk-b.js';

const REGISTRY = { ...promo, ...walkA, ...walkB };

function splitSentences(text) {
  const t = text.replace(/\b(Dr|Prof|Mr|Mrs|Ms|St)\./g, (m) => m.slice(0, -1) + '\u0001');
  const parts = t.match(/[^.!?]+[.!?]+["']?/g) || [t];
  return parts.map((p) => p.replace(/\u0001/g, '.').trim()).filter(Boolean);
}

function makeCtx(sc) {
  const dur = +(sc.end - sc.start).toFixed(3);
  const vs = +(sc.voiceStart - sc.start).toFixed(3);
  const ve = +(sc.voiceEnd - sc.start).toFixed(3);
  const texts = splitSentences(sc.text);
  const counts = texts.map((x) => x.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length);
  const total = counts.reduce((a, b) => a + b, 0) || 1;
  const span = Math.max(0.1, ve - vs);
  let cur = vs;
  const sentences = counts.map((w, i) => {
    const st = +cur.toFixed(3);
    const en = +(st + span * w / total).toFixed(3);
    cur = en;
    return { start: st, end: en, text: texts[i], words: w };
  });
  const s = (i) => sentences[Math.max(0, Math.min(i, sentences.length - 1))];
  return { id: sc.id, start: sc.start, end: sc.end, dur, vs, ve, sentences, n: sentences.length, s };
}

export function buildSpec(which, timing, meta) {
  if (which === 'titlecard') {
    const dur = (timing.titleCard && timing.titleCard.duration) || 2.0;
    return {
      video: 'titlecard', duration: dur, fps: 30, captures: {},
      scenes: [{
        id: 'TITLE', start: 0, end: dur, type: 'titlecard', hideTag: true,
        times: { logo: 0.04, word: 0.18, rule: 0.52, tag: 9 }
      }],
      sfx: [{ t: 0.04, type: 'impact', gain: 0.85 }, { t: 0.06, type: 'swell', gain: 0.7 }, { t: 0.34, type: 'chime', gain: 0.8 }]
    };
  }
  const T = timing[which];
  if (!T) throw new Error('unknown video ' + which);
  const scenes = [];
  const sfx = [];
  for (const sc of T.scenes) {
    const ctx = makeCtx(sc);
    const fn = REGISTRY[sc.id];
    if (!fn) throw new Error('no scene def for ' + sc.id);
    const helpers = { sfx: (tLocal, type, gain = 1) => sfx.push({ t: +(sc.start + tLocal).toFixed(3), type, gain }) };
    const def = fn(ctx, helpers);
    scenes.push({ id: sc.id, start: +sc.start.toFixed(3), end: +sc.end.toFixed(3), ...def });
  }
  // branded impact on hero / scene openings (drum groove + boom)
  for (const sc of scenes) {
    const imp = { typo: 0.06, brand: 0.06, chapter: 0.07, handoff: 0.05 }[sc.type];
    if (imp != null) sfx.push({ t: +(sc.start + imp).toFixed(3), type: 'impact', gain: 0.72 });
  }
  sfx.sort((a, b) => a.t - b.t);
  return {
    video: which, duration: T.total, fps: 30, leadIn: T.leadIn, endCard: T.endCard,
    captures: meta, scenes, sfx
  };
}
