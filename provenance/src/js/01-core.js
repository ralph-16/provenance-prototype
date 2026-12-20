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
   Inline SVG icon family: 24px grid, 1.6 stroke, rounded ends
   ============================================================ */
const ICONS = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-right': '<path d="m9 6 6 6-6 6"/>',
  'arrow-left': '<path d="M19 12H5m7-7-7 7 7 7"/>',
  'arrow-right': '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
  'alert-triangle': '<path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  'alert-circle': '<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  'book-open': '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2Z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7Z"/>',
  'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  'clipboard-check': '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  play: '<path d="m8 5 11 7-11 7Z"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  'rotate-cw': '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  'chevrons-left': '<path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/>',
  'chevrons-right': '<path d="m13 17 5-5-5-5M6 17l5-5-5-5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 21h14"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  settings: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="7" cy="18" r="2"/>',
  activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  'bar-chart': '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V8M18 17v-8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M3 3l18 18"/><path d="M10.6 5.2A10.6 10.6 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.5 6.6A17 17 0 0 0 2 12s4 7 10 7a10 10 0 0 0 4.2-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
  flag: '<path d="M5 22V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  bold: '<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7Z"/><path d="M7 12h7a3.5 3.5 0 0 1 0 7H7Z"/>',
  italic: '<path d="M10 4h8M6 20h8M15 4 9 20"/>',
  underline: '<path d="M6 4v7a6 6 0 0 0 12 0V4M4 20h16"/>',
  heading: '<path d="M6 4v16M18 4v16M6 12h12"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>'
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
   Dates (all displayed deadlines use Asia/Manila)
   ============================================================ */
function manilaOffsetIso(days, hour, minute) {
  const manilaNow = new Date(Date.now() + 8 * 3600 * 1000);
  const y = manilaNow.getUTCFullYear(), m = manilaNow.getUTCMonth(), d = manilaNow.getUTCDate();
  return new Date(Date.UTC(y, m, d + days, hour - 8, minute || 0, 0)).toISOString();
}
function fmtDue(iso) {
  return new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(new Date(iso)) + ' (Asia/Manila)';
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
