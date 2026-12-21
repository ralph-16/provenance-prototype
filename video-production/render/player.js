/* Provenance video player — deterministic frame renderer.
   window.init(spec) builds all scene DOM once; window.renderAt(t) sets every animated style for time t. */
(function () {
  'use strict';
  const LOGO = '<svg viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#B71C1C" d="M539.5 164C539.5 136.386 517.036 113.696 489.612 116.933C395.135 128.085 306.574 170.678 238.626 238.626C158.829 318.423 114 426.65 114 539.5C114 652.35 158.829 760.577 238.626 840.374C306.574 908.321 395.135 950.915 489.612 962.067C517.036 965.304 539.5 942.614 539.5 915L539.5 539.5V164Z"/><path fill="#F5AB29" d="M915 539.5C942.614 539.5 965.303 517.038 962.066 489.615C957.492 450.87 947.601 412.858 932.611 376.668C911.227 325.044 879.885 278.137 840.374 238.626C800.863 199.115 753.956 167.773 702.332 146.389C666.142 131.399 628.13 121.508 589.385 116.934C561.962 113.697 539.5 136.386 539.5 164L539.5 489.5C539.5 517.114 561.886 539.5 589.5 539.5H915Z"/></svg>';
  const CURSOR_SVG = '<svg viewBox="0 0 30 34" width="30" height="34" xmlns="http://www.w3.org/2000/svg"><path d="M4.2 2.4 L4.2 26.2 L10.6 20.2 L15.1 30.6 L19.3 28.7 L14.8 18.6 L23.4 18.6 Z" fill="#171717" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  const ROLES = {
    Administrator: { accent: '#B71C1C', tint: '#FBEAEA', on: '#ffffff', glow: 'rgba(183,28,28,0.14)', avatarBg: '#FBEAEA', avatarFg: '#B71C1C' },
    Instructor: { accent: '#E0991F', fill: '#f5ab29', tint: '#FEF3DC', on: '#171717', glow: 'rgba(245,171,41,0.18)', avatarBg: '#FEF3DC', avatarFg: '#8A5A0B' },
    Student: { accent: '#171717', tint: '#F3F4F6', on: '#ffffff', glow: 'rgba(23,23,23,0.10)', avatarBg: '#F3F4F6', avatarFg: '#171717' }
  };
  const PEOPLE = { Administrator: 'Maya Villanueva', Instructor: 'Dr. Elias Navarro', Student: 'Ariana Cruz' };

  /* ---------- math / helpers ---------- */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v == null ? a : v, b == null ? b : b));
  const lerp = (a, b, p) => a + (b - a) * p;
  const seg = (t, start, dur) => clamp((t - start) / dur, 0, 1);
  const eOut = (p) => 1 - Math.pow(1 - p, 3);
  const eOutQuint = (p) => 1 - Math.pow(1 - p, 5);
  const eInOut = (p) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const eSpring = (p) => { p = clamp(p, 0, 1); return 1 - Math.exp(-6.5 * p) * Math.cos(8.5 * p); };
  const appear = (t, at, dur) => eOut(seg(t, at, dur || 0.55));
  const H = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function brandmarkHTML() { return '<div class="brandmark">' + LOGO + '<span>Provenance</span></div>'; }

  function boxOf(cap, key) {
    if (!cap || !cap.boxes || !cap.boxes[key]) return null;
    return cap.boxes[key];
  }
  function centerOf(cap, key, vw, vh) {
    const b = boxOf(cap, key);
    if (!b) return [vw / 2, vh / 2];
    return [b[0] + b[2] / 2, b[1] + b[3] / 2];
  }
  function resolveBox(v, cap, vw, vh) {
    if (Array.isArray(v)) return v;
    if (typeof v === 'string') {
      const b = boxOf(cap, v);
      if (b) return b;
    }
    if (v && typeof v === 'object') {
      if (v.box) { const b = boxOf(cap, v.box); if (b) return [b[0] + (v.dx || 0), b[1] + (v.dy || 0), v.w || b[2], v.h || b[3]]; }
      if (v.rect) return v.rect;
    }
    return [0, 0, vw, vh];
  }

  /* ---------- view with beats (screens, camera, cursor, callouts) ---------- */
  function makeFrame(device, k) {
    const dims = device === 'phone' ? { vw: 390, vh: 844 } : { vw: 1440, vh: 900 };
    const root = document.createElement('div');
    root.className = 'frame ' + device;
    if (device === 'desktop') root.innerHTML = '<div class="chrome"><i></i><i></i><i></i></div>';
    const viewport = document.createElement('div');
    viewport.className = 'viewport';
    viewport.style.width = (dims.vw * k) + 'px';
    viewport.style.height = (dims.vh * k) + 'px';
    const scaler = document.createElement('div');
    scaler.className = 'scaler';
    scaler.style.width = dims.vw + 'px';
    scaler.style.height = dims.vh + 'px';
    scaler.style.transform = 'scale(' + k + ')';
    viewport.appendChild(scaler);
    root.appendChild(viewport);
    return { root, viewport, scaler, vw: dims.vw, vh: dims.vh, k };
  }

  function buildView(spec, cfg) {
    // cfg: {device, k, beats:[{img, start, cam, cursor, cursorOut, callouts}], fade}
    const f = makeFrame(cfg.device, cfg.k);
    const { vw, vh, scaler } = f;
    const beats = (cfg.beats || []).slice().sort((a, b) => (a.start || 0) - (b.start || 0));
    const layers = beats.map((beat) => {
      const cap = spec.captures[beat.img];
      if (!cap) console.warn('missing capture', beat.img);
      const layer = document.createElement('div');
      layer.className = 'layer';
      const img = document.createElement('img');
      img.src = cap ? '../' + cap.file : '';
      img.style.width = vw + 'px';
      img.style.height = vh + 'px';
      layer.appendChild(img);
      scaler.appendChild(layer);
      // callouts for this beat
      const callouts = (beat.callouts || []).map((c) => {
        const root = document.createElement('div');
        root.className = 'callout';
        root.innerHTML = '<div class="ring"></div><div class="label"><i></i><span>' + esc(c.label) + '</span></div>';
        scaler.appendChild(root);
        return { cfg: c, root, ring: root.querySelector('.ring'), label: root.querySelector('.label'), lw: 0 };
      });
      return { beat, cap, layer, img, callouts };
    });
    // cursor + ripples (one set per view)
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.innerHTML = CURSOR_SVG;
    scaler.appendChild(cursor);
    const r1 = document.createElement('div'); r1.className = 'ripple'; scaler.appendChild(r1);
    const r2 = document.createElement('div'); r2.className = 'ripple'; scaler.appendChild(r2);

    function camState(beat, cap, lt) {
      const keys = (beat.cam && beat.cam.length) ? beat.cam : [{ t: beat.start || 0, z: 1 }];
      const toState = (k) => {
        let cx = k.cx, cy = k.cy;
        if (cx == null || cy == null) {
          const c = k.box ? centerOf(cap, k.box, vw, vh) : [vw / 2, vh / 2];
          if (cx == null) cx = c[0] + (k.dx || 0);
          if (cy == null) cy = c[1] + (k.dy || 0);
        }
        return { z: k.z == null ? 1 : k.z, cx, cy };
      };
      let prev = null, next = null;
      for (const k of keys) { if (k.t <= lt) prev = k; else if (!next) next = k; }
      if (!prev) return toState(keys[0]);
      if (!next) return toState(prev);
      const p = eInOut(clamp((lt - prev.t) / Math.max(0.001, next.t - prev.t), 0, 1));
      const a = toState(prev), b = toState(next);
      return { z: lerp(a.z, b.z, p), cx: lerp(a.cx, b.cx, p), cy: lerp(a.cy, b.cy, p) };
    }

    function applyCamera(img, cam) {
      const z = Math.max(1, cam.z);
      const cx = clamp(cam.cx, vw / (2 * z), vw - vw / (2 * z));
      const cy = clamp(cam.cy, vh / (2 * z), vh - vh / (2 * z));
      img.style.transform = 'translate(' + (vw / 2 - cx * z) + 'px,' + (vh / 2 - cy * z) + 'px) scale(' + z + ')';
      return { z, cx, cy };
    }

    function keyPos(k, cap) {
      if (Array.isArray(k.pt)) return k.pt;
      if (k.pt && typeof k.pt === 'object' && k.pt.rect) return [k.pt.rect[0] + k.pt.rect[2] / 2, k.pt.rect[1] + k.pt.rect[3] / 2];
      if (k.box) {
        const b = boxOf(cap, k.box);
        if (b) return [b[0] + b[2] / 2 + (k.dx || 0), b[1] + b[3] / 2 + (k.dy || 0)];
      }
      return [vw / 2, vh / 2];
    }

    function update(lt) {
      // choose current beat
      let bi = 0;
      for (let i = 0; i < beats.length; i++) if ((beats[i].start || 0) <= lt) bi = i;
      const cur = layers[bi];
      let cam = { z: 1, cx: vw / 2, cy: vh / 2 };
      for (let i = 0; i < layers.length; i++) {
        const L = layers[i];
        const show = i === bi || (i === bi - 1 && lt - (cur.beat.start || 0) < 0.34);
        L.layer.style.display = show ? 'block' : 'none';
        if (!show) continue;
        const c = camState(L.beat, L.cap, lt);
        const applied = applyCamera(L.img, c);
        if (i === bi) cam = applied;
        let op = 1;
        if (i === bi) {
          const fade = L.beat.fade == null ? 0.14 : L.beat.fade;
          op = fade <= 0 ? 1 : clamp((lt - (L.beat.start || 0)) / fade, 0, 1);
        }
        L.layer.style.opacity = op;
        if (L.beat.enter === 'slide') L.layer.style.transform = 'translateY(' + (1 - eOut(clamp((lt - (L.beat.start || 0)) / 0.3, 0, 1))) * 26 + 'px)';
      }
      // hide other callouts
      for (let i = 0; i < layers.length; i++) {
        const L = layers[i];
        for (const C of L.callouts) {
          const active = (i === bi) && lt >= C.cfg.t0 - 0.02 && lt <= C.cfg.t1 + 0.02;
          if (!active) { C.root.style.opacity = 0; continue; }
          const rect = resolveBox(C.cfg.rect || C.cfg.box, L.cap, vw, vh);
          const sx = (rect[0] - cam.cx) * cam.z + vw / 2;
          const sy = (rect[1] - cam.cy) * cam.z + vh / 2;
          const sw = rect[2] * cam.z;
          const sh = rect[3] * cam.z;
          const op = Math.min(clamp((lt - C.cfg.t0) / 0.25, 0, 1), clamp((C.cfg.t1 - lt) / 0.25, 0, 1));
          C.root.style.opacity = op;
          C.ring.style.left = (sx - 6) + 'px'; C.ring.style.top = (sy - 6) + 'px';
          C.ring.style.width = (sw + 12) + 'px'; C.ring.style.height = (sh + 12) + 'px';
          if (!C.lw && C.label.offsetWidth) C.lw = C.label.offsetWidth;
          const lw = C.lw || 220;
          const side = C.cfg.side || 'top';
          let lx = clamp(sx - 4, 12, Math.max(12, vw - lw - 12));
          let ly = side === 'bottom' ? sy + sh + 18 : sy - 58;
          if (side === 'right') { lx = clamp(sx + sw + 18, 12, Math.max(12, vw - lw - 12)); ly = clamp(sy + sh / 2 - 24, 10, vh - 54); }
          if (ly < 10) ly = sy + sh + 18;
          if (ly > vh - 56) ly = sy - 58;
          C.label.style.transform = 'translate(' + lx + 'px,' + ly + 'px)';
        }
      }
      // cursor + ripples for current beat
      const keys = (cur.beat.cursor || []).slice().sort((a, b) => a.t - b.t);
      if (!keys.length) {
        cursor.style.opacity = 0; r1.style.opacity = 0; r2.style.opacity = 0;
      } else {
        let pos = keyPos(keys[0], cur.cap);
        let from = null, to = null;
        for (const k of keys) { if (k.t <= lt) from = k; else if (!to) to = k; }
        if (from && to) {
          const p = eInOut(clamp((lt - from.t) / Math.max(0.001, to.t - from.t), 0, 1));
          const a = keyPos(from, cur.cap), b = keyPos(to, cur.cap);
          pos = [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
        } else if (from) pos = keyPos(from, cur.cap);
        let cop = clamp((lt - (keys[0].t - 0.2)) / 0.2, 0, 1);
        const outAt = cur.beat.cursorOut != null ? cur.beat.cursorOut : null;
        if (outAt != null) cop *= 1 - clamp((lt - outAt) / 0.2, 0, 1);
        cursor.style.opacity = cop;
        const toScreen = (q) => [(q[0] - cam.cx) * cam.z + vw / 2, (q[1] - cam.cy) * cam.z + vh / 2];
        const scr = toScreen(pos);
        cursor.style.transform = 'translate(' + (scr[0] - 3) + 'px,' + (scr[1] - 2) + 'px)';
        // latest click ripple
        let click = null;
        for (const k of keys) if (k.click && k.t <= lt && lt < k.t + 0.55) click = k;
        if (click) {
          const cp = toScreen(keyPos(click, cur.cap));
          const p = clamp((lt - click.t) / 0.5, 0, 1);
          const p2 = clamp((lt - click.t - 0.1) / 0.5, 0, 1);
          r1.style.opacity = (1 - p) * 0.65; r1.style.transform = 'translate(' + cp[0] + 'px,' + cp[1] + 'px) scale(' + (1 + 4.2 * eOut(p)) + ')';
          r2.style.opacity = lt - click.t >= 0.1 ? (1 - p2) * 0.5 : 0; r2.style.transform = 'translate(' + cp[0] + 'px,' + cp[1] + 'px) scale(' + (1 + 4.2 * eOut(p2)) + ')';
        } else { r1.style.opacity = 0; r2.style.opacity = 0; }
      }
    }
    return { root: f.root, update, el: f.root, scaler, vw, vh };
  }

  /* ============================ BUILDERS ============================ */
  const BUILDERS = {};

  BUILDERS.typo = function (def) {
    const el = H('<section class="scene typo ' + (def.cls || '') + '"><div class="rail"></div>' + (def.grid ? '<div class="grid"></div>' : '') +
      '<div class="backmark">' + LOGO + '</div>' +
      '<div class="inner"><div class="wrap"><div class="rule"></div>' +
      def.lines.map(l => '<div class="tline ' + (l.cls || '') + '"><span class="in">' + l.html + '</span></div>').join('') +
      '</div></div>' + brandmarkHTML() + '</section>');
    const inner = el.querySelector('.inner'), rule = el.querySelector('.rule'), grid = el.querySelector('.grid');
    const tlines = [...el.querySelectorAll('.tline .in')];
    return { el, update(lt, dur) {
      rule.style.transform = 'scaleX(' + eOutQuint(seg(lt, def.ruleAt == null ? 0.1 : def.ruleAt, 0.9)) + ')';
      def.lines.forEach((l, i) => {
        const p = eOutQuint(seg(lt, l.at == null ? 0.2 : l.at, 0.85));
        tlines[i].style.transform = 'translateY(' + (1 - p) * 112 + '%)';
      });
      const z = 1 + 0.02 * clamp(lt / dur, 0, 1);
      inner.style.transform = 'scale(' + z + ')';
      if (grid) grid.style.transform = 'translate(' + (lt * 3.2) + 'px,' + (lt * 2.2) + 'px)';
    } };
  };

  function buildBrand(def) {
    const mode = def.mode || 'brand';
    const cls = mode === 'endcard' ? 'endcard' : (mode === 'titlecard' ? 'titlecard' : 'reveal');
    const el = H('<section class="scene brandscene ' + cls + '"><div class="bg"></div><div class="backmark">' + LOGO + '</div><div class="accentbar a"></div><div class="accentbar b"></div><div class="inner">' +
      (mode === 'titlecard' ? '' : '') +
      '<div class="logo">' + LOGO + '</div>' +
      '<div class="wordmask"><div class="word"><span class="linner" style="display:block">Provenance</span></div></div>' +
      '<div class="rule"></div>' +
      '<div class="tagline">Advisory signals. Human decisions.</div>' +
      (def.sub ? '<div class="subline">' + esc(def.sub) + '</div>' : '') +
      '</div></section>');
    const inner = el.querySelector('.inner'), logo = el.querySelector('.logo'), word = el.querySelector('.word .linner'),
      rule = el.querySelector('.rule'), tag = el.querySelector('.tagline'), sub = el.querySelector('.subline');
    if (def.hideTag) tag.style.display = 'none';
    const T = def.times || {};
    const logoAt = T.logo == null ? 0.12 : T.logo;
    const wordAt = T.word == null ? 0.3 : T.word;
    const ruleAt = T.rule == null ? 0.7 : T.rule;
    const tagAt = T.tag == null ? 0.95 : T.tag;
    const subAt = T.sub == null ? 2.8 : T.sub;
    return { el, update(lt, dur) {
      const lp = clamp(seg(lt, logoAt, 0.75), 0, 1);
      const lS = lp <= 0 ? 0.001 : (0.9 + 0.1 * eSpring(lp));
      logo.style.opacity = eOut(clamp(seg(lt, logoAt, 0.4), 0, 1));
      logo.style.transform = 'scale(' + lS + ')';
      const wp = eOutQuint(seg(lt, wordAt, 0.8));
      word.style.transform = 'translateY(' + (1 - wp) * 112 + '%)';
      rule.style.transform = 'scaleX(' + eOutQuint(seg(lt, ruleAt, 0.8)) + ')';
      const tp = appear(lt, tagAt, 0.65);
      tag.style.opacity = tp; tag.style.transform = 'translateY(' + (1 - tp) * 16 + 'px)';
      if (sub) { const sp = appear(lt, subAt, 0.65); sub.style.opacity = sp; sub.style.transform = 'translateY(' + (1 - sp) * 14 + 'px)'; }
      inner.style.transform = 'scale(' + (1 + 0.012 * clamp(lt / dur, 0, 1)) + ')';
    } };
  }
  BUILDERS.brand = buildBrand;
  BUILDERS.endcard = buildBrand;
  BUILDERS.titlecard = buildBrand;

  BUILDERS.montage = function (def, spec) {
    const cards = def.cards;
    const el = H('<section class="scene montage"><div class="bg"></div><div class="rail"></div><div class="backmark">' + LOGO + '</div><div class="head">' +
      '<div class="eyebrow"><i></i>One workspace</div>' +
      '<div class="headline">' + def.headline.map(l => '<div class="line"><span class="linner">' + esc(l) + '</span></div>').join('') + '</div>' +
      '</div><div class="stage"></div>' + brandmarkHTML() + '</section>');
    const stage = el.querySelector('.stage');
    const role = ROLES.Student;
    el.style.setProperty('--tint', 'rgba(243,244,246,0.7)');
    const items = cards.map((c, i) => {
      const r = ROLES[c.role];
      const card = H('<div class="mcard ' + (c.device === 'phone' ? 'phonecard' : '') + '" style="left:' + c.x + 'px;top:' + c.y + 'px;--accent:' + r.accent + ';--glow:' + r.glow + ';width:' + c.w + 'px">' +
        '<div class="tag"><div class="avatar" style="background:' + r.avatarBg + ';color:' + r.avatarFg + '">' + c.initials + '</div><div><div class="tname">' + esc(c.role) + '</div><div class="tperson">' + esc(PEOPLE[c.role]) + '</div></div></div>' +
        '<div class="halo"></div></div>');
      const mv = buildView(spec, { device: c.device, k: c.device === 'phone' ? c.k : c.w / 1440, beats: [{ img: c.img, start: 0, cam: [{ t: 0, z: 1.0 }, { t: def.dur || 8.5, z: 1.03 }] }] });
      card.appendChild(mv.root);
      stage.appendChild(card);
      return { card, mv, halo: card.querySelector('.halo'), c };
    });
    const headLines = [...el.querySelectorAll('.headline .linner')];
    return { el, update(lt, dur) {
      headLines.forEach((l, i) => { const p = eOutQuint(seg(lt, 0.12 + i * 0.1, 0.8)); l.style.transform = 'translateY(' + (1 - p) * 112 + '%)'; });
      items.forEach((it, i) => {
        const delay = 0.18 + i * 0.26;
        const p = clamp(seg(lt, delay, 0.75), 0, 1);
        const y = (1 - eOutQuint(p)) * 46 + Math.sin(clamp(lt / dur, 0, 1) * Math.PI) * 0 ; // settle
        it.card.style.opacity = eOut(seg(lt, delay, 0.4));
        it.card.style.transform = 'translateY(' + y + 'px)';
        // highlight window from def.hi: [start,end] local times
        let hi = 0;
        for (const w of (it.c.hi || [])) {
          hi = Math.max(hi, Math.min(clamp((lt - w[0]) / 0.3, 0, 1), clamp((w[1] - lt) / 0.35, 0, 1)));
        }
        it.halo.style.opacity = hi;
        const scale = 1 + 0.012 * hi;
        it.mv.root.style.transform = 'translateY(' + (-6 * hi) + 'px) scale(' + scale + ')';
        it.mv.update(lt);
      });
    } };
  };

  BUILDERS.product = function (def, spec) {
    const roleName = ({ admin: 'Administrator', instr: 'Instructor', student: 'Student' })[def.role] || def.role;
    const role = ROLES[roleName];
    const el = H('<section class="scene product ' + def.device + '"><div class="bg"></div><div class="glow"></div><div class="prail"></div><div class="backmark pback">' + LOGO + '</div>' +
      '<div class="left"><div class="rolechip"><i></i>' + esc(roleName) + ' · ' + esc(PEOPLE[roleName]) + '</div>' +
      '<div class="headline">' + def.headline.map(l => '<div class="line"><span class="linner">' + esc(l) + '</span></div>').join('') + '</div>' +
      (def.support ? '<p class="support">' + esc(def.support) + '</p>' : '') +
      (def.chips ? '<div class="chips">' + def.chips.map((c, i) => '<span class="' + (c.on ? 'on' : '') + '">' + esc(c.label || c) + '</span>').join('') + '</div>' : '') +
      '</div>' + brandmarkHTML() + '</section>');
    el.style.setProperty('--tint', role.tint);
    el.style.setProperty('--accent', role.accent);
    const chip = el.querySelector('.rolechip');
    const lines = [...el.querySelectorAll('.headline .linner')];
    const support = el.querySelector('.support');
    const chips = [...el.querySelectorAll('.chips span')];
    const pk = def.device === 'phone' ? (def.k || 1.04) : 1360 / 1440;
    const frame = buildView(spec, { device: def.device, k: pk, beats: def.beats });
    el.appendChild(frame.root);
    if (def.device === 'phone') {
      const fw = (390 + 24) * pk, fh = (844 + 24) * pk;
      frame.root.style.left = (def.left != null ? def.left : Math.round(1920 - 64 - fw)) + 'px';
      frame.root.style.top = (def.top != null ? def.top : Math.round((1080 - fh) / 2)) + 'px';
    }
    else { frame.root.style.left = '536px'; frame.root.style.top = '102px'; }
    const chipsAt = def.chipsAt == null ? 0.55 : def.chipsAt;
    return { el, update(lt) {
      const cp = appear(lt, 0.02, 0.5);
      chip.style.opacity = cp; chip.style.transform = 'translateY(' + (1 - cp) * 14 + 'px)';
      lines.forEach((l, i) => { const p = eOutQuint(seg(lt, 0.1 + i * 0.085, 0.75)); l.style.transform = 'translateY(' + (1 - p) * 112 + '%)'; });
      if (support) { const sp = appear(lt, 0.4, 0.6); support.style.opacity = sp; support.style.transform = 'translateY(' + (1 - sp) * 16 + 'px)'; }
      chips.forEach((c, i) => { const p = appear(lt, chipsAt + i * 0.08, 0.5); c.style.opacity = p; c.style.transform = 'translateY(' + (1 - p) * 12 + 'px)'; });
      frame.update(lt);
    } };
  };

  BUILDERS.duo = function (def, spec) {
    const el = H('<section class="scene duo"><div class="bg"></div><div class="rail"></div><div class="backmark">' + LOGO + '</div>' +
      '<div class="head"><div class="headline">' + def.headline.map(l => '<div class="line"><span class="linner">' + esc(l) + '</span></div>').join('') + '</div></div>' +
      brandmarkHTML() + '</section>');
    const lines = [...el.querySelectorAll('.headline .linner')];
    const views = def.panes.map((p, i) => {
      const pName = ({ admin: 'Administrator', instr: 'Instructor', student: 'Student' })[p.role] || p.role;
      const r = ROLES[pName];
      const pane = H('<div class="pane" style="left:' + (i === 0 ? 86 : 1000) + 'px;top:330px;width:837px">' +
        '<div class="ptag"><div class="rolechip" style="background:' + r.tint + ';color:' + r.accent + '"><i></i>' + esc(pName) + ' · ' + esc(PEOPLE[pName]) + '</div></div></div>');
      const mv = buildView(spec, { device: 'desktop', k: 0.58, beats: [{ img: p.img, start: 0, cam: p.cam, cursor: p.cursor, callouts: p.callouts, fade: 0 }] });
      pane.appendChild(mv.root);
      el.appendChild(pane);
      return { pane, mv, p };
    });
    return { el, update(lt) {
      lines.forEach((l, i) => { const p = eOutQuint(seg(lt, 0.1 + i * 0.085, 0.75)); l.style.transform = 'translateY(' + (1 - p) * 112 + '%)'; });
      views.forEach((v, i) => {
        const p = appear(lt, 0.22 + i * 0.16, 0.7);
        v.pane.style.opacity = p;
        v.pane.style.transform = 'translateX(' + ((1 - p) * (i === 0 ? -36 : 36)) + 'px)';
        v.mv.update(lt);
      });
    } };
  };

  BUILDERS.chapter = function (def, spec) {
    const r = ROLES[def.role];
    const mirror = !!def.mirror;
    const numMap = { Administrator: '01', Instructor: '02', Student: '03' };
    const num = numMap[def.role] || '01';
    const el = H('<section class="scene chapter" style="--accent:' + r.accent + ';--tint:' + r.tint + ';--onaccent:' + r.on + '"><div class="bg"></div><div class="panel"></div><div class="bar"></div>' +
      '<div class="bignum" style="' + (mirror ? 'left:40px' : 'right:20px') + ';bottom:-150px">' + num + '</div>' +
      '<div class="backmark" style="' + (mirror ? 'right:-180px' : 'left:-180px') + ';top:-280px">' + LOGO + '</div></section>');
    el.style.setProperty('--accent', r.accent);
    el.style.setProperty('--glowc', r.glow);
    const panel = el.querySelector('.panel'), bar = el.querySelector('.bar');
    const panelW = def.device === 'phone' ? 940 : 1020;
    if (!mirror) { panel.style.left = (1920 - panelW) + 'px'; panel.style.width = panelW + 'px'; panel.style.borderRadius = '56px 0 0 56px'; bar.style.left = (1920 - panelW) + 'px'; }
    else { panel.style.left = '0px'; panel.style.width = panelW + 'px'; panel.style.borderRadius = '0 56px 56px 0'; bar.style.left = (panelW - 16) + 'px'; }
    const textLeft = mirror ? 1120 : 116;
    const textW = mirror ? 720 : (def.device === 'phone' ? 820 : 720);
    const text = H('<div class="text" style="left:' + textLeft + 'px;top:190px;width:' + textW + 'px">' +
      '<div class="eyebrow">' + esc(def.chapter) + '</div>' +
      '<div class="role"><div class="line"><span class="linner">' + esc(def.role) + '</span></div></div>' +
      '<div class="person"><div class="avatar" style="background:' + r.avatarBg + ';color:' + r.avatarFg + '">' + def.initials + '</div>' +
      '<div><div class="pname">' + esc(def.name) + '</div><div class="punit">' + esc(def.unit) + '</div></div></div>' +
      '<div class="rule"></div>' +
      (def.items ? '<div class="items">' + def.items.map(s => '<span>' + esc(s) + '</span>').join('') + '</div>' : '') +
      '</div>');
    el.appendChild(text);
    const roleBox = text.querySelector('.role');
    if (def.role === 'Administrator') roleBox.style.fontSize = '104px';
    else if (def.role === 'Instructor') roleBox.style.fontSize = '124px';
    const eyebrow = text.querySelector('.eyebrow'), roleLine = text.querySelector('.role .linner'), person = text.querySelector('.person'), rule = text.querySelector('.rule');
    const itemsWrap = text.querySelector('.items'); const itemEls = itemsWrap ? [...itemsWrap.querySelectorAll('span')] : [];
    const frames = [];
    // device frame(s)
    const addDevice = (cap, device, x, y, k) => {
      const wrap = H('<div class="devicewrap" style="left:' + x + 'px;top:' + y + 'px"></div>');
      const mv = buildView(spec, { device, k, beats: [{ img: cap, start: 0, cam: [{ t: 0, z: 1.0 }, { t: def.dur || 4, z: 1.035 }] }] });
      wrap.appendChild(mv.root);
      el.appendChild(wrap);
      frames.push({ wrap, mv, x });
    };
    if (def.device === 'desktop') {
      if (!mirror) addDevice(def.capture, 'desktop', 1030, 250, 0.60);
      else addDevice(def.capture, 'desktop', 120, 250, 0.60);
    } else {
      addDevice(def.capture, 'phone', 1272, 96, 1.0);
    }
    return { el, update(lt) {
      const pp = eOut(seg(lt, 0, 0.55));
      panel.style.opacity = pp;
      bar.style.transform = 'scaleY(' + eOutQuint(seg(lt, 0.1, 0.8)) + ')';
      const ep = appear(lt, 0.08, 0.5); eyebrow.style.opacity = ep; eyebrow.style.transform = 'translateY(' + (1 - ep) * 12 + 'px)';
      const rp = eOutQuint(seg(lt, 0.18, 0.85)); roleLine.style.transform = 'translateY(' + (1 - rp) * 112 + '%)';
      const pp2 = appear(lt, 0.5, 0.6); person.style.opacity = pp2; person.style.transform = 'translateY(' + (1 - pp2) * 18 + 'px)';
      rule.style.transform = 'scaleX(' + eOutQuint(seg(lt, 0.62, 0.7)) + ')';
      itemEls.forEach((it, i) => { const p = appear(lt, 0.8 + i * 0.07, 0.5); it.style.opacity = p; it.style.transform = 'translateY(' + (1 - p) * 12 + 'px)'; });
      frames.forEach((f, i) => {
        const p = clamp(seg(lt, 0.12, 0.85), 0, 1);
        const dir = mirror ? 1 : -1;
        f.wrap.style.opacity = eOut(seg(lt, 0.12, 0.5));
        f.wrap.style.transform = 'translateX(' + dir * (1 - eOutQuint(p)) * 54 + 'px) translateY(' + (1 - eOutQuint(p)) * 16 + 'px)';
        f.mv.update(lt);
      });
    } };
  };

  BUILDERS.handoff = function (def, spec) {
    const el = H('<section class="scene handoff"><div class="bg"></div><div class="bg2"></div><div class="rail"></div><div class="backmark">' + LOGO + '</div>' +
      '<div class="head"><div class="kicker"><i></i>' + esc(def.kicker) + '</div><div class="headline"><div class="line"><span class="linner">' + esc(def.headline) + '</span></div></div></div>' +
      '<svg class="paths" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg"></svg></section>');
    el.style.setProperty('--tint', '#F3F4F6');
    const kicker = el.querySelector('.kicker'), hl = el.querySelector('.headline .linner'), svg = el.querySelector('svg');
    const mkNode = (n, i) => {
      const r = ROLES[n.role];
      const isPhone = n.device === 'phone';
      const node = H('<div class="node" style="left:' + n.x + 'px;top:' + n.y + 'px"><div class="ntag"><div class="rolechip" style="background:' + r.tint + ';color:' + r.accent + '"><i></i>' + esc(n.role) + ' · ' + esc(PEOPLE[n.role]) + '</div></div><div class="halo"></div></div>');
      const k = isPhone ? 1.0 : 0.5;
      const mv = buildView(spec, { device: n.device, k, beats: [{ img: n.cap, start: 0, cam: [{ t: 0, z: 1.0 }, { t: def.dur || 4, z: 1.03 }] }] });
      node.appendChild(mv.root);
      el.appendChild(node);
      return { node, mv, halo: node.querySelector('.halo'), n, i, r };
    };
    const nodes = [mkNode(def.from, 0), mkNode(def.to, 1)];
    // pulse path
    const fromW = def.from.device === 'phone' ? 414 : 722;
    const fromH = def.from.device === 'phone' ? 868 : 484;
    const toX = def.to.x, toY = def.to.y;
    const toH = def.to.device === 'phone' ? 868 : 484;
    const p0 = [def.from.x + fromW, def.from.y + fromH * 0.5];
    const p1 = def.to.device === 'phone' ? [toX + 8, toY + toH * 0.42] : [toX - 2, def.to.y + toH * 0.5];
    const c1 = [p0[0] + (p1[0] - p0[0]) * 0.42, Math.min(p0[1], p1[1]) - 190];
    const c2 = [p0[0] + (p1[0] - p0[0]) * 0.62, Math.min(p0[1], p1[1]) - 190];
    const dStr = 'M ' + p0[0] + ' ' + p0[1] + ' C ' + c1[0] + ' ' + c1[1] + ', ' + c2[0] + ' ' + c2[1] + ', ' + p1[0] + ' ' + p1[1];
    svg.innerHTML = '<path class="track" d="' + dStr + '"/><path class="solid" d="' + dStr + '"/><circle class="glow g0" r="22" fill="#f5ab29" opacity="0"/><circle class="glow g1" r="14" fill="#f5ab29" opacity="0.25"/><circle class="core" r="9" fill="#f5ab29" opacity="0"/><circle class="glow g2" r="7" fill="#f5ab29" opacity="0"/>';
    const track = svg.querySelector('.track'), solid = svg.querySelector('.solid');
    const g0 = svg.querySelector('.g0'), g1 = svg.querySelector('.g1'), core = svg.querySelector('.core'), g2 = svg.querySelector('.g2');
    const pathLen = solid.getTotalLength();
    solid.style.strokeDasharray = pathLen; solid.style.strokeDashoffset = pathLen;
    const tStart = def.pulseAt == null ? 0.55 : def.pulseAt, tEnd = tStart + 1.15;
    return { el, update(lt) {
      const kp = appear(lt, 0.04, 0.5); kicker.style.opacity = kp; kicker.style.transform = 'translateY(' + (1 - kp) * 10 + 'px)';
      const hp = eOutQuint(seg(lt, 0.12, 0.8)); hl.style.transform = 'translateY(' + (1 - hp) * 112 + '%)';
      nodes.forEach((nd, i) => {
        const p = clamp(seg(lt, 0.14 + i * 0.16, 0.8), 0, 1);
        nd.node.style.opacity = eOut(seg(lt, 0.14 + i * 0.16, 0.45));
        nd.node.style.transform = 'translateX(' + ((1 - eOutQuint(p)) * (i === 0 ? -46 : 46)) + 'px)';
        nd.mv.update(lt);
      });
      const sp = clamp((lt - tStart) / (tEnd - tStart), 0, 1);
      solid.style.strokeDashoffset = pathLen * (1 - eOut(sp));
      const showPulse = lt >= tStart - 0.15;
      const pp = clamp(sp, 0, 1);
      const pos = solid.getPointAtLength(pathLen * eOut(pp));
      core.setAttribute('cx', pos.x); core.setAttribute('cy', pos.y); core.setAttribute('opacity', showPulse && sp < 1 ? 1 : 0);
      g0.setAttribute('cx', pos.x); g0.setAttribute('cy', pos.y); g0.setAttribute('opacity', showPulse && sp < 1 ? 0.28 : 0);
      const posT = solid.getPointAtLength(pathLen * eOut(clamp(pp - 0.05, 0, 1)));
      g1.setAttribute('cx', posT.x); g1.setAttribute('cy', posT.y); g1.setAttribute('opacity', showPulse && sp < 1 ? 0.35 : 0);
      g2.setAttribute('cx', posT.x); g2.setAttribute('cy', posT.y); g2.setAttribute('opacity', 0);
      const land = clamp((lt - tEnd) / 0.5, 0, 1);
      const haloIn = clamp((lt - (tEnd - 0.05)) / 0.3, 0, 1);
      nodes[1].halo.style.opacity = Math.min(haloIn, 1 - clamp((lt - (tEnd + 1.1)) / 0.5, 0, 1)) * (0.9 + 0.1 * Math.sin(lt * 5));
      nodes[0].halo.style.opacity = 0;
    } };
  };

  BUILDERS.intro = function (def, spec) {
    const el = H('<section class="scene intro"><div class="bg"></div><div class="rail"></div><div class="backmark">' + LOGO + '</div>' +
      '<div class="left"><div class="ilogolock">' + LOGO + '<span>Provenance</span></div>' +
      '<div class="iheadline">' + def.headline.map(l => '<div class="line"><span class="linner">' + esc(l) + '</span></div>').join('') + '</div>' +
      '<p class="isupport">' + esc(def.support) + '</p>' +
      '<div class="iroles">' + [['Administrator', 'MV'], ['Instructor', 'EN'], ['Student', 'AC']].map(([r, ini]) => {
        const q = ROLES[r]; return '<span style="background:' + q.tint + ';color:' + q.accent + '"><i style="background:' + q.accent + '"></i>' + r + ' · ' + ini + '</span>';
      }).join('') + '</div></div>' +
      '<div class="devicewrap"></div></section>');
    const frameWrap = el.querySelector('.devicewrap');
    const k = def.k || 0.72;
    const mv = buildView(spec, { device: 'desktop', k, beats: [{ img: def.img, start: 0, cam: [{ t: 0, z: 1.0 }, { t: def.dur || 11, z: 1.035 }], fade: 0 }] });
    frameWrap.appendChild(mv.root);
    frameWrap.style.left = (def.x || 806) + 'px';
    frameWrap.style.top = (def.y || 196) + 'px';
    const hLines = [...el.querySelectorAll('.iheadline .linner')], support = el.querySelector('.isupport'), roles = [...el.querySelectorAll('.iroles span')], logolock = el.querySelector('.ilogolock');
    const chipsAt = def.chipsAt == null ? 3.2 : def.chipsAt;
    return { el, update(lt) {
      const lp = appear(lt, 0.05, 0.5); logolock.style.opacity = lp; logolock.style.transform = 'translateY(' + (1 - lp) * 12 + 'px)';
      hLines.forEach((l, i) => { const p = eOutQuint(seg(lt, 0.14 + i * 0.1, 0.85)); l.style.transform = 'translateY(' + (1 - p) * 112 + '%)'; });
      const sp = appear(lt, 0.5, 0.65); support.style.opacity = sp; support.style.transform = 'translateY(' + (1 - sp) * 14 + 'px)';
      roles.forEach((r, i) => { const p = appear(lt, chipsAt + i * 0.12, 0.55); r.style.opacity = p; r.style.transform = 'translateY(' + (1 - p) * 14 + 'px)'; });
      const fp = clamp(seg(lt, 0.1, 1.0), 0, 1);
      frameWrap.style.opacity = eOut(seg(lt, 0.1, 0.5));
      frameWrap.style.transform = 'translateX(' + ((1 - eOutQuint(fp)) * 46) + 'px) rotate(' + ((1 - eOutQuint(fp)) * -3.2) + 'deg)';
      mv.update(lt);
    } };
  };

  BUILDERS.map = function (def, spec) {
    const T = def.times;
    const el = H('<section class="scene map"><div class="bg"></div><div class="rail"></div><div class="backmark">' + LOGO + '</div>' +
      '<div class="head"><div class="eyebrow"><i></i>System map</div><div class="headline"><div class="line"><span class="linner">One clear loop.</span></div></div></div>' +
      '<div class="legend"><span><i style="background:#f5ab29"></i>Every arrow is a real feature you will see in this tour</span></div>' +
      '<svg class="flows" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg"></svg>' +
      '<div style="position:absolute;left:96px;bottom:34px;right:96px;display:flex;justify-content:space-between;align-items:center;color:#6B7280;font-size:20px"><span style="display:flex;align-items:center;gap:8px"><svg width="22" height="22" viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg"><path fill="#B71C1C" d="M539.5 164C539.5 136.386 517.036 113.696 489.612 116.933C395.135 128.085 306.574 170.678 238.626 238.626C158.829 318.423 114 426.65 114 539.5C114 652.35 158.829 760.577 238.626 840.374C306.574 908.321 395.135 950.915 489.612 962.067C517.036 965.304 539.5 942.614 539.5 915L539.5 539.5V164Z"/><path fill="#F5AB29" d="M915 539.5C942.614 539.5 965.303 517.038 962.066 489.615C957.492 450.87 947.601 412.858 932.611 376.668C911.227 325.044 879.885 278.137 840.374 238.626C800.863 199.115 753.956 167.773 702.332 146.389C666.142 131.399 628.13 121.508 589.385 116.934C561.962 113.697 539.5 136.386 539.5 164L539.5 489.5C539.5 517.114 561.886 539.5 589.5 539.5H915Z"/></svg>Provenance</span><span>One assignment · three roles</span></div></section>');
    const svg = el.querySelector('svg.flows');
    const cols = def.columns.map((c, i) => {
      const r = ROLES[c.role];
      const x = [96, 692, 1288][i];
      const col = H('<div class="col" style="left:' + x + 'px;--accent:' + r.accent + '"><div class="act" style="position:absolute;inset:-1px;border-radius:21px;border:2px solid ' + r.accent + ';opacity:0;pointer-events:none"></div><div class="accent" style="background:' + r.accent + '"></div>' +
        '<div class="chead"><div class="avatar" style="background:' + r.avatarBg + ';color:' + r.avatarFg + '">' + c.initials + '</div><div><div class="rname">' + esc(c.role) + '</div><div class="pname">' + esc(PEOPLE[c.role]) + '</div></div></div>' +
        '<ul>' + c.modules.map(m => '<li><i style="border-color:' + r.accent + '"></i><span>' + esc(m) + '</span></li>').join('') + '</ul></div>');
      el.appendChild(col);
      return { col, act: col.querySelector('.act'), c, x, w: 536 };
    });
    // flow rows
    const rows = def.rows.map((row) => {
      const y = row.y, x1 = row.x1, x2 = row.x2, dirRight = x2 > x1;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M ' + x1 + ' ' + y + ' L ' + x2 + ' ' + y);
      path.setAttribute('fill', 'none'); path.setAttribute('stroke', '#EDEDED'); path.setAttribute('stroke-width', '2.5'); path.setAttribute('stroke-linecap', 'round');
      const len = Math.abs(x2 - x1);
      path.style.strokeDasharray = len;
      svg.appendChild(path);
      const head = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      const tipX = x2 + (dirRight ? 8 : -8);
      head.setAttribute('points', dirRight ? (tipX + ',' + y + ' ' + (tipX - 18) + ',' + (y - 9) + ' ' + (tipX - 18) + ',' + (y + 9)) : (tipX + ',' + y + ' ' + (tipX + 18) + ',' + (y - 9) + ' ' + (tipX + 18) + ',' + (y + 9)));
      head.setAttribute('fill', '#F5F5F5');
      svg.appendChild(head);
      const dots = [0, 1, 2, 3].map(() => {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', '8'); c.setAttribute('fill', '#f5ab29'); c.setAttribute('opacity', '0');
        svg.appendChild(c); return c;
      });
      const lbl = H('<div class="rowlabel" style="left:' + ((x1 + x2) / 2) + 'px;top:' + y + 'px"><i></i>' + esc(row.label) + '</div>');
      el.appendChild(lbl);
      return { row, path, head, lbl, dots, len, x1, x2, y, dirRight };
    });
    const headLine = el.querySelector('.headline .linner');
    const colTimes = T.col;
    const actTimes = T.act;
    const rowOn = T.rowOn;
    const baseIn = T.baseIn;
    const pulseEnd = T.pulseEnd;
    return { el, update(lt) {
      const hp = eOutQuint(seg(lt, 0.08, 0.85)); headLine.style.transform = 'translateY(' + (1 - hp) * 112 + '%)';
      cols.forEach((col, i) => {
        const p = clamp(seg(lt, colTimes[i], 0.75), 0, 1);
        col.col.style.opacity = eOut(seg(lt, colTimes[i], 0.45));
        // active window
        let act = 0;
        for (const w of [actTimes[i], actTimes[3]]) {
          if (!w) continue;
          act = Math.max(act, Math.min(clamp((lt - w[0]) / 0.35, 0, 1), clamp((w[1] - lt) / 0.4, 0, 1)));
        }
        col.act.style.opacity = act;
        col.col.style.transform = 'translateY(' + ((1 - eOutQuint(p)) * 30 - 6 * act) + 'px) scale(' + (1 + 0.008 * act) + ')';
        col.col.style.boxShadow = act > 0 ? '0 18px 40px rgba(23,23,23,' + (0.08 * act) + '), 0 1px 2px rgba(23,23,23,0.05)' : '0 1px 2px rgba(23,23,23,0.05)';
      });
      rows.forEach((r, i) => {
        const on0 = rowOn[i];
        const p = clamp(seg(lt, on0, 0.55), 0, 1);
        const active = lt >= on0;
        const base = clamp(seg(lt, baseIn + i * 0.08, 0.4), 0, 1);
        r.path.style.opacity = active ? 1 : 0.45 * base;
        r.path.style.strokeDashoffset = r.len * (1 - eOut(active ? p : 0));
        r.head.style.opacity = active ? eOut(p) : 0.4 * base;
        const lp = appear(lt, on0 + 0.05, 0.45);
        r.lbl.style.opacity = active ? lp : 0.55 * base;
        r.lbl.classList.toggle('on', active);
        r.lbl.style.transform = 'translate(-50%,-50%) translateY(' + ((1 - lp) * 8) + 'px)';
        // pulses along active row: repeat every 2.2s
        const showDot = active && lt < pulseEnd;
        if (showDot) {
          const period = 2.2, headT = ((lt - on0) % period) / 1.25;
          r.dots.forEach((dot, k) => {
            const tt = clamp(headT - k * 0.045, 0, 1);
            if (headT > 0 && headT <= 1 && tt > 0) {
              const pos = eInOut(tt);
              dot.setAttribute('cx', lerp(r.x1, r.x2, pos)); dot.setAttribute('cy', r.y);
              dot.setAttribute('r', k === 0 ? 8 : 7 - k);
              dot.setAttribute('opacity', k === 0 ? 1 : [0, 1, 0.45, 0.28, 0.16][k]);
            } else dot.setAttribute('opacity', 0);
          });
        } else r.dots.forEach(d => d.setAttribute('opacity', 0));
        // label remains above line
      });
    } };
  };

  BUILDERS.outro = function (def, spec) {
    const T = def.times;
    const el = H('<section class="scene outro">' +
      '<div class="phaseA"><div class="bg"></div><div class="a-rail"></div><div class="a-backmark">' + LOGO + '</div>' +
      '<div class="brandtop">' + LOGO + '<span>Provenance</span></div>' +
      '<div class="ahead"><div class="line"><span class="linner">One assignment.</span></div><div class="line"><span class="linner">Three roles.</span></div></div>' +
      '<div class="roles">' + ['Administrator', 'Instructor', 'Student'].map((role) => {
        const r = ROLES[role];
        const what = { Administrator: 'Sets the term, roster and privacy.', Instructor: 'Creates work, reviews with care, records sessions.', Student: 'Writes, codes and replays lessons.' }[role];
        return '<div class="rcard" style="--accent:' + r.accent + '"><div class="top" style="background:' + r.accent + '"></div>' +
          '<div class="inner"><div class="avatar" style="background:' + r.avatarBg + ';color:' + r.avatarFg + '">' + role.slice(0, 1) + (role === 'Administrator' ? 'V' : role === 'Instructor' ? 'N' : 'C') + '</div><div><div class="rname">' + role + '</div><div class="pname">' + PEOPLE[role] + '</div></div></div>' +
          '<div class="what">' + what + '</div></div>';
      }).join('') + '</div>' +
      '<div class="loop"><div class="loopline"></div><div class="looplbl"><i></i>A record that stays clear</div></div>' +
      '<div class="asupport">Signals advise. People decide. The record stays clear.</div>' +
      '</div>' +
      '<div class="phaseB"><div class="brandscene endcard" style="position:absolute;inset:0"><div class="inner">' +
      '<div class="logo">' + LOGO + '</div>' +
      '<div class="wordmask"><div class="word"><span class="linner" style="display:block">Provenance</span></div></div>' +
      '<div class="rule"></div><div class="tagline">Advisory signals. Human decisions.</div>' +
      '</div></div></div></section>');
    const phaseA = el.querySelector('.phaseA'), phaseB = el.querySelector('.phaseB');
    const bBrand = phaseB.querySelector('.brandscene');
    phaseB.style.background = '#171717';
    phaseB.style.opacity = 0;
    const aLines = [...el.querySelectorAll('.ahead .linner')];
    const cards = [...el.querySelectorAll('.rcard')];
    const loopline = el.querySelector('.loopline'), looplbl = el.querySelector('.looplbl'), asupport = el.querySelector('.asupport');
    const bLogo = phaseB.querySelector('.logo'), bWord = phaseB.querySelector('.word .linner'), bRule = phaseB.querySelector('.rule'), bTag = phaseB.querySelector('.tagline');
    const tA = T.tA, tB = T.tB, tC = T.tC, tBrand = T.tBrand;
    const endTimes = T.endTimes;
    return { el, update(lt, dur) {
      // phase A
      const outA = clamp((lt - tBrand) / 0.45, 0, 1);
      phaseA.style.opacity = 1 - outA;
      phaseA.style.display = outA >= 1 ? 'none' : 'block';
      if (outA < 1) {
        aLines.forEach((l, i) => { const p = eOutQuint(seg(lt, (i === 0 ? tA : tB) - 0.12, 0.8)); l.style.transform = 'translateY(' + (1 - p) * 112 + '%)'; });
        cards.forEach((c, i) => {
          const p0 = clamp(seg(lt, tB + 0.1 + i * 0.12, 0.8), 0, 1);
          const pulseAt = [tC + 0.15, tC + 0.75, tC + 1.35][i];
          const hi = Math.min(clamp((lt - pulseAt) / 0.3, 0, 1), 1 - clamp((lt - (pulseAt + 1.15)) / 0.5, 0, 1));
          c.style.opacity = eOut(seg(lt, tB + 0.1 + i * 0.12, 0.45));
          c.style.transform = 'translateY(' + ((1 - eOutQuint(p0)) * 34 - 8 * hi) + 'px)';
          c.style.boxShadow = '0 1px 2px rgba(23,23,23,0.05), 0 0 0 ' + (2.5 * hi) + 'px ' + ROLES[['Administrator', 'Instructor', 'Student'][i]].accent;
        });
        const lp = eOutQuint(seg(lt, tC + 1.2, 0.8));
        loopline.style.transform = 'scaleY(' + lp + ')'; loopline.style.opacity = 0.7 * lp;
        const llp = appear(lt, tC + 1.55, 0.5); looplbl.style.opacity = llp; looplbl.style.transform = 'translateX(-50%) translateY(' + ((1 - llp) * 10) + 'px)';
        const sp = appear(lt, tC + 0.5, 0.6); asupport.style.opacity = sp; asupport.style.transform = 'translateY(' + ((1 - sp) * 12) + 'px)';
      }
      // phase B
      phaseB.style.opacity = clamp((lt - tBrand) / 0.45, 0, 1);
      if (lt >= tBrand - 0.05) {
        const bl = clamp(seg(lt, tBrand + endTimes[0], 0.75), 0, 1);
        bLogo.style.opacity = eOut(seg(lt, tBrand + endTimes[0], 0.4));
        bLogo.style.transform = 'scale(' + (bl <= 0 ? 0.001 : 0.9 + 0.1 * eSpring(bl)) + ')';
        const bw = eOutQuint(seg(lt, tBrand + endTimes[1], 0.8)); bWord.style.transform = 'translateY(' + (1 - bw) * 112 + '%)';
        bRule.style.transform = 'scaleX(' + eOutQuint(seg(lt, tBrand + endTimes[2], 0.75)) + ')';
        const bt = appear(lt, tBrand + endTimes[3], 0.6); bTag.style.opacity = bt; bTag.style.transform = 'translateY(' + ((1 - bt) * 14) + 'px)';
      }
    } };
  };

  /* ============================ INIT / RENDER ============================ */
  let built = [];
  let specRef = null;
  window.init = function (spec) {
    specRef = spec;
    built = [];
    const stage = document.getElementById('stage');
    stage.innerHTML = '';
    for (const def of spec.scenes) {
      const builder = BUILDERS[def.type];
      if (!builder) { console.error('no builder for', def.type); continue; }
      const scene = builder(def, spec, spec);
      scene.el.style.display = 'none';
      stage.appendChild(scene.el);
      built.push({ def, el: scene.el, update: scene.update });
    }
    const w = document.createElement('div');
    w.id = 'wipe';
    w.innerHTML = '<div class="sheet"><div class="panel"></div><div class="s1"></div><div class="s2"></div><div class="s3"></div><div class="s4"></div>' +
      '<div class="center">' + LOGO + '<div class="l"></div><div class="w">Provenance</div></div></div>';
    stage.appendChild(w);
    // preload images
    return Promise.all([...document.images].map(img => img.complete ? 0 : new Promise(r => { img.onload = r; img.onerror = r; }))).then(() => document.fonts.ready);
  };
  window.renderAt = function (tAbs) {
    // branded scene wipe: slides in over the cut, slides out on the new scene
    const wi = document.getElementById('wipe');
    if (wi) {
      let active = false;
      for (let i = 1; i < built.length; i++) {
        const b = built[i].def.start;
        const dt = tAbs - b;
        if (dt >= -0.2 && dt <= 0.3) {
          active = true;
          let x;
          if (dt < 0) { const p = (dt + 0.2) / 0.2; x = -102 + 102 * eOut(p); }
          else { const p = dt / 0.3; x = 102 * (p * p); }
          wi.style.display = 'block';
          wi.querySelector('.sheet').style.transform = 'translateX(' + x + '%)';
          break;
        }
      }
      if (!active) wi.style.display = 'none';
    }
    for (const s of built) {
      const lt = tAbs - s.def.start;
      const dur = s.def.end - s.def.start;
      if (lt < -0.0005 || lt >= dur - 0.0005) {
        if (s.el.style.display !== 'none') s.el.style.display = 'none';
        continue;
      }
      if (s.el.style.display !== 'block') s.el.style.display = 'block';
      s.update(lt, dur);
    }
  };
})();
