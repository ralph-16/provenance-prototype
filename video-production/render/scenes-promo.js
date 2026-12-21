/* Promo scenes P01–P11. Each fn returns a plain-JSON scene def. */
export default {
  P01(ctx, { sfx }) {
    sfx(0.15, 'swell', 0.9); sfx(0.95, 'tick', 0.7);
    return {
      type: 'typo',
      lines: [
        { html: 'What if integrity tools', at: 0.16 },
        { html: 'helped writers <span class="hl">grow,</span>', at: 0.78 },
        { html: 'instead of suspecting them?', at: 1.95 }
      ]
    };
  },

  P02(ctx, { sfx }) {
    const s = ctx.s;
    sfx(0.12, 'swell', 0.8); sfx(0.9, 'tick', 0.7); sfx(s(1).start - 0.05, 'tick', 0.6);
    return {
      type: 'typo', cls: 'problem', grid: true,
      lines: [
        { html: 'Signals without context accuse.', at: 0.14 },
        { html: 'People need <span class="hl">context,</span>', at: s(1).start - 0.1 },
        { html: 'not verdicts.', cls: 'soft', at: s(1).start + 0.5 }
      ]
    };
  },

  P03(ctx, { sfx }) {
    sfx(0.1, 'swell', 0.9); sfx(0.8, 'chime', 0.8);
    return {
      type: 'brand', mode: 'reveal', sub: 'Built for higher education.',
      times: { logo: 0.1, word: 0.32, rule: 0.86, tag: 1.0, sub: 2.9 }
    };
  },

  P04(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const hi = [
      [s(1).start - 0.08, s(1).end + 0.15],
      [s(2).start - 0.08, s(2).end + 0.15],
      [s(3).start - 0.08, s(3).end + 0.2]
    ];
    sfx(s(1).start - 0.08, 'tap', 0.7); sfx(s(2).start - 0.08, 'tap', 0.7); sfx(s(3).start - 0.08, 'tap', 0.7);
    sfx(d - 0.55, 'whoosh', 0.5);
    return {
      type: 'montage', dur: d,
      headline: ['One workspace.', 'Three roles.'],
      cards: [
        { role: 'Administrator', initials: 'MV', img: 'admin_overview', device: 'desktop', x: 148, y: 362, w: 600, hi: [hi[0]] },
        { role: 'Instructor', initials: 'EN', img: 'instr_assignments', device: 'desktop', x: 772, y: 322, w: 620, hi: [hi[1]] },
        { role: 'Student', initials: 'AC', img: 'phone_assignments', device: 'phone', x: 1494, y: 326, w: 258, k: 258 / 390, hi: [hi[2]] }
      ]
    };
  },

  P05(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = 0.82, b3 = Math.min(s(1).start + 1.55, d - 1.15);
    sfx(0.68, 'tap', 0.8); sfx(b2, 'whoosh', 0.45);
    sfx(1.6, 'tap', 0.6); sfx(2.22, 'tap', 0.6); sfx(b3, 'whoosh', 0.45); sfx(b3 + 0.3, 'chime', 0.8);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ["Create once.","Share wider."],
      beats: [
        {
          img: 'instr_assignments', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.72, z: 1.26, cx: 830, cy: 330 }],
          cursor: [{ t: 0.34, box: 'createBtn', dx: -26, dy: 6 }, { t: 0.7, box: 'createBtn', dx: 4, dy: 8, click: true }]
        },
        {
          img: 'instr_assign_filled', start: b2,
          cam: [{ t: b2, z: 1.3, cx: 720, cy: 430 }, { t: 1.25, z: 1.52, cx: 720, cy: 405 }],
          cursor: [{ t: 1.05, box: 'courseLIT305', dx: -96, dy: 14 }, { t: 1.62, box: 'courseLIT305', click: true }, { t: 2.05, box: 'secB', click: true }],
          callouts: [
            { t0: s(1).start + 0.25, t1: s(1).start + 1.1, box: 'courses', label: 'LIT 201 + LIT 305' },
            { t0: s(1).start + 1.25, t1: s(1).end - 0.05, box: 'sections', label: 'Section A + Section B' }
          ]
        },
        {
          img: 'instr_assign_saved_row', start: b3,
          cam: [{ t: b3, z: 1.08, cx: 730, cy: 520 }, { t: b3 + 0.45, z: 1.2, cx: 730, cy: 520 }],
          callouts: [{ t0: b3 + 0.25, t1: d - 0.05, rect: [520, 492, 310, 42], label: 'Two courses, two sections' }]
        }
      ]
    };
  },

  P06(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = Math.max(s(2).start - 0.15, 1.75);
    sfx(0.45, 'tick', 0.6); sfx(1.15, 'ping', 0.8); sfx(b2, 'whoosh', 0.45);
    return {
      type: 'product', role: 'student',
      device: 'desktop',
      headline: ["A signal she","can read."],
      beats: [
        {
          img: 'student_a1_typed', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.55, z: 1.25, cx: 760, cy: 470 }, { t: 1.2, z: 1.86, cx: 1050, cy: 450 }],
          callouts: [{ t0: s(1).start - 0.15, t1: s(2).start + 0.1, box: 'band', label: 'Review suggested', side: 'bottom' }]
        },
        {
          img: 'student_a1_typed_end', start: b2,
          cam: [{ t: b2, z: 1.15, cx: 720, cy: 480 }, { t: b2 + 0.5, z: 1.5, cx: 720, cy: 470 }]
        }
      ]
    };
  },

  P07(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const s0end = s(0).end, b2 = s0end - 0.35;
    sfx(s0end - 0.36, 'tap', 0.8); sfx(b2, 'rise', 0.6); sfx(b2 + 0.5, 'chime', 0.8);
    return {
      type: 'product', role: 'student',
      device: 'desktop',
      headline: ["Code that","runs here."],
      beats: [
        {
          img: 'student_a8_editor', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.8, z: 1.22, cx: 780, cy: 500 }, { t: s0end - 0.5, z: 1.38, cx: 770, cy: 490 }],
          cursor: [{ t: 0.6, box: 'runBtn', dx: 14, dy: 8 }, { t: s0end - 0.36, box: 'runBtn', dx: 6, dy: 8, click: true }],
          callouts: [{ t0: s0end - 1.0, t1: s0end - 0.12, box: 'runBtn', label: 'Run project', side: 'bottom' }]
        },
        {
          img: 'student_a8_ran', start: b2,
          cam: [{ t: b2, z: 1.15, cx: 740, cy: 480 }, { t: b2 + 0.55, z: 1.9, box: 'consoleBox' }],
          callouts: [{ t0: s(1).start + 0.08, t1: d - 0.08, box: 'output', label: 'Output', side: 'top' }]
        }
      ]
    };
  },

  P08(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(0).start + 0.9, b3 = s(1).start - 0.1, b4 = s(1).start + 1.15;
    sfx(0.9, 'tap', 0.8); sfx(b2 + 0.2, 'tick', 0.55); sfx(b2 + 0.38, 'tick', 0.55); sfx(b2 + 0.56, 'tick', 0.55);
    sfx(b3, 'whoosh', 0.4); sfx(s(1).start + 0.38, 'tap', 0.6); sfx(b4, 'whoosh', 0.4); sfx(b4 + 0.34, 'tap', 0.8); sfx(b4 + 0.62, 'chime', 0.7);
    return {
      type: 'product', role: 'student',
      device: 'desktop',
      headline: ["Replay, line","by line."],
      beats: [
        {
          img: 'student_replay_initial', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.7, z: 1.42, cx: 1136, cy: 500 }],
          cursor: [{ t: 0.62, box: 'play', dx: 8, dy: 8 }]
        },
        {
          img: 'student_replay_playing', start: b2,
          cam: [{ t: b2, z: 1.25, cx: 1100, cy: 470 }, { t: b2 + 0.45, z: 1.55, cx: 1090, cy: 470 }]
        },
        {
          img: 'student_replay_scrubbed', start: b3,
          cam: [{ t: b3, z: 1.35, cx: 1100, cy: 550 }, { t: b3 + 0.42, z: 1.72, cx: 1170, cy: 620 }],
          callouts: [{ t0: b3 + 0.14, t1: b4 - 0.05, box: 'range', label: 'Scrub or jump to a section', side: 'bottom' }],
          cursor: [{ t: s(1).start + 0.3, box: 'range', dx: 40, dy: 22, click: true }]
        },
        {
          img: 'student_replay_copied', start: b4,
          cam: [{ t: b4, z: 1.05, cx: 900, cy: 520 }, { t: b4 + 0.34, z: 1.32, cx: 1000, cy: 480 }, { t: b4 + 0.72, z: 1.2, cx: 880, cy: 560 }],
          cursor: [{ t: b4 + 0.08, box: 'copy', dx: 0, dy: 0 }, { t: b4 + 0.32, box: 'copy', dx: 0, dy: 0, click: true }],
          callouts: [{ t0: b4 + 0.04, t1: b4 + 0.62, box: 'copy', label: 'Copy into her editor', side: 'top' }]
        }
      ]
    };
  },

  P09(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(1).start - 0.08;
    sfx(0.7, 'ping', 0.75); sfx(s(1).start - 0.1, 'whoosh', 0.45); sfx(s(1).start + 0.5, 'tap', 0.75); sfx(d - 0.55, 'chime', 0.8);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ["Review with","context."],
      support: 'Advisory evidence. Human decision.',
      beats: [
        {
          img: 'instr_case_top', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.7, z: 1.42, cx: 720, cy: 360 }, { t: 1.1, z: 1.56, cx: 720, cy: 372 }],
          callouts: [
            { t0: 0.7, t1: s(0).end - 0.25, box: 'band', label: 'Review suggested', side: 'bottom' },
            { t0: s(0).end - 0.15, t1: b2 - 0.05, box: 'reasons', label: 'Plain reasons, not a verdict', side: 'bottom' }
          ]
        },
        {
          img: 'instr_case_decision', start: b2,
          cam: [{ t: b2, z: 1.25, cx: 720, cy: 580 }, { t: b2 + 0.45, z: 1.55, cx: 720, cy: 600 }],
          callouts: [{ t0: s(1).start + 0.15, t1: d - 0.05, box: 'decisionField', label: 'Clear flag with a note', side: 'top' }],
          cursor: [{ t: s(1).start + 0.3, box: 'clear', click: true }]
        }
      ]
    };
  },

  P10(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    sfx(s(0).end - 0.05, 'tap', 0.7); sfx(s(1).start - 0.1, 'rise', 0.5); sfx(s(1).start + 0.7, 'tap', 0.7); sfx(d - 0.5, 'chime', 0.7);
    return {
      type: 'duo', headline: ['Reports.', 'A clear audit trail.'],
      panes: [
        {
          role: 'instr', img: 'instr_reports_exported', x: 86, y: 346, w: 642, k: 0.58, from: 0.1,
          cam: [{ t: s(0).start - 0.15, z: 1.04, cx: 720, cy: 450 }, { t: s(0).start + 0.5, z: 1.45, cx: 930, cy: 330 }],
          callouts: [{ t0: s(0).start + 0.35, t1: s(0).end + 0.35, box: 'exportBtn', label: 'Export CSV', side: 'bottom' }],
          cursor: [{ t: s(0).end - 0.08, box: 'exportBtn', dx: 0, dy: 4, click: true }]
        },
        {
          role: 'admin', img: 'admin_audit_exported', x: 1000, y: 346, w: 642, k: 0.58, from: 0.24,
          cam: [{ t: s(1).start - 0.2, z: 1.02, cx: 720, cy: 450 }, { t: s(1).start + 0.5, z: 1.4, cx: 920, cy: 400 }],
          callouts: [{ t0: s(1).start + 0.55, t1: d - 0.05, box: 'toast', label: 'Audit CSV exported', side: 'top' }],
          cursor: [{ t: s(1).start + 0.45, box: 'exportBtn', dx: 0, dy: 4 }, { t: s(1).start + 0.72, box: 'exportBtn', dx: 0, dy: 4, click: true }]
        }
      ]
    };
  },

  P11(ctx, { sfx }) {
    sfx(0.1, 'swell', 0.85); sfx(0.95, 'chime', 0.75);
    return {
      type: 'brand', mode: 'endcard', times: { logo: 0.12, word: 0.35, rule: 0.8, tag: 1.08 }
    };
  }
};
