/* Walkthrough scenes W01–W12 (intro, map, Administrator, Instructor start). */
export default {
  W01(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    sfx(0.3, 'swell', 0.9); sfx(s(1).start - 0.2, 'tick', 0.6);
    sfx(s(1).start + 0.22, 'tap', 0.55); sfx(s(1).start + 0.34, 'tap', 0.55); sfx(s(1).start + 0.46, 'tap', 0.55);
    return {
      type: 'intro', img: 'signin', k: 0.72, x: 806, y: 196, dur: d, chipsAt: s(1).start - 0.2,
      headline: ['One assignment.', 'Three roles.'],
      support: 'A learning and academic-integrity workspace.'
    };
  },

  W02(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const xA = 364, xI = 960, xS = 1556, y0 = 734, dy = 74;
    sfx(s(1).start + 0.45, 'tick', 0.6); sfx(s(2).start + 0.35, 'ping', 0.7);
    sfx(s(3).start + 0.35, 'ping', 0.7); sfx(s(5).start + 0.25, 'ping', 0.7); sfx(s(6).start, 'whoosh', 0.45);
    return {
      type: 'map',
      columns: [
        { role: 'Administrator', initials: 'MV', modules: ['Term setup', 'Roster and roles', 'Privacy and retention', 'Audit log'] },
        { role: 'Instructor', initials: 'EN', modules: ['Courses and assignments', 'Integrity review', 'Coding sessions', 'Reports'] },
        { role: 'Student', initials: 'AC', modules: ['My assignments', 'Writing workspace', 'Coding lab', 'Replay library'] }
      ],
      rows: [
        { y: y0, x1: xA, x2: xI, label: 'Term, roster, privacy' },
        { y: y0 + dy, x1: xI, x2: xS, label: 'Assignment, replay' },
        { y: y0 + 2 * dy, x1: xS, x2: xI, label: 'Submission, context' },
        { y: y0 + 3 * dy, x1: xA, x2: xS, label: 'Decisions, audit events' }
      ],
      times: {
        col: [s(1).start - 0.05, s(2).start - 0.05, s(3).start - 0.05],
        act: [[s(1).start - 0.15, s(1).end + 0.25], [s(2).start - 0.15, s(2).end + 0.25], [s(3).start - 0.15, s(3).end + 0.25], null],
        rowOn: [s(1).start + 0.45, s(2).start + 0.35, s(3).start + 0.35, s(5).start + 0.25],
        baseIn: s(1).start - 0.1, pulseEnd: ctx.ve + 0.35
      }
    };
  },

  W03(ctx, { sfx }) {
    sfx(0.1, 'swell', 0.85); sfx(0.75, 'chime', 0.7);
    return {
      type: 'chapter', role: 'Administrator',
      device: 'desktop', capture: 'admin_overview', dur: ctx.dur,
      chapter: 'Chapter one', initials: 'MV', name: 'Maya Villanueva', unit: 'Administrator · Academic office',
      items: ['Academic terms', 'Users and roles', 'Privacy and settings', 'Audit log']
    };
  },

  W04(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(1).end - 0.15, mid = s(2).start + 2.5, b3 = s(2).end - 0.35;
    sfx(s(1).start, 'tick', 0.6); sfx(b2, 'whoosh', 0.45); sfx(mid, 'tick', 0.55); sfx(b3, 'whoosh', 0.45); sfx(b3 + 0.3, 'ping', 0.7);
    return {
      type: 'product', role: 'admin',
      device: 'desktop',
      headline: ["The term at","a glance."],
      beats: [
        {
          img: 'admin_overview', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.65, z: 1.07, cx: 830, cy: 330 }],
          callouts: [{ t0: s(1).start - 0.05, t1: s(1).end - 0.25, box: 'kpis', label: 'Users · sections · cases · submissions', side: 'bottom' }]
        },
        {
          img: 'admin_overview', start: b2,
          cam: [{ t: b2, z: 1.12, cx: 830, cy: 460 }, { t: b2 + 0.5, z: 1.28, cx: 880, cy: 500 }],
          callouts: [
            { t0: b2 + 0.35, t1: mid - 0.05, box: 'bands', label: 'Advisory signal bands', side: 'top' },
            { t0: mid, t1: s(2).end - 0.05, box: 'states', label: 'Review states', side: 'top' }
          ]
        },
        {
          img: 'admin_overview_queue', start: b3,
          cam: [{ t: b3, z: 1.2, cx: 720, cy: 470 }, { t: b3 + 0.45, z: 1.45, cx: 720, cy: 475 }],
          callouts: [{ t0: b3 + 0.25, t1: d - 0.12, box: 'queue', label: 'Review queue', side: 'top' }]
        }
      ]
    };
  },

  W05(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = 1.25, b3 = 4.25;
    sfx(1.15, 'tap', 0.75); sfx(1.75, 'tick', 0.5); sfx(2.65, 'tick', 0.5); sfx(4.15, 'tap', 0.8);
    sfx(b2, 'whoosh', 0.4); sfx(b3, 'whoosh', 0.4); sfx(b3 + 0.35, 'chime', 0.75);
    return {
      type: 'product', role: 'admin',
      device: 'desktop',
      headline: ["Add a user.","Logged."],
      beats: [
        {
          img: 'admin_users', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 1.0, z: 1.28, cx: 878, cy: 320 }],
          cursor: [{ t: s(0).start + 0.6, box: 'addBtn', dx: -30, dy: 8 }, { t: 1.15, box: 'addBtn', dx: 4, dy: 10, click: true }]
        },
        {
          img: 'admin_adduser_form', start: b2,
          cam: [{ t: b2, z: 1.35, cx: 720, cy: 460 }, { t: b2 + 0.6, z: 1.52, cx: 720, cy: 460 }],
          cursor: [{ t: 1.75, box: 'name', dx: 160, dy: 20, click: true }, { t: 2.65, box: 'role', dx: 60, dy: 20, click: true }, { t: 3.45, box: 'save', dx: 10, dy: 10 }, { t: 4.15, box: 'save', dx: 4, dy: 10, click: true }],
          callouts: [{ t0: 3.3, t1: 4.1, box: 'save', label: 'Save', side: 'top' }]
        },
        {
          img: 'admin_adduser_saved', start: b3,
          cam: [{ t: b3, z: 1.05, cx: 800, cy: 520 }, { t: b3 + 0.5, z: 1.42, cx: 860, cy: 590 }],
          callouts: [{ t0: b3 + 0.55, t1: d - 0.12, box: 'row', label: 'New account, added at once', side: 'top' }]
        }
      ]
    };
  },

  W06(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(0).start + 2.7, b3 = s(1).start - 0.15, b4 = s(1).start + 2.1, b5 = s(1).start + 4.0;
    sfx(s(0).start + 1.6, 'tick', 0.5); sfx(b2, 'whoosh', 0.4); sfx(b3, 'whoosh', 0.4);
    sfx(s(1).start + 0.55, 'tap', 0.6); sfx(s(1).start + 1.9, 'tap', 0.75); sfx(b4, 'whoosh', 0.4);
    sfx(b5 + 0.28, 'tap', 0.75); sfx(b5 + 0.5, 'chime', 0.7);
    return {
      type: 'product', role: 'admin',
      device: 'desktop',
      headline: ["Privacy,","then the log."],
      beats: [
        {
          img: 'admin_settings', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.6, z: 1.28, cx: 720, cy: 400 }, { t: 2.15, z: 1.36, cx: 700, cy: 569 }],
          callouts: [
            { t0: s(0).start + 0.35, t1: s(0).start + 1.5, box: 'termsCard', label: 'Academic terms', side: 'top' },
            { t0: s(0).start + 1.65, t1: ctx.dur, box: 'switches', label: 'Consent switches', side: 'top' }
          ]
        },
        {
          img: 'admin_settings_privacy', start: b2,
          cam: [{ t: b2, z: 1.2, cx: 660, cy: 520 }, { t: b2 + 0.45, z: 1.42, cx: 620, cy: 560 }],
          callouts: [{ t0: b2 + 0.5, t1: s(0).end + 0.12, box: 'privacy', label: 'Privacy and retention', side: 'top' }]
        },
        {
          img: 'admin_audit', start: b3,
          cam: [{ t: b3, z: 1.08, cx: 720, cy: 430 }, { t: b3 + 0.45, z: 1.32, cx: 620, cy: 390 }],
          cursor: [{ t: s(1).start + 0.25, box: 'search', dx: 200, dy: 20 }, { t: s(1).start + 0.6, box: 'search', dx: 200, dy: 20, click: true }, { t: s(1).start + 1.4, box: 'firstRow', dx: 320, dy: 44 }, { t: s(1).start + 1.85, box: 'firstRow', dx: 320, dy: 44, click: true }],
          callouts: [{ t0: s(1).start + 0.4, t1: b4 - 0.1, box: 'search', label: 'Filter the selected term', side: 'bottom' }]
        },
        {
          img: 'admin_audit_event', start: b4,
          cam: [{ t: b4, z: 1.25, cx: 720, cy: 400 }, { t: b4 + 0.4, z: 1.5, cx: 720, cy: 380 }],
          callouts: [{ t0: b4 + 0.45, t1: s(1).start + 3.85, box: 'list', label: 'One audit event', side: 'bottom' }]
        },
        {
          img: 'admin_audit_exported', start: b5,
          cam: [{ t: b5, z: 1.12, cx: 760, cy: 420 }, { t: b5 + 0.45, z: 1.34, cx: 820, cy: 520 }],
          cursor: [{ t: b5 + 0.08, box: 'exportBtn', dx: 40, dy: 8 }, { t: b5 + 0.26, box: 'exportBtn', dx: 40, dy: 8, click: true }],
          callouts: [{ t0: b5 + 0.4, t1: d - 0.12, box: 'toast', label: 'Audit CSV exported', side: 'top' }]
        }
      ]
    };
  },

  W07(ctx, { sfx }) {
    sfx(0.35, 'whoosh', 0.5); sfx(0.8, 'rise', 0.55); sfx(1.95, 'chime', 0.7);
    return {
      type: 'handoff', kicker: 'Term ready', headline: 'Over to the Instructor.', pulseAt: 0.8, dur: ctx.dur,
      from: { role: 'Administrator',
      device: 'desktop', cap: 'admin_overview', x: 112, y: 352 },
      to: { role: 'Instructor',
      device: 'desktop', cap: 'instr_course_lit201', x: 1086, y: 352 }
    };
  },

  W08(ctx, { sfx }) {
    sfx(0.1, 'swell', 0.85); sfx(0.75, 'chime', 0.7);
    return {
      type: 'chapter', role: 'Instructor',
      device: 'desktop', capture: 'instr_course_lit201', dur: ctx.dur, mirror: true,
      chapter: 'Chapter two', initials: 'EN', name: 'Dr. Elias Navarro', unit: 'Instructor · Literature',
      items: ['Courses', 'Assignments', 'Integrity review', 'Coding sessions', 'Reports']
    };
  },

  W09(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const cU = s(1).start + 2.5, cP = s(1).start + 4.75;
    sfx(s(1).start + 0.15, 'tick', 0.55); sfx(cU, 'ping', 0.7); sfx(cP, 'ping', 0.7);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ["One course","page."],
      beats: [{
        img: 'instr_course_lit201', start: 0,
        cam: [{ t: 0.08, z: 1.0, cx: 720, cy: 450 }, { t: 0.75, z: 1.06, cx: 720, cy: 440 }, { t: s(1).start + 0.4, z: 1.09, cx: 720, cy: 470 }],
        callouts: [
          { t0: s(1).start + 0.2, t1: s(1).start + 2.35, box: 'tabs', label: 'Posts · Assignments · Members', side: 'top' },
          { t0: cU, t1: s(1).start + 4.65, box: 'groupUpcoming', label: 'Upcoming', side: 'top' },
          { t0: cP, t1: d - 0.12, box: 'groupPast', label: 'Past due', side: 'bottom' }
        ]
      }]
    };
  },

  W10(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(0).end - 0.15, b3 = s(1).start + 1.5, b4 = s(3).end - 0.25;
    const tC1 = s(2).start + 1.7, tC2 = s(2).start + 3.6, tS1 = s(3).start + 1.5, tS2 = s(3).start + 3.0;
    sfx(s(0).start + 1.5, 'tap', 0.8); sfx(b2, 'whoosh', 0.4);
    sfx(tC1, 'tap', 0.55); sfx(tC2, 'tap', 0.55); sfx(tS1, 'tap', 0.55); sfx(tS2, 'tap', 0.55);
    sfx(s(3).end - 0.45, 'tap', 0.8); sfx(b4, 'whoosh', 0.4); sfx(b4 + 0.35, 'chime', 0.75);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ["Create it","once."],
      support: 'Two courses, two sections, one roster.',
      beats: [
        {
          img: 'instr_assignments', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 1.45, z: 1.3, cx: 800, cy: 330 }],
          cursor: [{ t: s(0).start + 0.8, box: 'createBtn', dx: -30, dy: 8 }, { t: s(0).start + 1.5, box: 'createBtn', dx: 4, dy: 10, click: true }]
        },
        {
          img: 'instr_assign_empty', start: b2,
          cam: [{ t: b2, z: 1.4, cx: 720, cy: 330 }]
        },
        {
          img: 'instr_assign_filled', start: b3,
          cam: [
            { t: b3, z: 1.34, cx: 720, cy: 360 }, { t: b3 + 0.55, z: 1.2, cx: 720, cy: 420 },
            { t: s(2).start + 0.1, z: 1.2, cx: 720, cy: 420 }, { t: s(2).start + 0.5, z: 1.6, cx: 720, cy: 380 },
            { t: s(3).start + 0.5, z: 1.6, cx: 720, cy: 380 }, { t: s(3).end - 0.7, z: 1.52, cx: 720, cy: 430 }
          ],
          cursor: [
            { t: tC1, box: 'courseLIT201', dx: 12, dy: 12, click: true }, { t: tC2, box: 'courseLIT305', dx: 12, dy: 12, click: true },
            { t: tS1, box: 'secA', dx: 12, dy: 12, click: true }, { t: tS2, box: 'secB', dx: 12, dy: 12, click: true },
            { t: s(3).end - 0.75, box: 'save', dx: 20, dy: 10 }, { t: s(3).end - 0.45, box: 'save', dx: 12, dy: 10, click: true }
          ],
          callouts: [
            { t0: s(2).start + 0.25, t1: s(2).end - 0.08, box: 'courses', label: 'LIT 201 + LIT 305', side: 'top' },
            { t0: s(3).start + 0.25, t1: s(3).end - 0.08, box: 'sections', label: 'Section A + Section B', side: 'top' }
          ]
        },
        {
          img: 'instr_assign_saved_row', start: b4,
          cam: [{ t: b4, z: 1.08, cx: 730, cy: 520 }, { t: b4 + 0.45, z: 1.22, cx: 730, cy: 520 }],
          callouts: [{ t0: s(4).start + 0.1, t1: d - 0.12, rect: [300, 452, 1102, 170], label: 'One assignment, two courses, two sections', side: 'bottom' }]
        }
      ]
    };
  },

  W11(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = 1.45, b3 = s(1).start + 2.45, b4 = s(2).start - 0.15;
    sfx(s(0).start + 1.25, 'tap', 0.75); sfx(b2, 'whoosh', 0.4); sfx(s(0).start + 3.0, 'ping', 0.7);
    sfx(s(1).start + 0.15, 'tick', 0.55); sfx(b3, 'whoosh', 0.4); sfx(b4, 'whoosh', 0.4); sfx(s(2).start + 0.1, 'chime', 0.65);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ["Advisory","evidence."],
      support: 'Never a verdict.',
      beats: [
        {
          img: 'instr_integrity', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.55, z: 1.22, cx: 720, cy: 440 }],
          cursor: [{ t: s(0).start + 0.75, box: 'row2041', dx: 260, dy: 34 }, { t: s(0).start + 1.25, box: 'row2041', dx: 260, dy: 34, click: true }]
        },
        {
          img: 'instr_case_top', start: b2,
          cam: [{ t: b2, z: 1.3, cx: 720, cy: 290 }, { t: b2 + 0.55, z: 1.55, cx: 720, cy: 350 }],
          callouts: [
            { t0: s(0).start + 3.0, t1: s(0).end - 0.1, box: 'band', label: 'Review suggested', side: 'top' },
            { t0: s(1).start + 0.15, t1: b3 - 0.05, box: 'reasons', label: 'Plain reasons', side: 'bottom' }
          ]
        },
        {
          img: 'instr_case_bottom', start: b3,
          cam: [{ t: b3, z: 1.3, cx: 720, cy: 430 }, { t: b3 + 0.55, z: 1.5, cx: 720, cy: 430 }]
        },
        {
          img: 'instr_case_decision', start: b4,
          cam: [{ t: b4, z: 1.35, cx: 720, cy: 380 }, { t: b4 + 0.5, z: 1.52, cx: 720, cy: 400 }],
          callouts: [{ t0: s(2).start + 0.15, t1: d - 0.12, box: 'decisionField', label: 'Advisory evidence, human decision', side: 'top' }]
        }
      ]
    };
  },

  W12(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(0).start + 1.6, b3 = s(1).start - 0.15;
    sfx(s(0).start + 0.55, 'tap', 0.65); sfx(s(0).start + 1.35, 'tick', 0.5); sfx(b2, 'whoosh', 0.35);
    sfx(s(1).start - 0.3, 'tap', 0.8); sfx(b3, 'whoosh', 0.4); sfx(b3 + 0.3, 'chime', 0.8);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ["Decide with","a note."],
      beats: [
        {
          img: 'instr_case_bottom', start: 0,
          cam: [{ t: 0.1, z: 1.25, cx: 720, cy: 470 }, { t: 0.5, z: 1.45, cx: 720, cy: 520 }],
          cursor: [{ t: s(0).start + 0.5, box: 'decision', dx: 8, dy: 8 }, { t: s(0).start + 0.62, box: 'decision', dx: 8, dy: 8, click: true }],
          callouts: [{ t0: s(0).start + 0.6, t1: s(0).start + 1.55, box: 'decision', label: 'Clear flag', side: 'right' }]
        },
        {
          img: 'instr_case_decision', start: b2,
          cam: [{ t: b2, z: 1.42, cx: 720, cy: 560 }, { t: b2 + 0.4, z: 1.52, cx: 720, cy: 570 }],
          cursor: [{ t: s(0).start + 1.85, box: 'note', dx: 240, dy: 56 }, { t: s(0).start + 2.2, box: 'save', dx: -20, dy: 8 }, { t: s(1).start - 0.3, box: 'save', dx: -20, dy: 8, click: true }],
          callouts: [{ t0: s(0).start + 2.0, t1: s(1).start + 0.15, box: 'note', label: 'Reviewer note', side: 'bottom' }]
        },
        {
          img: 'instr_case_saved', start: b3,
          cam: [{ t: b3, z: 1.1, cx: 760, cy: 540 }, { t: b3 + 0.5, z: 1.35, cx: 760, cy: 567 }],
          callouts: [{ t0: b3 + 0.45, t1: d - 0.12, rect: [300, 648, 1098, 69], label: 'State: Cleared', side: 'bottom' }]
        }
      ]
    };
  }
};
