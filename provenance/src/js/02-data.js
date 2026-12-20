/* ============================================================
   Demo data and storage
   Only session, settings, selected term and the edited user list persist.
   Writing text, explanations, drafts and replay progress stay in memory.
   ============================================================ */
const STORAGE_KEY = 'provenance-demo-v1';
let storageBlocked = false;
let state;

/* ============================================================
   Academic terms
   The current term comes from today's date in Asia/Manila, or from
   an Administrator override. Selected term id is the only extra
   value kept in browser storage.
   ============================================================ */
const SEMESTER_OPTIONS = ['1st semester', '2nd semester', 'Summer term'];
function manilaTodayStr(offsetDays) {
  const d = new Date(Date.now() + (offsetDays || 0) * 86400000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
function termStatus(t) {
  if (!t) return 'Past';
  const today = manilaTodayStr(0);
  const ov = state && state.termOverrideId;
  if (ov) {
    if (t.id === ov) return 'Current';
    if (t.startDate > today) return 'Upcoming';
    return 'Past';
  }
  if (t.startDate <= today && today <= t.endDate) return 'Current';
  return t.endDate < today ? 'Past' : 'Upcoming';
}
function termLabel(t) { return t ? 'AY ' + t.academicYear + ' · ' + t.semester : ''; }
function termById(id) { return (state && state.terms ? state.terms.filter(t => t.id === id)[0] : null) || null; }
function currentTerm() {
  if (!state || !state.terms) return null;
  const terms = state.terms;
  if (state.termOverrideId) { const o = termById(state.termOverrideId); if (o) return o; }
  const today = manilaTodayStr(0);
  const inRange = terms.filter(t => t.startDate <= today && today <= t.endDate)[0];
  if (inRange) return inRange;
  const past = terms.filter(t => t.endDate < today).sort((a, b) => b.endDate.localeCompare(a.endDate));
  return past[0] || terms[0] || null;
}
function selectedTermId() {
  if (state && state.selectedTermId && (state.terms || []).some(t => t.id === state.selectedTermId)) return state.selectedTermId;
  const ct = currentTerm();
  return ct ? ct.id : '';
}
function selectedTerm() { return termById(selectedTermId()) || currentTerm(); }
function selectedTermLabel() { return termLabel(selectedTerm()); }
function isSelectedTermPast() { const t = selectedTerm(); return !!t && termStatus(t) === 'Past'; }
function termStatusChip(status) {
  if (status === 'Current') return chip(status, 'chip-ink', 'check');
  if (status === 'Upcoming') return chip(status, 'chip-amber', 'clock');
  return chip(status, 'chip-neutral', 'lock');
}
function termsWithRecordsFor(userId) {
  const ids = {};
  state.courses.forEach(c => { if (c.instructorId === userId || (c.roster || []).includes(userId)) ids[c.termId] = true; });
  state.assignments.forEach(a => { if ((a.submissions || []).some(s => s.studentId === userId)) { assignmentCourses(a).forEach(c => { ids[c.termId] = true; }); } });
  state.cases.forEach(c => { if (c.studentId === userId) ids[c.termId] = true; });
  state.sessions.forEach(s => { if (s.instructorId === userId) ids[s.termId] = true; });
  return ids;
}
function availableTermsForCurrentUser() {
  const u = currentUser();
  if (!u) return [];
  const all = state.terms.slice().sort((a, b) => b.startDate.localeCompare(a.startDate));
  if (u.role === 'Administrator') return all;
  const ids = termsWithRecordsFor(u.id);
  return all.filter(t => ids[t.id]);
}
function newDraft(text, opts) {
  const o = opts || {};
  return {
    text: text || '',
    title: o.title || '',
    tracker: {
      typedWords: o.typedWords || 0,
      pastedWords: o.pastedWords || 0,
      copyCount: o.copyCount || 0,
      deletions: o.deletions || 0,
      activeMs: o.activeMs || 0,
      lastInputAt: null
    },
    timeline: o.timeline || []
  };
}

function seedState() {
  const demo = 'demo1234';
  const users = [
    { id: 'u1', name: 'Maya Villanueva', email: 'admin@provenance.demo', password: demo, role: 'Administrator', active: true, unit: 'Office of Academic Integrity' },
    { id: 'u2', name: 'Dr. Elias Navarro', email: 'instructor@provenance.demo', password: demo, role: 'Instructor', active: true, unit: 'Department of Literature' },
    { id: 'u3', name: 'Ariana Cruz', email: 'student@provenance.demo', password: demo, role: 'Student', active: true, unit: 'BA Literature, 3rd year' },
    { id: 'u4', name: 'Prof. Marco Salazar', email: 'inactive@provenance.demo', password: demo, role: 'Instructor', active: false, unit: 'Department of Humanities' },
    { id: 'u5', name: 'Miguel Santos', email: 'miguel@provenance.demo', password: demo, role: 'Student', active: true, unit: 'BA Literature, 2nd year' },
    { id: 'u6', name: 'Bea Lim', email: 'bea@provenance.demo', password: demo, role: 'Student', active: true, unit: 'BA Literature, 3rd year' }
  ];

  const terms = [
    { id: 't1', academicYear: '2026–2027', semester: '1st semester', startDate: '2026-08-01', endDate: '2026-12-20' },
    { id: 't2', academicYear: '2025–2026', semester: '2nd semester', startDate: '2026-01-05', endDate: '2026-05-31' },
    { id: 't3', academicYear: '2026–2027', semester: 'Summer term', startDate: '2027-05-01', endDate: '2027-06-30' }
  ];

  const courses = [
    { id: 'c1', code: 'LIT 201', title: 'Reading and writing the essay', section: 'Section A', instructorId: 'u2', termId: 't1', term: '1st semester, AY 2026–2027', description: 'Close reading, argument, and the craft of the short critical essay.', roster: ['u3', 'u5', 'u6'], announcements: [
      { at: manilaOffsetIso(-2, 9, 30), text: 'Peer review groups for the critical reading essay are posted. Bring a printed draft on Thursday.' },
      { at: manilaOffsetIso(-7, 14, 0), text: 'Room change: Friday sessions now meet in the reading room on the third floor.' }
    ] },
    { id: 'c2', code: 'DIG 140', title: 'Text tools for writers', section: 'Section A', instructorId: 'u2', termId: 't1', term: '1st semester, AY 2026–2027', description: 'Small, human-scaled tools for reading, counting, formatting and sharing text.', roster: ['u3', 'u5'], announcements: [
      { at: manilaOffsetIso(-3, 11, 15), text: 'The coding sessions are open in the Replay Library.' }
    ] },
    { id: 'c3', code: 'LIT 305', title: 'Narrative and memory', section: 'Section B', instructorId: 'u2', termId: 't1', term: '1st semester, AY 2026–2027', description: 'How stories carry, revise and contest personal and collective memory.', roster: ['u3', 'u6'], announcements: [] },
    { id: 'c4', code: 'HUM 101', title: 'Digital literacy and integrity', section: 'Section A', instructorId: 'u2', termId: 't2', term: '2nd semester, AY 2025–2026', description: 'Finding, evaluating and crediting sources in a connected classroom.', roster: ['u3', 'u5'], announcements: [
      { at: manilaOffsetIso(-1, 10, 0), text: 'Source evaluation worksheets are due this week. Check the submission list.' }
    ] }
  ];

  const assignments = [
    { id: 'a1', courseIds: ['c1'], termId: 't1', type: 'Essay', title: 'Critical reading essay: The quiet archive', dueAt: manilaOffsetIso(4, 17, 0), monitor: true, instructions: 'Write a short critical reading of the opening chapter. Focus on one detail that shapes how the reader understands the archive. Use at least two passages as evidence, and keep your own voice clear.', submissions: [
      { studentId: 'u6', submittedAt: manilaOffsetIso(-1, 14, 20), words: 214, caseId: 'IN-2052' }
    ] },
    { id: 'a2', courseIds: ['c3'], termId: 't1', type: 'Essay', title: 'Memory map: a place you left', dueAt: manilaOffsetIso(2, 23, 59), monitor: true, instructions: 'Describe one place you left and one object you kept from it. Move between the present and a single remembered scene. Bring one draft to the next session for peer response.', submissions: [] },
    { id: 'a3', courseIds: ['c1'], termId: 't1', type: 'Essay', title: 'Annotated bibliography', dueAt: manilaOffsetIso(-4, 23, 59), monitor: true, instructions: 'List five sources you plan to use for the final essay. Give each source three sentences: what it argues, how you found it, and how you will use it.', submissions: [
      { studentId: 'u3', submittedAt: manilaOffsetIso(-5, 15, 45), words: 183 }
    ] },
    { id: 'a4', courseIds: ['c4'], termId: 't2', type: 'Other', title: 'Reading check-in', dueAt: manilaOffsetIso(6, 17, 0), monitor: false, instructions: 'Write two short paragraphs about the reading. One sentence should name something that changed your mind.', submissions: [] },
    { id: 'a5', courseIds: ['c4'], termId: 't2', type: 'Other', title: 'Source evaluation worksheet', dueAt: manilaOffsetIso(1, 21, 0), monitor: true, instructions: 'Choose one source from the class list. Describe its author, audience, evidence and purpose, then decide whether it belongs in an academic paper.', submissions: [
      { studentId: 'u5', submittedAt: manilaOffsetIso(-1, 16, 10), words: 168, caseId: 'IN-2068' }
    ] },
    { id: 'a6', courseIds: ['c2'], termId: 't1', type: 'Essay', title: 'Reflection: how a text tool reads writing', dueAt: manilaOffsetIso(5, 17, 0), monitor: true, instructions: 'In 150 to 250 words, describe what counting words can and cannot tell a writer. Use one example from the coding lab. Do not include personal data about another person.', submissions: [] },
    { id: 'a7', courseIds: ['c2'], termId: 't1', type: 'Coding', language: 'HTML', title: 'Coding task: reading response formatter', dueAt: manilaOffsetIso(3, 17, 0), monitor: false, instructions: 'Open the coding lab and build the reading response card. Show the title, author, response text and a clear button in the preview.', submissions: [] },
    { id: 'a8', courseIds: ['c2'], termId: 't1', type: 'Coding', language: 'Python', title: 'Coding task: word-frequency counter', dueAt: manilaOffsetIso(6, 17, 0), monitor: false, instructions: 'Open the coding lab and build the word-frequency counter in Python. Read the sample text, count each word without case, and show the top five words.', submissions: [] },
    { id: 'a9', courseIds: ['c2'], termId: 't1', type: 'Coding', language: 'Java', title: 'Coding task: reading list formatter', dueAt: manilaOffsetIso(7, 17, 0), monitor: false, instructions: 'Open the coding lab and build the reading list formatter in Java. Print each reading as author, year and title on one line.', submissions: [] },
    { id: 'a10', courseIds: ['c1', 'c3'], termId: 't1', type: 'Essay', title: 'Shared reflection: how reading changes writing', dueAt: manilaOffsetIso(8, 17, 0), monitor: true, instructions: 'Write one short paragraph about a reading that changed how you write. Name the reading and the one habit it changed.', submissions: [] }
  ];

  const cases = [
    { id: 'IN-2041', termId: 't1', studentId: 'u3', assignmentId: 'a1', courseId: 'c1', score: 42, state: 'Awaiting review', reasons: ['Pasted text makes up 31% of the current draft.', 'The first 40 words appeared in under 25 seconds of active typing.'], events: [
      { at: manilaOffsetIso(-1, 9, 12), text: 'Draft opened in the writing workspace.' },
      { at: manilaOffsetIso(-1, 9, 14), text: 'A 46-word passage was pasted into the draft.' },
      { at: manilaOffsetIso(-1, 9, 31), text: 'Draft saved at 112 words.' }
    ], explanation: null, decision: null, note: '', history: [
      { at: manilaOffsetIso(-1, 9, 35), text: 'Advisory signal computed. Case opened for instructor review.' }
    ] },
    { id: 'IN-2040', termId: 't1', studentId: 'u3', assignmentId: 'a2', courseId: 'c3', score: 34, state: 'Needs context', reasons: ['Two copied passages were recorded while the draft was open.', 'The draft grew from 18 to 96 words in 41 seconds of active typing.'], events: [
      { at: manilaOffsetIso(-2, 20, 5), text: 'Draft opened in the writing workspace.' },
      { at: manilaOffsetIso(-2, 20, 6), text: 'Text was copied from the draft two times.' },
      { at: manilaOffsetIso(-2, 20, 8), text: 'Draft saved at 96 words.' }
    ], explanation: null, decision: null, note: '', history: [
      { at: manilaOffsetIso(-2, 20, 12), text: 'Instructor asked for context about the copied passages.' }
    ] },
    { id: 'IN-2068', termId: 't2', studentId: 'u5', assignmentId: 'a5', courseId: 'c4', score: 68, state: 'Explanation received', reasons: ['Pasted text makes up 62% of the submitted draft.', 'The draft was saved three times within 90 seconds.'], events: [
      { at: manilaOffsetIso(-2, 18, 2), text: 'Draft opened in the writing workspace.' },
      { at: manilaOffsetIso(-2, 18, 4), text: 'A 104-word passage was pasted into the draft.' },
      { at: manilaOffsetIso(-1, 16, 10), text: 'Writing submitted at 168 words.' }
    ], explanation: { text: 'I used the library guide to structure the source notes, then rewrote each point in my own words. The pasted passage was the worksheet template.', at: manilaOffsetIso(-1, 17, 2) }, decision: null, note: '', history: [
      { at: manilaOffsetIso(-1, 16, 12), text: 'Advisory signal computed. Case opened for instructor review.' },
      { at: manilaOffsetIso(-1, 17, 2), text: 'Student added context to the record.' }
    ] },
    { id: 'IN-2052', termId: 't1', studentId: 'u6', assignmentId: 'a1', courseId: 'c1', score: 57, state: 'Awaiting review', reasons: ['The first 40 words appeared in under 25 seconds of active typing.', 'There were no deletions or pauses longer than 10 seconds in the first minute.'], events: [
      { at: manilaOffsetIso(-2, 13, 40), text: 'Draft opened in the writing workspace.' },
      { at: manilaOffsetIso(-2, 14, 2), text: 'Draft saved at 210 words.' },
      { at: manilaOffsetIso(-1, 14, 20), text: 'Writing submitted at 214 words.' }
    ], explanation: null, decision: null, note: '', history: [
      { at: manilaOffsetIso(-1, 14, 22), text: 'Advisory signal computed. Case opened for instructor review.' }
    ] },
    { id: 'IN-2033', termId: 't1', studentId: 'u5', assignmentId: 'a1', courseId: 'c1', score: 18, state: 'Cleared', reasons: ['Typing was steady across several sessions.', 'No pasted text was counted in the draft.'], events: [
      { at: manilaOffsetIso(-6, 10, 0), text: 'Draft opened in the writing workspace.' },
      { at: manilaOffsetIso(-4, 19, 30), text: 'Writing submitted at 221 words.' }
    ], explanation: null, decision: 'Clear flag', note: 'The drafting timeline matches the two timed class sessions. No follow-up is needed.', history: [
      { at: manilaOffsetIso(-4, 19, 35), text: 'Advisory signal computed. Case opened for instructor review.' },
      { at: manilaOffsetIso(-3, 9, 20), text: 'Decision recorded: Clear flag. Reviewer note added.' }
    ] },
    { id: 'IN-2044', termId: 't1', studentId: 'u6', assignmentId: 'a2', courseId: 'c3', score: 24, state: 'No review yet', reasons: ['Pasted text makes up 8% of the current draft.', 'The draft shows steady typing across one session.'], events: [
      { at: manilaOffsetIso(-1, 21, 10), text: 'Draft opened in the writing workspace.' },
      { at: manilaOffsetIso(-1, 21, 44), text: 'Draft saved at 84 words.' }
    ], explanation: null, decision: null, note: '', history: [
      { at: manilaOffsetIso(-1, 21, 45), text: 'Advisory signal computed. Low band. No review requested.' }
    ] }
  ];

  const sessions = [
    { id: 'rs101', termId: 't1', title: 'Building a word-frequency counter', courseId: 'c2', instructorId: 'u2', language: 'JavaScript', recordedAt: manilaOffsetIso(-5, 14, 10), duration: '18 min', summary: 'A short walkthrough of reading text, counting words and sorting the result.', steps: [
      { title: 'Open the project and read the task', type: 'Explanation', note: 'The goal is a counter that ignores capital letters and shows the five most common words.', code: '// Task\n// Read a paragraph.\n// Count each word once, ignoring case.\n// Show the top five.' },
      { title: 'Read the sample text into a string', type: 'Code', note: 'Keep the sample short so the result is easy to check by hand.', code: "const sample = 'A page is a tool for thinking. A tool should stay quiet.';" },
      { title: 'Split the text into words', type: 'Code', note: 'Lowercase each word and remove punctuation at the edges.', code: "const words = sample\n  .toLowerCase()\n  .replace(/[^a-z\\s]/g, '')\n  .split(/\\s+/);\nconsole.log(words.length); // 13" },
      { title: 'Count each word in an object', type: 'Code', note: 'Each key is a word. Each value is how many times it appears.', code: "const counts = {};\nfor (const word of words) {\n  counts[word] = (counts[word] || 0) + 1;\n}\nconsole.log(counts.a); // 2" },
      { title: 'Sort the counts and show the top five', type: 'Explanation', note: 'Sort a copy of the entries, then slice the first five. The original object stays unchanged.', code: "const top = Object.entries(counts)\n  .sort((a, b) => b[1] - a[1])\n  .slice(0, 5);\nconsole.table(top);" }
    ] },
    { id: 'rs102', termId: 't1', title: 'Formatting a reading list with arrays', courseId: 'c2', instructorId: 'u2', language: 'JavaScript', recordedAt: manilaOffsetIso(-9, 10, 30), duration: '12 min', summary: 'Turning a list of readings into short cards with map and join.', steps: [
      { title: 'Start with an array of readings', type: 'Code', note: 'Each reading has an author, a title and a year.', code: "const readings = [\n  { author: 'Ong', title: 'Orality and Literacy', year: 1982 },\n  { author: 'Hayles', title: 'How We Think', year: 2012 }\n];" },
      { title: 'Turn each reading into one line', type: 'Code', note: 'Template strings keep the format in one place.', code: "const lines = readings.map(r =>\n  `${r.author} (${r.year}). ${r.title}.`\n);" },
      { title: 'Join the lines for the page', type: 'Code', note: 'Join adds one separator between items, not after the last one.', code: "const list = lines.join('\\n');\nconsole.log(list);" },
      { title: 'Check the order', type: 'Explanation', note: 'Sort a copy by author before mapping when the list must be alphabetical.', code: "const ordered = [...readings].sort((a, b) =>\n  a.author.localeCompare(b.author)\n);" }
    ] },
    { id: 'rs103', termId: 't2', title: 'Debugging a citation parser', courseId: 'c2', instructorId: 'u2', language: 'JavaScript', recordedAt: manilaOffsetIso(-13, 15, 0), duration: '21 min', summary: 'Finding why a year is read as part of an author name, then fixing the pattern.', steps: [
      { title: 'Reproduce the wrong result', type: 'Code', note: 'The parser puts the year inside the author field. Write the smallest failing input.', code: "const input = 'Cruz, Ariana. 2024. Reading notes.';\nconst bad = parse(input);\nconsole.log(bad.author); // 'Cruz, Ariana. 2024.'" },
      { title: 'Inspect the pattern', type: 'Explanation', note: 'The author match is allowed to run past the first period.', code: "// Before\nconst author = /^(.+)\\.\\s*(\\d{4})/;\n// The first group can contain a period." },
      { title: 'Stop the author match at the first period', type: 'Code', note: 'Use a lazy match instead of a greedy one.', code: "const author = /^(.+?)\\.\\s*(\\d{4})/;\nconst match = author.exec(input);\nconsole.log(match[1]); // 'Cruz, Ariana'" },
      { title: 'Add a regression example', type: 'Code', note: 'Keep the failing input as a test so the fix cannot slip away.', code: "const tests = [\n  { input, author: 'Cruz, Ariana', year: '2024' }\n];\nfor (const t of tests) check(t);" },
      { title: 'Run the parser and read the output', type: 'Explanation', note: 'The run passes all checks. Read the output tab to confirm the year and author fields.', code: "// Runner\n// 3 of 3 checks passed.\n// No parser diagnostics." }
    ] },
    { id: 'rs104', termId: 't1', title: 'Counting words with Python', courseId: 'c2', instructorId: 'u2', language: 'Python', recordedAt: manilaOffsetIso(-4, 11, 0), duration: '14 min', summary: 'A short walkthrough of splitting text, counting words with a dictionary and sorting the result.', steps: [
      { title: 'Open the project and read the task', type: 'Explanation', note: 'The goal is a counter that ignores capital letters and shows the five most common words.', code: '# Task\n# Read a paragraph.\n# Count each word once, ignoring case.\n# Show the top five.' },
      { title: 'Read the sample text into a string', type: 'Code', note: 'Keep the sample short so the result is easy to check by hand.', code: "sample = 'A page is a tool for thinking. A tool should stay quiet.'" },
      { title: 'Split the text into words', type: 'Code', note: 'Lowercase each word and remove punctuation at the edges.', code: "import re\n\nwords = re.sub(r'[^a-z\\s]', '', sample.lower()).split()\nprint(len(words))  # 13" },
      { title: 'Count each word in a dictionary', type: 'Code', note: 'Each key is a word. Each value is how many times it appears.', code: "counts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts['a'])  # 2" },
      { title: 'Sort the counts and show the top five', type: 'Explanation', note: 'Sort the items by count, then slice the first five.', code: "top = sorted(counts.items(), key=lambda item: item[1], reverse=True)[:5]\nprint(top)" }
    ] },
    { id: 'rs105', termId: 't1', title: 'Formatting a reading list with Java', courseId: 'c2', instructorId: 'u2', language: 'Java', recordedAt: manilaOffsetIso(-8, 13, 20), duration: '16 min', summary: 'A short walkthrough of arrays, loops and printing a formatted line for each reading.', steps: [
      { title: 'Start the class and the main method', type: 'Code', note: 'Every Java program starts from a main method inside a class.', code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Reading list");\n    }\n}' },
      { title: 'Store the readings in arrays', type: 'Code', note: 'Keep the author, title and year in parallel arrays for this short task.', code: 'String[] authors = { "Ong", "Hayles" };\nString[] titles = { "Orality and Literacy", "How We Think" };\nint[] years = { 1982, 2012 };' },
      { title: 'Print one line for each reading', type: 'Code', note: 'A for loop visits each index and prints author, year and title.', code: 'for (int i = 0; i < authors.length; i++) {\n    System.out.println(authors[i] + " (" + years[i] + "). " + titles[i] + ".");\n}' },
      { title: 'Run the program and read the output', type: 'Explanation', note: 'The run prints two lines. Check that the year sits inside the brackets.', code: '// Runner\n// Ong (1982). Orality and Literacy.\n// Hayles (2012). How We Think.' }
    ] }
  ];

  const projects = [
    { id: 'p1', language: 'HTML', name: 'Reading response formatter', courseCode: 'DIG 140', brief: 'Show a reading response as a small card. The reader should see the title, the author, the response text and a clear button.', checklist: ['Read the title and author values.', 'Show the response text in the preview card.', 'Clear all fields with one button.'], files: [
      { name: 'index.html', code: '<main class="card">\n  <p class="kicker">Reading response</p>\n  <h1 id="title">The quiet archive</h1>\n  <p id="author">by Ariana Cruz</p>\n  <p id="response">A short response about attention and care.</p>\n  <button id="clear">Clear response</button>\n</main>' },
      { name: 'styles.css', code: '.card {\n  max-width: 32rem;\n  padding: 1.5rem;\n  border: 1px solid #6B7280;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.kicker { font-size: 0.75rem; color: #4B5563; }' },
      { name: 'app.js', code: "const form = document.querySelector('#response-form');\nconst title = document.querySelector('#title');\nconst author = document.querySelector('#author');\n\nform.addEventListener('submit', (event) => {\n  event.preventDefault();\n  title.textContent = form.elements.title.value.trim();\n  author.textContent = 'by ' + form.elements.author.value.trim();\n});" }
    ], output: 'Run complete.\n3 of 3 checks passed.\nPreview updated from the latest project.', previewKicker: 'Reading response', previewTitle: 'The quiet archive', previewAuthor: 'by Ariana Cruz', previewBody: 'A short response about attention and care.', previewButton: 'Clear response' },
    { id: 'p2', language: 'JavaScript', name: 'Citation checklist', courseCode: 'DIG 140', brief: 'Check a source before it enters a paper. Each item should be visible as a plain checklist.', checklist: ['Name the author and the year.', 'Describe the audience and the evidence.', 'State how the source will be used.'], files: [
      { name: 'checklist.js', code: "export const checks = [\n  'The author is named.',\n  'The year is visible.',\n  'The audience is described.',\n  'The evidence is summarised.'\n];" },
      { name: 'render.js', code: "import { checks } from './checklist.js';\n\nexport function renderChecklist(root) {\n  root.innerHTML = '<ul>' +\n    checks.map(item => '<li>' + item + '</li>').join('') +\n    '</ul>';\n}" }
    ], output: 'Run complete.\n2 of 2 checks passed.\nPreview shows the current checklist.', previewKicker: 'Source check', previewTitle: 'Before you cite', previewAuthor: 'HUM 101 · Worksheet helper', previewBody: 'The author is named. The year is visible. The audience is described. The evidence is summarised.', previewButton: 'Mark checklist reviewed' },
    { id: 'p3', language: 'Python', name: 'Word-frequency counter', courseCode: 'DIG 140', brief: 'Read a short paragraph and count each word without case. Show the five most common words.', checklist: ['Read the sample text into a string.', 'Count each word in a dictionary.', 'Show the top five words in order.'], files: [
      { name: 'main.py', code: "import re\n\nsample = 'A page is a tool for thinking. A tool should stay quiet.'\nwords = re.sub(r'[^a-z\\s]', '', sample.lower()).split()\n\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\n\ntop = sorted(counts.items(), key=lambda item: item[1], reverse=True)[:5]\nfor word, count in top:\n    print(word, count)" }
    ], output: 'Run complete.\n3 of 3 checks passed.\nPreview shows the top five words.', previewKicker: 'Word counter', previewTitle: 'Top five words', previewAuthor: 'Python', previewBody: 'a 2 · tool 2 · is 1 · page 1 · for 1', previewButton: 'Run again' },
    { id: 'p4', language: 'Java', name: 'Reading list formatter', courseCode: 'DIG 140', brief: 'Store two readings and print each one as author, year and title on one line.', checklist: ['Declare arrays for authors, titles and years.', 'Loop over the readings.', 'Print one line for each reading.'], files: [
      { name: 'Main.java', code: 'public class Main {\n    public static void main(String[] args) {\n        String[] authors = { "Ong", "Hayles" };\n        String[] titles = { "Orality and Literacy", "How We Think" };\n        int[] years = { 1982, 2012 };\n        for (int i = 0; i < authors.length; i++) {\n            System.out.println(authors[i] + " (" + years[i] + "). " + titles[i] + ".");\n        }\n    }\n}' }
    ], output: 'Run complete.\n3 of 3 checks passed.\nPreview shows the formatted reading list.', previewKicker: 'Reading list', previewTitle: 'Two readings', previewAuthor: 'Java', previewBody: 'Ong (1982). Orality and Literacy. Hayles (2012). How We Think.', previewButton: 'Run again' }
  ];

  const audit = [
    { id: 'AU-1084', termId: 't1', at: manilaOffsetIso(0, 9, 45), actor: 'Maya Villanueva', role: 'Administrator', category: 'Account', action: 'User reactivated', target: 'u2 · Dr. Elias Navarro', detail: 'Account set to active for the second semester.' },
    { id: 'AU-1083', termId: 't1', at: manilaOffsetIso(-1, 14, 22), actor: 'System', role: 'System', category: 'Review', action: 'Case opened for review', target: 'IN-2052 · Bea Lim', detail: 'Advisory signal in the review-suggested band. A person will review it.' },
    { id: 'AU-1082', termId: 't1', at: manilaOffsetIso(-1, 17, 2), actor: 'Miguel Santos', role: 'Student', category: 'Review', action: 'Explanation added', target: 'IN-2068 · Source evaluation worksheet', detail: 'Student added context to the record. Text is not stored in browser storage.' },
    { id: 'AU-1081', termId: 't1', at: manilaOffsetIso(-1, 11, 5), actor: 'Maya Villanueva', role: 'Administrator', category: 'Privacy', action: 'Privacy settings saved', target: 'Institution settings', detail: 'Replay progress saving stayed on. Retention set to two years.' },
    { id: 'AU-1080', termId: 't1', at: manilaOffsetIso(-1, 16, 10), actor: 'Miguel Santos', role: 'Student', category: 'Submission', action: 'Writing submitted', target: 'HUM 101 · Source evaluation worksheet', detail: '168 words submitted. The advisory signal did not change the grade.' },
    { id: 'AU-1079', termId: 't1', at: manilaOffsetIso(-2, 9, 30), actor: 'Dr. Elias Navarro', role: 'Instructor', category: 'Course', action: 'Announcement posted', target: 'LIT 201', detail: 'Peer review groups posted for the critical reading essay.' },
    { id: 'AU-1078', termId: 't1', at: manilaOffsetIso(-2, 20, 12), actor: 'Dr. Elias Navarro', role: 'Instructor', category: 'Review', action: 'Context requested', target: 'IN-2040 · Ariana Cruz', detail: 'Instructor asked for context about copied passages.' },
    { id: 'AU-1077', termId: 't1', at: manilaOffsetIso(-3, 9, 20), actor: 'Dr. Elias Navarro', role: 'Instructor', category: 'Review', action: 'Review decision saved', target: 'IN-2033 · Miguel Santos', detail: 'Decision recorded: Clear flag. Reviewer note added and visible to the student.' },
    { id: 'AU-1076', termId: 't2', at: manilaOffsetIso(-4, 13, 15), actor: 'Maya Villanueva', role: 'Administrator', category: 'Account', action: 'User deactivated', target: 'u4 · Prof. Marco Salazar', detail: 'Account deactivated after the previous term ended.' },
    { id: 'AU-1075', termId: 't2', at: manilaOffsetIso(-5, 14, 30), actor: 'Dr. Elias Navarro', role: 'Instructor', category: 'Recording', action: 'Recording saved', target: 'rs101 · Building a word-frequency counter', detail: 'Five checkpoints saved. Students in DIG 140 were notified.' },
    { id: 'AU-1074', termId: 't2', at: manilaOffsetIso(-6, 10, 0), actor: 'Dr. Elias Navarro', role: 'Instructor', category: 'Assignment', action: 'Assignment created', target: 'LIT 201 · Critical reading essay', detail: 'Advisory monitoring switched on for the new assignment.' },
    { id: 'AU-1073', termId: 't2', at: manilaOffsetIso(-8, 8, 40), actor: 'Maya Villanueva', role: 'Administrator', category: 'Privacy', action: 'Retention setting saved', target: 'Institution settings', detail: 'Activity records kept for two years.' }
  ];

  const sampleDraft = 'The quiet archive is less a room than a habit of attention. In the opening chapter, the author returns to a box of letters that no one has opened in twenty years, and asks what a reader owes to a document that was never meant for public view. The question matters because the archive does not simply preserve the past. It decides which parts of the past become available to be read.\n\nWhat struck me most was the care in the description of the envelopes. Each one is dated in pencil, and the smudges become evidence of hands that hesitated. The author does not treat this detail as decoration. She uses it to show that memory is shaped by the material objects that carry it. A letter can outlast the argument it was written to make.\n\nThis makes the essay feel less like a report on a discovery and more like an invitation to notice how we read. The quiet archive is not silent at all. It asks the reader to listen more slowly.';
  const memoryDraft = 'The gate on Mabini Street was green when I was small, and in my memory it is always half open. I left the house on a rainy Tuesday with one box and a wooden ruler from my father\'s desk. The ruler matters more than the box. It has a worn edge where he used it to draw margins, and the marks still show when the light is low.\n\nWhen I remember the gate now, I see the paint peeling at the corner and hear the tricycle waiting at the end of the lane. The ruler turns that scene into something I can hold. A place can leave without asking, but an object stays long enough to argue back.';
  const sampleWords = countWords(sampleDraft);
  const samplePasted = Math.round(sampleWords * 0.31);
  const memoryWords = countWords(memoryDraft);
  const memoryPasted = Math.round(memoryWords * 0.30);

  const drafts = {
    u3: {
      a1: newDraft(sampleDraft, {
        title: 'The quiet archive: a critical reading',
        typedWords: sampleWords - samplePasted, pastedWords: samplePasted, deletions: 4, activeMs: 20000,
        timeline: [
          { words: 96, at: manilaOffsetIso(-1, 15, 18) },
          { words: sampleWords, at: manilaOffsetIso(-1, 16, 2) }
        ]
      }),
      a2: newDraft(memoryDraft, {
        title: 'The gate on Mabini Street',
        typedWords: memoryWords - memoryPasted, pastedWords: memoryPasted, copyCount: 2, deletions: 3, activeMs: 70000,
        timeline: [
          { words: memoryWords, at: manilaOffsetIso(-2, 20, 8) }
        ]
      }),
      a6: newDraft('', { title: '' })
    }
  };

  const seed = {
    session: null,
    terms,
    termOverrideId: null,
    selectedTermId: null,
    nextTermId: 4,
    users,
    courses,
    assignments,
    cases,
    sessions,
    projects,
    audit,
    settings: { replayConsent: true, institutionStats: true, retention: '2' },
    drafts,
    replayProgress: { u3: { rs101: 2, rs102: 0, rs103: 1 }, u5: { rs101: 0, rs102: 0, rs103: 0 } },
    recording: null,
    readNotifs: new Set(),
    nextAudit: 1085,
    nextUserId: 8,
    nextCourseId: 5,
    nextAssignmentId: 11,
    nextSessionId: 106
  };

  // Keep the two seeded writing cases in step with the in-memory drafts.
  const sigA1 = computeSignal(seed.drafts.u3.a1);
  const sigA2 = computeSignal(seed.drafts.u3.a2);
  seed.cases[0].score = sigA1.score;
  seed.cases[0].reasons = sigA1.reasons;
  seed.cases[1].score = sigA2.score;
  seed.cases[1].reasons = sigA2.reasons;
  return seed;
}

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    storageBlocked = true;
    return null;
  }
}

function initState() {
  const base = seedState();
  const saved = loadPersisted();
  if (saved && typeof saved === 'object') {
    if (Array.isArray(saved.users) && saved.users.length) base.users = saved.users;
    if (saved.settings && typeof saved.settings === 'object') base.settings = Object.assign({}, base.settings, saved.settings);
    if (saved.session && saved.session.userId) {
      const u = base.users.find(x => x.id === saved.session.userId);
      if (u && u.active) base.session = { userId: u.id, role: u.role };
    }
  }
  state = base;
  base.termOverrideId = null;
  if (saved && saved.selectedTermId && base.terms.some(t => t.id === saved.selectedTermId)) base.selectedTermId = saved.selectedTermId;
  else { const ct = currentTerm(); base.selectedTermId = ct ? ct.id : ''; }
  return base;
}

function persistState() {
  if (storageBlocked) return false;
  if (!state) return false;
  try {
    const u = currentUser();
    const payload = {
      session: state.session && u ? { userId: u.id, role: u.role } : null,
      settings: state.settings,
      users: state.users,
      selectedTermId: state.selectedTermId || null
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (err) {
    storageBlocked = true;
    return false;
  }
}

function clearPersisted() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (err) { storageBlocked = true; }
}

/* ============================================================
   Data selectors
   ============================================================ */
function currentUser() {
  if (!state || !state.session) return null;
  return state.users.find(u => u.id === state.session.userId) || null;
}
function currentRole() { const u = currentUser(); return u ? u.role : null; }
function getUser(id) { return state.users.find(u => u.id === id) || null; }
function getCourse(id) { return state.courses.find(c => c.id === id) || null; }
function getAssignment(id) { return state.assignments.find(a => a.id === id) || null; }
function getCase(id) { return state.cases.find(c => c.id === id) || null; }
function getReplay(id) { return state.sessions.find(s => s.id === id) || null; }
const LANGUAGES = ['JavaScript', 'Python', 'Java', 'HTML', 'CSS'];
function languageOptions() { return LANGUAGES.map(l => ({ value: l, label: l })); }
function replayLanguage(session) { return session && session.language ? session.language : 'JavaScript'; }
function replayShowsViewer(session) { const l = replayLanguage(session).toLowerCase(); return l === 'html' || l === 'css'; }
function assignmentLanguage(a) { return a && a.language ? a.language : 'JavaScript'; }
function replayTotalSeconds(session) {
  const n = session && session.steps ? session.steps.length : 1;
  const m = session && session.duration ? String(session.duration).match(/(\d+(?:\.\d+)?)\s*min/i) : null;
  return m ? Math.max(n, Math.round(parseFloat(m[1]) * 60)) : Math.max(n, n * 60);
}
function replayStepStart(session, index) {
  const n = session.steps.length;
  return Math.round((clamp(index, 0, n - 1) / n) * replayTotalSeconds(session));
}
function replayStepAt(session, seconds) {
  const n = session.steps.length;
  const total = replayTotalSeconds(session);
  const t = clamp(seconds, 0, total);
  for (let i = 0; i < n; i++) {
    if (t < Math.round(((i + 1) / n) * total)) return i;
  }
  return n - 1;
}
function replayProjectFiles(session) {
  if (!session) return [];
  const slug = String(session.title || 'session').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const lang = replayLanguage(session).toLowerCase();
  const ext = lang === 'html' ? '.html' : (lang === 'css' ? '.css' : (lang === 'python' ? '.py' : (lang === 'java' ? '.java' : '.js')));
  const files = [{ name: 'README.md', stepIndex: -1, code: '# ' + session.title + '\n\n' + session.summary + '\n\n' + session.steps.map((st, i) => (i + 1) + '. ' + st.title).join('\n') }];
  const seen = { 'README.md': true };
  (session.projectFiles || []).forEach(f => {
    if (!f || !f.name || seen[f.name]) return;
    seen[f.name] = true;
    files.push({ name: f.name, stepIndex: -1, code: f.code || '' });
  });
  session.steps.forEach((st, i) => {
    const stepSlug = String(st.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    files.push({
      name: (i + 1) + '-' + stepSlug + ext,
      stepIndex: i,
      code: st.code
    });
  });
  return files.map(f => Object.assign({}, f, { folder: slug }));
}
function replayStepFile(session, step) {
  const files = replayProjectFiles(session);
  return files.find(f => f.stepIndex === step) || files[1] || files[0] || null;
}
function caseStudent(c) { return getUser(c.studentId); }
function caseAssignment(c) { return getAssignment(c.assignmentId); }
function courseInstructor(course) { return course ? getUser(course.instructorId) : null; }
function courseSection(course) { return course && course.section ? course.section : 'Section A'; }
function courseSubject(course) { return course ? course.code + ' · ' + course.title : ''; }
function nameOf(id) { const u = getUser(id); return u ? u.name : 'Unknown user'; }

function canManageCourse(course) {
  const u = currentUser(); if (!u) return false;
  if (u.role === 'Administrator') return true;
  return u.role === 'Instructor' && course && course.instructorId === u.id;
}
function coursesForCurrentUser() {
  const u = currentUser(); if (!u) return [];
  const tid = selectedTermId();
  const inTerm = state.courses.filter(c => c.termId === tid);
  if (u.role === 'Administrator') return inTerm;
  if (u.role === 'Instructor') return inTerm.filter(c => c.instructorId === u.id);
  return inTerm.filter(c => (c.roster || []).includes(u.id));
}
function assignmentCourseIds(a) {
  if (!a) return [];
  if (Array.isArray(a.courseIds) && a.courseIds.length) return a.courseIds;
  return a.courseId ? [a.courseId] : [];
}
function assignmentCourses(a) { return assignmentCourseIds(a).map(getCourse).filter(Boolean); }
function assignmentCourse(a) { return assignmentCourses(a)[0] || null; }
function assignmentInCourse(a, courseId) { return assignmentCourseIds(a).includes(courseId); }
function assignmentCourseCodes(a) { return Array.from(new Set(assignmentCourses(a).map(c => c.code))).join(', '); }
function assignmentSectionLabels(a) { return Array.from(new Set(assignmentCourses(a).map(courseSection))).join(', '); }
function assignmentCourseLabel(a) { return assignmentCourses(a).map(c => c.code + ' · ' + courseSection(c)).join(', '); }
function assignmentRosterCount(a) {
  const seen = new Set();
  assignmentCourses(a).forEach(c => (c.roster || []).forEach(id => seen.add(id)));
  return seen.size;
}
function assignmentsForCurrentUser() {
  const u = currentUser(); if (!u) return [];
  const ids = new Set(coursesForCurrentUser().map(c => c.id));
  return state.assignments.filter(a => assignmentCourseIds(a).some(id => ids.has(id)));
}
function assignmentsForCourse(courseId) {
  return state.assignments.filter(a => assignmentInCourse(a, courseId));
}
function writingAssignmentsFor(userId) {
  const courses = state.courses.filter(c => c.termId === selectedTermId() && (c.roster || []).includes(userId)).map(c => c.id);
  return state.assignments.filter(a => assignmentCourseIds(a).some(id => courses.includes(id)) && (a.type || 'Essay') === 'Essay' && !(a.submissions || []).some(s => s.studentId === userId) && assignmentStatusFor(a, userId) !== 'Closed');
}
function workspaceAssignmentsFor(userId, type) {
  const courses = state.courses.filter(c => c.termId === selectedTermId() && (c.roster || []).includes(userId)).map(c => c.id);
  return state.assignments.filter(a => assignmentCourseIds(a).some(id => courses.includes(id)) && (a.type || 'Essay') === type);
}
function termSessions() {
  const tid = selectedTermId();
  return state.sessions.filter(s => s.termId === tid);
}
function termAudit() {
  const tid = selectedTermId();
  return state.audit.filter(e => e.termId === tid);
}
function assignmentTypeChip(type) {
  const t = type || 'Essay';
  const cls = t === 'Coding' ? 'chip-outline' : (t === 'Other' ? 'chip-neutral' : 'chip-amber');
  const ic = t === 'Coding' ? 'code' : (t === 'Other' ? 'file-text' : 'edit');
  return chip(t, cls, ic);
}
function caseForStudentAssignment(userId, assignmentId) {
  return state.cases.find(c => c.studentId === userId && c.assignmentId === assignmentId) || null;
}
function casesForCurrentRole() {
  const u = currentUser(); if (!u) return [];
  const tid = selectedTermId();
  const inTerm = state.cases.filter(c => c.termId === tid);
  if (u.role === 'Administrator') return inTerm;
  if (u.role === 'Instructor') {
    const mine = new Set(state.courses.filter(c => c.instructorId === u.id).map(c => c.id));
    return inTerm.filter(c => mine.has(c.courseId));
  }
  return [];
}
function openCaseCountForCurrentRole() {
  return casesForCurrentRole().filter(c => !isFinalState(c.state)).length;
}
function notificationItems() {
  const role = currentRole();
  const tid = selectedTermId();
  const keep = (list) => list.filter(n => (n.termId || 't1') === tid);
  if (role === 'Administrator') return keep([
    { id: 'ad1', termId: 't1', text: 'Case IN-2068 has an explanation from the student.', meta: 'Integrity review · 1 hour ago', page: '/integrity', caseId: 'IN-2068' },
    { id: 'ad2', termId: 't1', text: 'Privacy settings were saved for the institution.', meta: 'Privacy and settings · Yesterday', page: '/settings' },
    { id: 'ad3', termId: 't1', text: 'Audit log has 12 searchable events this term.', meta: 'Audit log · Today', page: '/audit' }
  ]);
  if (role === 'Instructor') return keep([
    { id: 'in1', termId: 't1', text: 'Case IN-2041 is waiting for your review.', meta: 'Ariana Cruz · LIT 201 · 2 hours ago', page: '/integrity', caseId: 'IN-2041' },
    { id: 'in2', termId: 't1', text: 'Ariana Cruz is waiting for context on IN-2040.', meta: 'LIT 305 · Needs context', page: '/integrity', caseId: 'IN-2040' },
    { id: 'in3', termId: 't1', text: 'Five students opened the new replay session.', meta: 'DIG 140 · 2 days ago', page: '/sessions' }
  ]);
  if (role === 'Student') return keep([
    { id: 'st1', termId: 't1', text: 'A new replay is ready: Debugging a citation parser.', meta: 'DIG 140 · 2 days ago', page: '/replay', replayId: 'rs103' },
    { id: 'st2', termId: 't1', text: 'Your context note is waiting on IN-2040.', meta: 'LIT 305 · Needs context', page: '/assignments/a2', assignmentId: 'a2' },
    { id: 'st3', termId: 't1', text: 'The critical reading essay is due in 4 days.', meta: 'LIT 201', page: '/assignments' }
  ]);
  return [];
}
function unreadCount() {
  const items = notificationItems();
  return items.filter(n => !state.readNotifs.has(currentRole() + ':' + n.id)).length;
}
