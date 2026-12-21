/* Walkthrough scenes W13–W23 (Instructor sessions/reports, handoff, Student phone scenes, outro). */
export default {
  W13(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = 1.45, b3 = s(0).end - 0.15, b4 = s(1).start + 1.6, b5 = s(1).start + 2.8, b6 = d - 1.3;
    sfx(s(0).start + 0.5, 'tap', 0.75); sfx(s(0).end - 0.25, 'tap', 0.75); sfx(b2, 'whoosh', 0.35);
    sfx(s(1).start + 1.45, 'tap', 0.65); sfx(b3, 'whoosh', 0.35); sfx(b4, 'whoosh', 0.35); sfx(s(1).start + 2.65, 'tap', 0.75);
    sfx(b5, 'whoosh', 0.35); sfx(b5 + 0.25, 'chime', 0.65); sfx(b6 - 0.08, 'tap', 0.8); sfx(b6, 'whoosh', 0.35); sfx(b6 + 0.3, 'chime', 0.75);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ['Record a', 'lesson.'], support: 'Checkpoints, saved for students.',
      beats: [
        {
          img: 'instr_sessions', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.7, z: 1.26, cx: 820, cy: 480 }],
          cursor: [{ t: s(0).start + 0.5, box: 'startBtn', dx: -20, dy: 8 }, { t: s(0).start + 1.25, box: 'startBtn', dx: 6, dy: 10, click: true }]
        },
        {
          img: 'instr_start_filled', start: b2,
          cam: [{ t: b2, z: 1.32, cx: 720, cy: 420 }, { t: b2 + 0.45, z: 1.45, cx: 720, cy: 420 }],
          callouts: [
            { t0: s(0).start + 1.95, t1: s(0).start + 2.6, box: 'title', label: 'Title', side: 'bottom' },
            { t0: s(0).start + 2.65, t1: s(0).start + 3.4, box: 'course', label: 'Course', side: 'bottom' },
            { t0: s(0).start + 3.45, t1: s(0).start + 4.2, box: 'language', label: 'Language', side: 'bottom' }
          ],
          cursor: [{ t: s(0).end - 0.55, box: 'save', dx: 10, dy: 10 }, { t: s(0).end - 0.25, box: 'save', dx: 4, dy: 10, click: true }]
        },
        {
          img: 'instr_recording_live', start: b3,
          cam: [{ t: b3, z: 1.15, cx: 780, cy: 400 }, { t: b3 + 0.4, z: 1.34, cx: 800, cy: 390 }],
          callouts: [{ t0: s(1).start + 0.2, t1: s(1).start + 1.4, box: 'captureBtn', label: 'Capture a checkpoint', side: 'bottom' }],
          cursor: [{ t: s(1).start + 0.9, box: 'captureBtn', dx: 20, dy: 10 }, { t: s(1).start + 1.42, box: 'captureBtn', dx: 12, dy: 10, click: true }]
        },
        {
          img: 'instr_checkpoint_form', start: b4,
          cam: [{ t: b4, z: 1.28, cx: 720, cy: 430 }, { t: b4 + 0.4, z: 1.38, cx: 720, cy: 430 }],
          callouts: [{ t0: s(1).start + 1.75, t1: s(1).start + 2.4, box: 'title', label: 'Checkpoint', side: 'top' }],
          cursor: [{ t: s(1).start + 2.2, box: 'save', dx: 20, dy: 10 }, { t: s(1).start + 2.65, box: 'save', dx: 12, dy: 10, click: true }]
        },
        {
          img: 'instr_checkpoint_saved', start: b5,
          cam: [{ t: b5, z: 1.15, cx: 760, cy: 420 }, { t: b5 + 0.35, z: 1.32, cx: 760, cy: 400 }],
          callouts: [{ t0: b5 + 0.2, t1: b6 - 0.05, rect: [299, 388, 1100, 40], label: 'Checkpoint saved', side: 'bottom' }],
          cursor: [{ t: b6 - 0.32, box: 'finishBtn', dx: 10, dy: 10 }, { t: b6 - 0.08, box: 'finishBtn', dx: 4, dy: 10, click: true }]
        },
        {
          img: 'instr_sessions_saved', start: b6,
          cam: [{ t: b6, z: 1.08, cx: 760, cy: 520 }, { t: b6 + 0.35, z: 1.3, cx: 760, cy: 565 }],
          callouts: [{ t0: b6 + 0.25, t1: d - 0.12, rect: [300, 558, 1098, 57], label: 'Session saved', side: 'bottom' }]
        }
      ]
    };
  },

  W14(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = 2.3, b3 = s(1).start - 0.15;
    sfx(b2, 'whoosh', 0.4); sfx(s(0).start + 0.4, 'tick', 0.55); sfx(b3, 'whoosh', 0.4);
    sfx(s(1).start + 0.35, 'tap', 0.75); sfx(b3 + 0.55, 'chime', 0.7);
    return {
      type: 'product', role: 'instr',
      device: 'desktop',
      headline: ['The term,', 'at a glance.'],
      beats: [
        {
          img: 'instr_reports', start: 0,
          cam: [{ t: 0.1, z: 1 }, { t: 0.7, z: 1.12, cx: 820, cy: 430 }, { t: 2.1, z: 1.2, cx: 840, cy: 500 }],
          callouts: [{ t0: s(0).start + 0.4, t1: b2 - 0.05, box: 'charts', label: 'Bands and review states', side: 'top' }]
        },
        {
          img: 'instr_reports_table', start: b2,
          cam: [{ t: b2, z: 1.05, cx: 720, cy: 450 }, { t: b2 + 0.5, z: 1.15, cx: 720, cy: 470 }],
          callouts: [{ t0: b2 + 0.35, t1: b3 - 0.08, box: 'table', label: 'A summary for every assignment', side: 'top' }]
        },
        {
          img: 'instr_reports_exported', start: b3,
          cam: [{ t: b3, z: 1.06, cx: 800, cy: 440 }, { t: b3 + 0.45, z: 1.24, cx: 850, cy: 430 }],
          cursor: [{ t: b3 + 0.1, box: 'exportBtn', dx: 40, dy: 8 }, { t: s(1).start + 0.35, box: 'exportBtn', dx: 40, dy: 8, click: true }],
          callouts: [{ t0: b3 + 0.55, t1: d - 0.12, box: 'toast', label: 'Report CSV exported', side: 'top' }]
        }
      ]
    };
  },

  W15(ctx, { sfx }) {
    sfx(0.35, 'whoosh', 0.5); sfx(0.62, 'rise', 0.55); sfx(1.72, 'chime', 0.7);
    return {
      type: 'handoff', kicker: 'Work arrives', headline: 'Over to the Student.', pulseAt: 0.58, dur: ctx.dur,
      from: { role: 'Instructor',
      device: 'desktop', cap: 'instr_sessions_saved', x: 100, y: 350 },
      to: { role: 'Student', device: 'phone', cap: 'phone_assignments_upcoming', x: 1330, y: 92 }
    };
  },

  W16(ctx, { sfx }) {
    sfx(0.1, 'swell', 0.85); sfx(0.75, 'chime', 0.7);
    return {
      type: 'chapter', role: 'Student', device: 'phone', capture: 'phone_a1_signal', dur: ctx.dur,
      chapter: 'Chapter three', initials: 'AC', name: 'Ariana Cruz', unit: 'Student · BA Literature, 2nd year',
      items: ['My assignments', 'Writing workspace', 'Coding lab', 'Replay library']
    };
  },

  W17(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(1).start + 1.3, b3 = s(1).start + 2.2, b4 = s(1).start + 3.15;
    sfx(b2, 'whoosh', 0.35); sfx(b3, 'whoosh', 0.35); sfx(b4, 'whoosh', 0.35);
    sfx(b2 + 0.15, 'tap', 0.6); sfx(b3 + 0.1, 'tap', 0.6); sfx(b4 + 0.1, 'tap', 0.6);
    return {
      type: 'product', role: 'student', device: 'phone', k: 1.2,
      headline: ['My assignments,', 'sorted.'],
      beats: [
        {
          img: 'phone_assignments', start: 0,
          cam: [{ t: 0.1, z: 1, cx: 195, cy: 422 }, { t: 0.75, z: 1.1, cx: 195, cy: 480 }],
          callouts: [{ t0: s(1).start + 0.05, t1: b2 - 0.05, box: 'tabs', label: 'Upcoming · Past due · Completed', side: 'bottom' }]
        },
        {
          img: 'phone_assignments_pastdue', start: b2,
          cam: [{ t: b2, z: 1.05, cx: 195, cy: 500 }, { t: b2 + 0.35, z: 1.05, cx: 195, cy: 590 }],
          cursor: [{ t: b2 + 0.04, pt: [195, 549] }, { t: b2 + 0.15, pt: [195, 549], click: true }]
        },
        {
          img: 'phone_assignments_completed', start: b3,
          cam: [{ t: b3, z: 1.05, cx: 195, cy: 580 }, { t: b3 + 0.3, z: 1.08, cx: 195, cy: 600 }],
          cursor: [{ t: b3 + 0.02, pt: [306, 549] }, { t: b3 + 0.1, pt: [306, 549], click: true }]
        },
        {
          img: 'phone_assignments_upcoming', start: b4,
          cam: [{ t: b4, z: 1.05, cx: 195, cy: 560 }, { t: b4 + 0.5, z: 1.12, cx: 195, cy: 680 }],
          cursor: [{ t: b4 + 0.02, pt: [84, 549] }, { t: b4 + 0.1, pt: [84, 549], click: true }]
        }
      ]
    };
  },

  W18(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(1).start - 0.05, b3 = s(2).start - 0.1, b4 = s(4).start - 0.05;
    sfx(b2, 'whoosh', 0.35); sfx(s(2).start, 'ping', 0.7); sfx(s(3).start + 0.85, 'tick', 0.55); sfx(s(3).start + 2.65, 'tick', 0.55);
    sfx(s(4).start, 'chime', 0.7);
    return {
      type: 'product', role: 'student', device: 'phone', k: 1.2,
      headline: ['The writing', 'workspace.'], support: 'The advisory signal updates as she types. It never blocks her.',
      beats: [
        {
          img: 'phone_a1_top', start: 0,
          cam: [{ t: 0.1, z: 1, cx: 195, cy: 422 }, { t: 0.75, z: 1.08, cx: 195, cy: 360 }, { t: s(1).start, z: 1.08, cx: 195, cy: 430 }]
        },
        {
          img: 'phone_a1_typed', start: b2,
          cam: [{ t: b2, z: 1.0, cx: 195, cy: 422 }, { t: b2 + 0.6, z: 1.09, cx: 195, cy: 390 }, { t: b2 + 2.8, z: 1.09, cx: 195, cy: 450 }]
        },
        {
          img: 'phone_a1_signal', start: b3,
          cam: [{ t: b3, z: 1.0, cx: 195, cy: 422 }, { t: b3 + 0.45, z: 1.08, cx: 195, cy: 360 }],
          callouts: [
            { t0: s(3).start + 0.85, t1: s(3).start + 2.55, box: 'band', label: 'Review suggested', side: 'bottom' },
            { t0: s(3).start + 2.65, t1: b4 + 0.45, box: 'reasons', label: 'Plain reasons', side: 'bottom' }
          ]
        },
        {
          img: 'phone_a1_how', start: b4,
          cam: [{ t: b4, z: 1.0, cx: 195, cy: 422 }, { t: b4 + 0.45, z: 1.04, cx: 195, cy: 422 }]
        }
      ]
    };
  },

  W19(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(0).start + 2.75, b3 = b2 + 0.6, b4 = 5.0, b5 = 6.05, b6 = s(1).start + 4.15;
    sfx(s(0).start + 2.6, 'tap', 0.75); sfx(b2, 'whoosh', 0.35); sfx(b2 + 0.45, 'tap', 0.75); sfx(b3, 'whoosh', 0.35); sfx(b3 + 0.22, 'chime', 0.7);
    sfx(b4, 'whoosh', 0.35); sfx(5.9, 'tap', 0.7); sfx(b5, 'whoosh', 0.35); sfx(b6 - 0.13, 'tap', 0.75); sfx(b6, 'whoosh', 0.35); sfx(b6 + 0.45, 'chime', 0.75);
    return {
      type: 'product', role: 'student', device: 'phone', k: 1.2,
      headline: ['Her own words,', 'on the record.'],
      beats: [
        {
          img: 'phone_a1_footer', start: 0,
          cam: [{ t: 0.1, z: 1.0, cx: 195, cy: 422 }, { t: 0.5, z: 1.1, cx: 195, cy: 460 }],
          cursor: [{ t: s(0).start + 0.7, pt: [195, 640] }, { t: s(0).start + 2.4, pt: [195, 566] }, { t: s(0).start + 2.6, pt: [195, 566], click: true }]
        },
        {
          img: 'phone_submit_confirm', start: b2,
          cam: [{ t: b2, z: 1.0, cx: 195, cy: 422 }, { t: b2 + 0.3, z: 1.02, cx: 195, cy: 432 }],
          cursor: [{ t: b2 + 0.35, pt: [195, 810] }, { t: b2 + 0.45, pt: [195, 810], click: true }]
        },
        {
          img: 'phone_submitted', start: b3,
          cam: [{ t: b3, z: 1.0, cx: 195, cy: 422 }, { t: b3 + 0.35, z: 1.06, cx: 195, cy: 450 }],
          callouts: [{ t0: b3 + 0.3, t1: b4 - 0.05, box: 'toast', label: 'Submitted', side: 'top' }]
        },
        {
          img: 'phone_a2_context', start: b4,
          cam: [{ t: b4, z: 1.0, cx: 195, cy: 422 }, { t: b4 + 0.4, z: 1.06, cx: 195, cy: 445 }],
          cursor: [{ t: 5.55, pt: [195, 777] }, { t: 5.9, pt: [195, 777], click: true }]
        },
        {
          img: 'phone_context_form', start: b5,
          cam: [{ t: b5, z: 1.0, cx: 195, cy: 422 }, { t: b5 + 0.35, z: 1.03, cx: 195, cy: 440 }],
          cursor: [{ t: 6.6, pt: [195, 540] }, { t: 7.4, pt: [195, 600] }, { t: s(1).start + 3.75, pt: [195, 810] }, { t: s(1).start + 4.0, pt: [195, 810], click: true }]
        },
        {
          img: 'phone_context_submitted', start: b6,
          cam: [{ t: b6, z: 1.0, cx: 195, cy: 422 }, { t: b6 + 0.45, z: 1.05, cx: 195, cy: 448 }],
          callouts: [{ t0: b6 + 0.55, t1: d - 0.15, box: 'explanationCard', label: 'On the record', side: 'top' }]
        }
      ]
    };
  },

  W20(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(1).start + 4.1, b3 = s(2).start + 2.35;
    sfx(b2 - 0.15, 'tap', 0.8); sfx(b2, 'rise', 0.55); sfx(b2 + 0.45, 'chime', 0.75); sfx(b3, 'whoosh', 0.35);
    return {
      type: 'product', role: 'student', device: 'phone', k: 1.2,
      headline: ['Code, run,', 'see the output.'],
      beats: [
        {
          img: 'phone_a8_editor', start: 0,
          cam: [{ t: 0.1, z: 1, cx: 195, cy: 422 }, { t: 0.7, z: 1.08, cx: 195, cy: 400 }, { t: 2.6, z: 1.12, cx: 195, cy: 452 }],
          cursor: [{ t: s(1).start + 1.2, pt: [170, 560] }, { t: s(1).start + 2.6, pt: [120, 620] }, { t: s(1).start + 3.7, box: 'runBtn', dx: 0, dy: 0 }, { t: s(1).start + 3.95, box: 'runBtn', dx: 0, dy: 0, click: true }]
        },
        {
          img: 'phone_a8_ran', start: b2,
          cam: [{ t: b2, z: 1.05, cx: 195, cy: 450 }, { t: b2 + 0.45, z: 1.18, cx: 195, cy: 480 }],
          callouts: [{ t0: s(2).start + 0.2, t1: b3 - 0.05, box: 'consoleBox', label: 'Output', side: 'bottom' }]
        },
        {
          img: 'phone_a8_files', start: b3,
          cam: [{ t: b3, z: 1.0, cx: 195, cy: 422 }, { t: b3 + 0.45, z: 1.06, cx: 195, cy: 445 }],
          callouts: [{ t0: s(2).start + 2.8, t1: d - 0.15, box: 'files', label: 'Project files', side: 'bottom' }]
        }
      ]
    };
  },

  W21(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = s(0).start + 2.75, b3 = s(0).start + 4.4, b4 = s(1).end - 0.2, b5 = s(2).start + 3.3;
    sfx(s(0).start + 2.6, 'tap', 0.75); sfx(b2, 'whoosh', 0.35); sfx(b3 - 0.1, 'tap', 0.75); sfx(b3, 'whoosh', 0.35);
    sfx(b3 + 0.35, 'tick', 0.5); sfx(b3 + 0.6, 'tick', 0.5); sfx(b3 + 0.85, 'tick', 0.5);
    sfx(b4, 'whoosh', 0.35); sfx(s(2).start + 0.3, 'tick', 0.55); sfx(s(2).start + 1.0, 'tick', 0.55); sfx(b5, 'whoosh', 0.35);
    sfx(b5 + 0.35, 'tap', 0.75); sfx(b5 + 0.55, 'chime', 0.75);
    return {
      type: 'product', role: 'student', device: 'phone', k: 1.2,
      headline: ['Replay the lesson,', 'line by line.'],
      beats: [
        {
          img: 'phone_replay_library', start: 0,
          cam: [{ t: 0.1, z: 1, cx: 195, cy: 422 }, { t: 0.7, z: 1.08, cx: 195, cy: 448 }],
          cursor: [{ t: s(0).start + 1.4, pt: [195, 720] }, { t: s(0).start + 2.45, pt: [195, 826] }, { t: s(0).start + 2.6, pt: [195, 826], click: true }],
          callouts: [{ t0: s(0).start + 1.5, t1: s(0).start + 2.7, box: 'card', label: 'Recorded session', side: 'top' }]
        },
        {
          img: 'phone_replay_initial', start: b2,
          cam: [{ t: b2, z: 1.0, cx: 195, cy: 422 }, { t: b2 + 0.5, z: 1.12, cx: 195, cy: 460 }],
          cursor: [{ t: s(0).start + 3.6, pt: [108, 574] }, { t: s(0).start + 4.3, pt: [108, 574], click: true }]
        },
        {
          img: 'phone_replay_playing', start: b3,
          cam: [{ t: b3, z: 1.05, cx: 195, cy: 450 }, { t: b3 + 0.45, z: 1.14, cx: 195, cy: 465 }]
        },
        {
          img: 'phone_replay_scrubbed', start: b4,
          cam: [{ t: b4, z: 1.05, cx: 195, cy: 450 }, { t: b4 + 0.4, z: 1.16, cx: 195, cy: 474 }],
          cursor: [{ t: s(2).start + 0.15, pt: [110, 658] }, { t: s(2).start + 0.8, pt: [250, 658] }, { t: s(2).start + 1.15, pt: [250, 658], click: true }],
          callouts: [{ t0: s(2).start + 0.7, t1: s(2).start + 3.05, box: 'range', label: 'Scrub or jump to a section', side: 'top' }]
        },
        {
          img: 'phone_replay_copied', start: b5,
          cam: [{ t: b5, z: 1.0, cx: 195, cy: 422 }, { t: b5 + 0.4, z: 1.08, cx: 195, cy: 452 }],
          cursor: [{ t: b5 + 0.12, box: 'copy', dx: 0, dy: 0 }, { t: b5 + 0.32, box: 'copy', dx: 0, dy: 0, click: true }],
          callouts: [{ t0: b5 + 0.5, t1: d - 0.12, box: 'toast', label: 'Copied to her editor', side: 'top' }]
        }
      ]
    };
  },

  W22(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const b2 = 2.35;
    sfx(0.9, 'tick', 0.55); sfx(b2, 'whoosh', 0.35); sfx(b2 + 0.35, 'tick', 0.55);
    return {
      type: 'product', role: 'student', device: 'phone', k: 1.2,
      headline: ['Her own progress,', 'in one calm view.'],
      beats: [
        {
          img: 'phone_activity_top', start: 0,
          cam: [{ t: 0.1, z: 1, cx: 195, cy: 422 }, { t: 0.6, z: 1.06, cx: 195, cy: 440 }, { t: 2.1, z: 1.06, cx: 195, cy: 446 }],
          callouts: [{ t0: 0.9, t1: b2 - 0.05, box: 'kpis', label: 'Progress at a glance', side: 'top' }]
        },
        {
          img: 'phone_activity_lower', start: b2,
          cam: [{ t: b2, z: 1.0, cx: 195, cy: 422 }, { t: b2 + 0.4, z: 1.08, cx: 195, cy: 400 }, { t: d - 1.0, z: 1.1, cx: 195, cy: 450 }],
          callouts: [{ t0: b2 + 0.3, t1: b2 + 1.7, box: 'timeline', label: 'Recent events', side: 'top' }]
        }
      ]
    };
  },

  W23(ctx, { sfx }) {
    const s = ctx.s, d = ctx.dur;
    const tA = s(0).start - 0.05, tB = s(1).start - 0.05, tC = s(2).start - 0.1, tBrand = s(3).start - 0.45;
    const endTimes = [s(3).start - tBrand + 0.15, s(4).start - tBrand - 0.05, s(4).start - tBrand + 0.3, s(5).start - tBrand + 0.1];
    sfx(0.2, 'swell', 0.85); sfx(tB, 'tick', 0.55);
    sfx(tC + 0.5, 'ping', 0.65); sfx(tC + 1.1, 'ping', 0.65); sfx(tC + 1.7, 'ping', 0.65);
    sfx(tBrand - 0.05, 'whoosh', 0.5); sfx(tBrand + 0.65, 'rise', 0.6); sfx(tBrand + endTimes[1] + 0.15, 'chime', 0.8);
    return { type: 'outro', dur: d, times: { tA, tB, tC, tBrand, endTimes } };
  }
};
