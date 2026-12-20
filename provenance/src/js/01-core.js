(function () {
'use strict';

/* ============================================================
   Small helpers
   ============================================================ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (value) => String(value == null ? '' : value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const plural = (n, one, many) => n === 1 ? one : (many || one + 's');
const TZ = 'Asia/Manila';
let lastInputWasKeyboard = false;
const motion = () => lastInputWasKeyboard ? ' no-motion' : '';

/* ============================================================
   Lucide inline SVG icon family: 24px grid, 1.6 stroke, rounded ends
   ============================================================ */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
/* Lucide icons v1.94.0 (https://lucide.dev), ISC License. Paths trimmed to the inner SVG. */
const ICONS = {
  "menu": '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "bell": '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  "search": '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "check": '<path d="M20 6 9 17l-5-5"/>',
  "info": '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  "alert-triangle": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  "alert-circle": '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  "book": '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  "book-open": '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
  "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  "folder": '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  "clipboard-check": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  "edit": '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
  "monitor": '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  "play": '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
  "pause": '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
  "rotate-cw": '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  "chevrons-left": '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>',
  "chevrons-right": '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
  "download": '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  "settings": '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
  "activity": '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  "bar-chart": '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  "clock": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  "calendar": '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  "plus": '<path d="M5 12h14"/><path d="M12 5v14"/>',
  "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  "code": '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  "flag": '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  "message": '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
  "logout": '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
  "list": '<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
  "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  "grid": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  "bold": '<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>',
  "italic": '<line x1="19" x2="10" y1="4" y2="4"/><line x1="14" x2="5" y1="20" y2="20"/><line x1="15" x2="9" y1="4" y2="20"/>',
  "underline": '<path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" x2="20" y1="20" y2="20"/>',
  "heading": '<path d="M18 20V4"/><path d="M6 12h12"/><path d="M6 20V4"/>',
  "undo": '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"/>',
  "redo": '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"/>',
  "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  "moon": '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
};

function icon(name, extraClass = '') {
  return '<svg class="icon ' + extraClass + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.info) + '</svg>';
}

function logoMark() {
  return '<svg class="logo-mark" viewBox="0 0 1080 1080" aria-hidden="true" focusable="false">' +
    '<path d="M539.5 164C539.5 136.386 517.036 113.696 489.612 116.933C395.135 128.085 306.574 170.678 238.626 238.626C158.829 318.423 114 426.65 114 539.5C114 652.35 158.829 760.577 238.626 840.374C306.574 908.321 395.135 950.915 489.612 962.067C517.036 965.304 539.5 942.614 539.5 915L539.5 539.5V164Z" fill="#B71C1C"/>' +
    '<path d="M915 539.5C942.614 539.5 965.303 517.038 962.066 489.615C957.492 450.87 947.601 412.858 932.611 376.668C911.227 325.044 879.885 278.137 840.374 238.626C800.863 199.115 753.956 167.773 702.332 146.389C666.142 131.399 628.13 121.508 589.385 116.934C561.962 113.697 539.5 136.386 539.5 164L539.5 489.5C539.5 517.114 561.886 539.5 589.5 539.5H915Z" fill="#F5AB29"/></svg>';
}

/* ============================================================
   Dates (all displayed times use Philippine time)
   ============================================================ */
function manilaOffsetIso(days, hour, minute) {
  const manilaNow = new Date(Date.now() + 8 * 3600 * 1000);
  const y = manilaNow.getUTCFullYear(), m = manilaNow.getUTCMonth(), d = manilaNow.getUTCDate();
  return new Date(Date.UTC(y, m, d + days, hour - 8, minute || 0, 0)).toISOString();
}
function fmtDue(iso) {
  return new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
}
function fmtDateTime(iso) {
  return new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
}
function fmtShort(iso) {
  return new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
}
function fmtDate(iso) {
  return new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(iso));
}
function manilaDayKey(iso) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
}
function fmtDayHeading(iso) {
  const day = manilaDayKey(iso);
  const label = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(iso));
  if (day === manilaTodayStr(0)) return 'Today · ' + label;
  if (day === manilaTodayStr(1)) return 'Tomorrow · ' + label;
  return label;
}
function toManilaInput(iso) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso));
  const p = {}; parts.forEach(x => { p[x.type] = x.value; });
  return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
}
function fromManilaInput(value) {
  const d = new Date(value + ':00+08:00');
  return isNaN(d.getTime()) ? null : d.toISOString();
}
function msUntil(iso) { return new Date(iso).getTime() - Date.now(); }
function fmtTimestamp(seconds) {
  const s = Math.max(0, Math.round(seconds || 0));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function parseTimestamp(value) {
  const raw = String(value == null ? '' : value).trim();
  if (!/^\d+(:\d{1,2}){0,2}$/.test(raw)) return null;
  const parts = raw.split(':').map(Number);
  if (parts.some(isNaN)) return null;
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return parts[1] > 59 ? null : parts[0] * 60 + parts[1];
  return parts[1] > 59 || parts[2] > 59 ? null : parts[0] * 3600 + parts[1] * 60 + parts[2];
}

/* ============================================================
   Words, initials, status
   ============================================================ */
function countWords(text) {
  const matches = String(text || '').trim().match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu);
  return matches ? matches.length : 0;
}
function initials(name) {
  const parts = String(name || '').replace(/^(Dr\.|Prof\.|Atty\.)\s+/i, '').trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '?';
  return ((parts[0][0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}
function bandFor(score) {
  if (score >= 60) return { key: 'elevated', label: 'Elevated signal', cls: 'chip-danger-tint', icon: 'alert-triangle' };
  if (score >= 30) return { key: 'review', label: 'Review suggested', cls: 'chip-amber', icon: 'search' };
  return { key: 'low', label: 'Low signal', cls: 'chip-neutral', icon: 'info' };
}
function chip(text, cls, iconName) {
  return '<span class="chip ' + cls + '">' + (iconName ? icon(iconName, 'icon-sm') : '') + esc(text) + '</span>';
}
function bandChip(score) {
  const b = bandFor(score);
  return chip(b.label, b.cls, b.icon);
}
function reviewChip(state) {
  switch (state) {
    case 'No review yet': return chip(state, 'chip-neutral');
    case 'Awaiting review': return chip(state, 'chip-neutral');
    case 'Needs context': return chip(state, 'chip-amber', 'clock');
    case 'Explanation received': return chip(state, 'chip-neutral', 'info');
    case 'Cleared': return chip(state, 'chip-ink', 'check');
    case 'Follow-up required': return chip(state, 'chip-danger', 'flag');
    default: return chip(state, 'chip-neutral');
  }
}
function roleChip(role) { return chip(role, 'chip-outline'); }
function monitorChip(on) { return on ? chip('Advisory on', 'chip-neutral', 'eye') : chip('Off', 'chip-neutral', 'eye-off'); }
function flowStatusChip(status) {
  if (status === 'Due soon') return chip(status, 'chip-amber', 'clock');
  if (status === 'Submitted') return chip(status, 'chip-ink', 'check');
  if (status === 'Closed') return chip(status, 'chip-neutral', 'lock');
  return chip(status, 'chip-neutral', 'calendar');
}
function isFinalState(state) { return state === 'Cleared' || state === 'Follow-up required'; }
function assignmentStatusFor(a, userId) {
  if (userId && a.submissions && a.submissions.some(s => s.studentId === userId)) return 'Submitted';
  const delta = msUntil(a.dueAt);
  if (delta < 0) return 'Closed';
  if (delta <= 3 * 24 * 3600 * 1000) return 'Due soon';
  return 'Open';
}
function assignmentStaffStatus(a) {
  const delta = msUntil(a.dueAt);
  if (delta < 0) return 'Closed';
  if (delta <= 3 * 24 * 3600 * 1000) return 'Due soon';
  return 'Open';
}

/* ============================================================
   Accessible form markup helpers
   ============================================================ */
function reqMark(required) { return required ? '<span class="req" aria-hidden="true">*</span><span class="sr-only"> (required)</span>' : ''; }
function fieldErrorHTML(name) {
  return '<p class="field-error" id="fe-' + esc(name) + '" data-error-for="' + esc(name) + '" hidden>' + icon('alert-circle', 'icon-sm') + '<span></span></p>';
}
function inputField(o) {
  const id = o.id || ('f-' + o.name);
  const required = !!o.required;
  return '<div class="field">' +
    '<label for="' + esc(id) + '">' + esc(o.label) + reqMark(required) + '</label>' +
    (o.type === 'textarea'
      ? '<textarea class="textarea" id="' + esc(id) + '" name="' + esc(o.name) + '" rows="' + (o.rows || 4) + '" placeholder="' + esc(o.placeholder || '') + '"' + (required ? ' required' : '') + '>' + esc(o.value || '') + '</textarea>'
      : '<input class="input" id="' + esc(id) + '" name="' + esc(o.name) + '" type="' + esc(o.type || 'text') + '" value="' + esc(o.value || '') + '" placeholder="' + esc(o.placeholder || '') + '"' + (required ? ' required' : '') + (o.attrs || '') + '>') +
    (o.help ? '<p class="small help" id="help-' + esc(o.name) + '">' + esc(o.help) + '</p>' : '') +
    fieldErrorHTML(o.name) +
    '</div>';
}
function selectField(o) {
  const id = o.id || ('f-' + o.name);
  return '<div class="field">' +
    '<label for="' + esc(id) + '">' + esc(o.label) + reqMark(!!o.required) + '</label>' +
    '<select class="select" id="' + esc(id) + '" name="' + esc(o.name) + '"' + (o.required ? ' required' : '') + (o.attrs || '') + '>' +
    o.options.map(opt => '<option value="' + esc(opt.value) + '"' + (String(opt.value) === String(o.value) ? ' selected' : '') + '>' + esc(opt.label) + '</option>').join('') +
    '</select>' + (o.help ? '<p class="small help">' + esc(o.help) + '</p>' : '') + fieldErrorHTML(o.name) + '</div>';
}
