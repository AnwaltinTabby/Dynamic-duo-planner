const PRE_JAN_ITEMS = [
  'Have your goals decided.',
  'Have your plan ready.',
  'Have your habits started.',
  'Have your distractions removed.',
];

const WORD_BANK = {
  Courage: ['Bold', 'brave', 'daring', 'fearless', 'audacious', 'outspoken', 'assertive', 'decisive', 'unapologetic', 'empowered'],
  Focus: ['Clear', 'focused', 'intentional', 'disciplined', 'consistent', 'committed', 'purposeful', 'determined', 'discerning', 'driven'],
  Growth: ['Curious', 'open', 'expansive', 'ambitious', 'evolving', 'adaptable', 'resourceful', 'resilient', 'capable', 'inventive'],
  Energy: ['Strong', 'energised', 'vibrant', 'nourished', 'rested', 'active', 'restored', 'refreshed', 'healthy', 'alive'],
  Calm: ['Steady', 'grounded', 'calm', 'peaceful', 'patient', 'present', 'centred', 'balanced', 'gentle', 'settled'],
  Freedom: ['Free', 'independent', 'flexible', 'spacious', 'unhurried', 'spontaneous', 'adventurous', 'liberated', 'unburdened', 'untethered'],
  Connection: ['Connected', 'loved', 'loving', 'trusting', 'honest', 'warm', 'generous', 'supported', 'devoted', 'kind'],
  Joy: ['Playful', 'joyful', 'light', 'excited', 'inspired', 'creative', 'expressive', 'delighted', 'spirited', 'radiant'],
  Security: ['Secure', 'stable', 'prepared', 'organised', 'reliable', 'sustainable', 'prosperous', 'abundant', 'comfortable', 'rooted'],
  Confidence: ['Confident', 'authentic', 'magnetic', 'polished', 'poised', 'self-assured', 'visible', 'influential', 'respected', 'recognised'],
};

const LIFE_CATEGORIES = [
  { key: 'health', title: 'Health & wellness' },
  { key: 'career', title: 'Career & finances' },
  { key: 'home', title: 'Home & lifestyle' },
  { key: 'relationships', title: 'Relationships' },
  { key: 'growth', title: 'Personal growth' },
  { key: 'travel', title: 'Travel & experiences' },
];

const WINTER_ARC = [
  { month: 'JANUARY', theme: 'ROOT', desc: 'Establish your foundations.' },
  { month: 'FEBRUARY', theme: 'BUILD', desc: 'Develop your routines.' },
  { month: 'MARCH', theme: 'RISE', desc: 'Elevate your standards.' },
  { month: 'APRIL', theme: 'BLOOM', desc: 'Celebrate and measure your progress.' },
];

const RESET_12_STEPS = [
  { title: '01/ Decide what you want', desc: 'Set personal goals, financial goals, career/education, and everyday life.' },
  { title: '02/ Divide your goals into categories', desc: 'Personal growth, Career, Money, Health, Relationships, Experiences.' },
  { title: '03/ Create your 2027 vision board', desc: 'Collect matching pictures, dream places, lifestyle, habits and experiences.' },
  { title: '04/ Make your monthly goals', desc: 'Break big goals into targets for January, February, and March.' },
  { title: '05/ Organise your life', desc: 'Declutter room, clean phone gallery, organize laptop/files, clear notes.' },
  { title: '06/ Plan your finances', desc: 'Monthly savings goal, review subscriptions, simple budget, savings target.' },
  { title: '07/ Make your personal growth list', desc: 'Skills to learn, books to read, things to improve, boundaries to set.' },
  { title: '08/ Build your ideal routine', desc: 'Sleep schedule, morning/evening routines, movement, weekly schedule.' },
  { title: '09/ Your first 90 days', desc: 'Choose 3 priorities for Jan–Mar, monthly goals, first steps, weekly tracking.' },
  { title: '10/ Make a list of experiences', desc: '25 non-purchase experiences: places to explore, new skills, memories.' },
  { title: '11/ A letter to your future self', desc: 'Write where you are now and what you hope to achieve by end of 2027.' },
  { title: '12/ Give yourself a fresh start', desc: 'Forgive the past, stop waiting, choose your energy, start showing up.' },
];

const HABIT_CADENCE = [
  { key: 'daily', label: 'Daily', desc: 'Revisit your vision.' },
  { key: 'weekly', label: 'Weekly', desc: 'Plan three actions that bring you closer to it.' },
  { key: 'monthly', label: 'Monthly', desc: 'Document tangible evidence of your progress.' },
  { key: 'quarterly', label: 'Every 4 months', desc: 'Refresh your vision and map out your next chapter.' },
];

const COUPLE_LEAVING = [
  'Avoiding difficult conversations.',
  'Putting your relationship last.',
  'Keeping score.',
  'Making assumptions instead of communicating.',
  'Making commitments without following through.',
];

const COUPLE_CALENDAR = [
  'Date nights: Every other Friday.',
  'Financial review: First Sunday of each month.',
  'Family activities: Once a month.',
  'Goal check-ins: Every quarter.',
  'Annual strategic planning: Every December.',
];

const COUPLE_AREAS = [
  'Health & Wellness',
  'Relationship & Connection',
  'Finances & Wealth Building',
  'Family & Lifestyle',
  'Career & Business',
];

const REFLECTION_PROMPTS = [
  'What does my ideal life look like?',
  'What genuinely makes me happy?',
  'What do I want more of?',
  'What do I want less of?',
  'What does success mean to me?',
  'What kind of person do I want to become?',
  'What am I no longer willing to tolerate?',
  'What would I do without fear of judgment?',
  'What does financial freedom mean to me?',
  'How do I want my daily life to feel?',
  'Where do I want to live?',
  'What career do I want?',
  'How much money do I want to earn?',
  'What skills do I want to master?',
  'What do I want to be known for?',
  'What friendships do I want?',
  'What qualities do I want in a partner?',
  'What are my relationship standards?',
  'What kind of family do I envision?',
  'What do I want to experience this year?',
  'Which countries do I want to visit?',
  'What does my dream home look like?',
  'What would my ideal morning look like?',
  'How do I want to spend weekends?',
  'What hobbies do I want to develop?',
  'What habits would change my life?',
  'What am I doing for validation?',
  'What am I afraid to pursue?',
  'What am I unwilling to sacrifice?',
  'What does emotional security mean to me?',
  'Who do I want around me?',
  'What would make me proud in five years?',
  'What impact do I want to make?',
  'What relationship do I want with money?',
  'What does my dream day look like?',
  'What am I postponing?',
  'What do I need to stop doing?',
  'What does freedom mean to me?',
  'What lifestyle am I working towards?',
  'What new experiences do I want?',
  'What version of myself am I outgrowing?',
  'What am I avoiding?',
  'What would I pursue without fear?',
  'What does a peaceful life look like?',
  'What are my biggest priorities?',
  'What do I want to learn?',
  'What do I want to change about my life?',
  'Would I be happy if nothing changed?',
  'Which decisions could change my future?',
  'If I started over, what life would I choose?',
];

const DATE_IDEAS = [
  'Sunrise breakfast date', 'Mystery destination date', 'Pottery painting date', 'Food tour around the city', 'Bookstore shopping challenge',
  'Couples cooking class', 'Thrift store outfit challenge', 'Scenic train ride', 'Picnic and painting date', 'No-phone date',
  'Farmers market date', 'Romantic hotel staycation', 'Childhood memories date', 'Arcade competition', 'Volunteer together',
  'Salsa dancing class', 'Sunset boat ride', 'Museum exploration', 'Dream house viewing', 'Dessert hopping date',
  'Hiking and journaling', 'International food tasting', 'Couples photography challenge', 'Spa day together', 'Spontaneous road trip',
  'DIY home project', 'Stargazing night', 'Mystery cooking challenge', 'Live comedy show', 'Aquarium adventure',
  'Matching outfit date', 'Cultural festival date', 'Ice skating date', 'Couples fitness challenge', 'Flower arrangement class',
  'Paint your future together', 'Escape room challenge', 'Beach bonfire night', 'Random destination adventure', 'Outdoor breakfast picnic',
  'Luxury dinner at home', 'Poetry night', 'Couples board game night', 'Historic neighborhood tour', 'Baking competition',
  'Sunrise hiking adventure', 'Professional photoshoot', 'Learn a new language together', 'Create a couple’s vision board', 'Recreate your favorite movie date',
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKLY_RATINGS = ['Communication', 'Quality Time', 'Emotional Connection', 'Support & Encouragement', 'Trust & Respect', 'Fun & Playfulness', 'Intimacy', 'Working Toward Goals Together'];
const WEEKLY_FEELINGS = ['Closer than ever', 'Good & connected', 'Okay, but can improve', 'A little off', 'Need more time to talk'];
const MONTHLY_FOCUS_AREAS = ['Mental Health', 'Physical Health', 'Study / Career', 'Self Care', 'Personal Growth', 'Money', 'Home', 'Relationships'];
const MONTHLY_GOAL_AREAS = ['Personal Growth', 'Career / Education', 'Health & Happiness', 'Money', 'Home & Lifestyle'];
const MONTHLY_FEELINGS = ['Grateful', 'Calm', 'Proud', 'Motivated'];
const NAV = [
  { group: 'Private' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'audit', label: '2026 Audit' },
  { id: 'words', label: '3 Words' },
  { id: 'visionbook', label: 'Vision Book' },
  { id: 'reset', label: '12-Step Reset' },
  { id: 'reflections', label: 'Reflections' },
  { id: 'letter', label: 'Letter to Future Self' },
  { group: 'Shared' },
  { id: 'calendar', label: '2027 Calendar' },
  { id: 'couples', label: "Couples' Strategy" },
  { id: 'weekly', label: 'Weekly Check-In' },
  { id: 'monthly', label: 'Monthly Goals' },
  { id: 'datenight', label: 'Date Night Planner' },
  { id: 'dates', label: 'Date Ideas' },
];

const defaultPrivate = {
  inputs: {},
  preJan: {},
  reset12: {},
  habitCadence: {},
  selectedWords: [],
  wordActions: {},
  auditRows: [
    { wins: '', challenges: '', lessons: '' },
    { wins: '', challenges: '', lessons: '' },
    { wins: '', challenges: '', lessons: '' },
  ],
  timeWasted: ['', '', '', ''],
  timeInvested: ['', '', '', ''],
  reflections: {},
  letter: { now: '', hope: '', forget: '', body: '', extra: '' },
  visionBoard: [],
};

const defaultShared = {
  coupleLeaving: {},
  coupleCalendar: {},
  coupleActiveArea: COUPLE_AREAS[0],
  coupleStrategies: {},
  coupleNotes: {},
  datesDone: {},
  dateIdeaTexts: {},
  events: [],
  weekly: {},
  monthly: {},
  monthSlots: {},
  dateNights: {},
  sharedLetter: { body: '', sealed: true },
};

let session = null;
let privateState = structuredClone(defaultPrivate);
let sharedState = structuredClone(defaultShared);
let currentTab = 'dashboard';
let calendarMonth = 0;
let selectedDate = '2027-01-01';
let weeklyKey = currentPlannerWeekKey();
let weeklyPinned = false;
let monthlyKey = currentPlannerMonthKey();
let monthlyPinned = false;
let dateNightKey = '2027-01';
let saveTimer = null;
let refFilter = 'all';
let refSearch = '';
let wordSuggestionsOpen = true;
let visionBoardOpen = false;
let wideCardId = null;
let pendingImageColumn = null;
let goalsOpen = false;
let openCalendarSlot = null;

const STARTER_WASTED = ['Mindless scrolling', 'Binge-watching', 'Checking your phone', 'Putting things off'];
const STARTER_INVESTED = ['Learning a skill', 'Building your business', 'Exercising', 'Reading'];

function blankTimeList(list, starter) {
  const empty = ['', '', '', ''];
  if (!Array.isArray(list) || !list.length) return empty;
  const unchanged = list.length === starter.length && list.every((item, index) => item === starter[index]);
  return unchanged ? empty : list;
}

const $ = (id) => document.getElementById(id);

function mergePrivate(raw) {
  const merged = { ...structuredClone(defaultPrivate), ...(raw || {}), inputs: { ...(raw && raw.inputs) }, letter: { ...defaultPrivate.letter, ...((raw && raw.letter) || {}) } };
  merged.timeWasted = blankTimeList(merged.timeWasted, STARTER_WASTED);
  merged.timeInvested = blankTimeList(merged.timeInvested, STARTER_INVESTED);
  merged.visionBoard = Array.isArray(merged.visionBoard) ? merged.visionBoard : [];
  return merged;
}
function mergeShared(raw) {
  const merged = { ...structuredClone(defaultShared), ...(raw || {}) };
  if (!Array.isArray(merged.coupleLeavingItems)) {
    merged.coupleLeavingItems = COUPLE_LEAVING.map((text, index) => ({
      id: `leave-${index}`,
      text,
      done: !!(merged.coupleLeaving && merged.coupleLeaving[index]),
    }));
  }
  if (!Array.isArray(merged.coupleCalendarItems)) {
    merged.coupleCalendarItems = COUPLE_CALENDAR.map((text, index) => ({
      id: `cal-${index}`,
      text,
      done: !!(merged.coupleCalendar && merged.coupleCalendar[index]),
    }));
  }
  return merged;
}

function coupleListHtml(items, kind) {
  return `
    ${items.map((item) => `
      <div class="edit-row">
        <input type="checkbox" data-${kind}-done="${item.id}" ${item.done ? 'checked' : ''} />
        <input type="text" data-${kind}-text="${item.id}" value="${escapeHtml(item.text)}" placeholder="Write your own..." />
        <button class="btn ghost" type="button" data-${kind}-remove="${item.id}">Remove</button>
      </div>
    `).join('')}
    <button class="btn ghost" type="button" id="add-${kind}">Add box</button>
  `;
}

function currentWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

function plannerWeekKey(number) {
  return `2027-W${String(number).padStart(2, '0')}`;
}

function plannerWeekNumber(key) {
  const match = String(key || '').match(/^2027-W(\d{2})$/);
  return match ? Number(match[1]) : null;
}

function currentPlannerWeekKey(date = new Date()) {
  const start = Date.UTC(2027, 0, 1);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  if (today < start) return plannerWeekKey(1);
  const week = Math.min(52, Math.floor((today - start) / 86400000 / 7) + 1);
  return plannerWeekKey(week);
}

function currentPlannerMonthKey(date = new Date()) {
  if (date.getFullYear() < 2027) return '2027-01';
  if (date.getFullYear() > 2027) return '2027-12';
  return `2027-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function monthNameFromKey(key) {
  const month = Number(String(key || '').slice(5, 7));
  return MONTHS[month - 1] || key;
}

function showError(message) {
  const el = $('authError');
  el.textContent = message;
  el.classList.toggle('hidden', !message);
}

async function api(path, options = {}) {
  const res = await fetch(path, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

function setSaveStatus(text) {
  $('saveStatus').textContent = text;
}

function queueSave(kind) {
  setSaveStatus('Saving...');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => saveNow(kind), 350);
}

async function saveNow(kind = 'both') {
  try {
    if (kind === 'private' || kind === 'both') {
      await api('/api/private', { method: 'PUT', body: JSON.stringify(privateState) });
    }
    if (kind === 'shared' || kind === 'both') {
      await api('/api/shared', { method: 'PUT', body: JSON.stringify(sharedState) });
    }
    setSaveStatus('Saved for both of you');
  } catch (error) {
    setSaveStatus(error.message);
  }
}

async function refreshShared() {
  const data = await api('/api/state');
  sharedState = mergeShared(data.shared);
  session.partner = data.partner;
  session.coupleName = data.coupleName;
}

function inputValue(key) {
  return privateState.inputs[key] || '';
}

function bindCoupleList(kind, key) {
  const list = () => sharedState[key];
  document.querySelectorAll(`[data-${kind}-done]`).forEach((el) => el.addEventListener('change', () => {
    const item = list().find((entry) => entry.id === el.getAttribute(`data-${kind}-done`));
    if (!item) return;
    item.done = el.checked;
    queueSave('shared');
  }));
  document.querySelectorAll(`[data-${kind}-text]`).forEach((el) => el.addEventListener('input', () => {
    const item = list().find((entry) => entry.id === el.getAttribute(`data-${kind}-text`));
    if (!item) return;
    item.text = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll(`[data-${kind}-remove]`).forEach((el) => el.addEventListener('click', () => {
    sharedState[key] = list().filter((entry) => entry.id !== el.getAttribute(`data-${kind}-remove`));
    queueSave('shared');
    renderPage();
  }));
  const addBtn = $(`add-${kind}`);
  if (addBtn) addBtn.addEventListener('click', () => {
    list().push({ id: crypto.randomUUID(), text: '', done: false });
    queueSave('shared');
    renderPage();
  });
}

function bindVisionBoard() {
  const openBoard = $('openBoard');
  if (openBoard) openBoard.addEventListener('click', () => {
    visionBoardOpen = true;
    renderPage();
  });
  const closeBoard = $('closeBoard');
  if (closeBoard) closeBoard.addEventListener('click', () => {
    visionBoardOpen = false;
    wideCardId = null;
    renderPage();
  });
  document.querySelectorAll('[data-add-note]').forEach((btn) => btn.addEventListener('click', () => {
    addVisionCard(btn.dataset.addNote, 'note');
  }));
  document.querySelectorAll('[data-add-image]').forEach((btn) => btn.addEventListener('click', () => {
    pendingImageColumn = btn.dataset.addImage;
    $('boardImageInput').click();
  }));
  const imageInput = $('boardImageInput');
  if (imageInput) imageInput.addEventListener('change', async () => {
    const file = imageInput.files && imageInput.files[0];
    const column = pendingImageColumn;
    imageInput.value = '';
    if (!file || !column) return;
    try {
      const image = await readBoardImage(file);
      addVisionCard(column, 'image', image);
    } catch (error) {
      setSaveStatus(error.message);
    }
  });
  document.querySelectorAll('[data-card]').forEach((card) => {
    card.addEventListener('click', () => {
      wideCardId = wideCardId === card.dataset.card ? null : card.dataset.card;
      renderPage();
    });
    card.addEventListener('dragstart', (event) => {
      event.dataTransfer.setData('text/plain', card.dataset.card);
      event.dataTransfer.effectAllowed = 'move';
    });
  });
  document.querySelectorAll('[data-column]').forEach((column) => {
    column.addEventListener('dragover', (event) => {
      event.preventDefault();
      column.classList.add('drop-ready');
    });
    column.addEventListener('dragleave', () => column.classList.remove('drop-ready'));
    column.addEventListener('drop', (event) => {
      event.preventDefault();
      column.classList.remove('drop-ready');
      const id = event.dataTransfer.getData('text/plain');
      const card = visionCards().find((item) => item.id === id);
      if (!card) return;
      card.column = column.dataset.column;
      queueSave('private');
      renderPage();
    });
  });
  document.querySelectorAll('[data-card-title]').forEach((input) => input.addEventListener('input', () => {
    const card = visionCards().find((item) => item.id === input.dataset.cardTitle);
    if (!card) return;
    card.title = input.value;
    queueSave('private');
  }));
  document.querySelectorAll('[data-card-body]').forEach((input) => input.addEventListener('input', () => {
    const card = visionCards().find((item) => item.id === input.dataset.cardBody);
    if (!card) return;
    card.body = input.value;
    queueSave('private');
  }));
  document.querySelectorAll('[data-close-card]').forEach((btn) => btn.addEventListener('click', () => {
    wideCardId = null;
    renderPage();
  }));
  document.querySelectorAll('[data-delete-card]').forEach((btn) => btn.addEventListener('click', () => {
    privateState.visionBoard = visionCards().filter((card) => card.id !== btn.dataset.deleteCard);
    wideCardId = null;
    queueSave('private');
    renderPage();
  }));
}

function bindPrivateInputs(root = document) {
  root.querySelectorAll('[data-private]').forEach((el) => {
    const key = el.dataset.private;
    if (el.dataset.bound) return;
    el.dataset.bound = '1';
    el.value = inputValue(key);
    el.addEventListener('input', () => {
      privateState.inputs[key] = el.value;
      queueSave('private');
    });
  });
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function mondayIndex(year, monthIndex) {
  const day = new Date(year, monthIndex, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

function isoDate(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function renderNav() {
  $('nav').innerHTML = NAV.map((item) => item.group
    ? `<div class="group">${item.group}</div>`
    : `<button data-tab="${item.id}" class="${item.id === currentTab ? 'active' : ''}">${item.label}</button>`
  ).join('');
  $('nav').querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => openTab(btn.dataset.tab));
  });
}

async function openTab(tab) {
  currentTab = tab;
  if (NAV.find((item) => item.id === tab && !item.group) && ['calendar', 'couples', 'weekly', 'monthly', 'datenight', 'dates', 'dashboard'].includes(tab)) {
    try { await refreshShared(); } catch {}
  }
  if (tab === 'weekly' && !weeklyPinned) weeklyKey = currentPlannerWeekKey();
  if (tab === 'monthly' && !monthlyPinned) monthlyKey = currentPlannerMonthKey();
  renderNav();
  renderPage();
  $('sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPage() {
  const main = $('main');
  const pages = {
    dashboard: renderDashboard,
    audit: renderAudit,
    words: renderWords,
    visionbook: renderVisionBook,
    reset: renderReset,
    reflections: renderReflections,
    letter: renderLetter,
    calendar: renderCalendar,
    couples: renderCouples,
    weekly: renderWeekly,
    monthly: renderMonthly,
    datenight: renderDateNight,
    dates: renderDates,
  };
  const boardWide = currentTab === 'visionbook' && visionBoardOpen;
  main.innerHTML = `<section class="page${boardWide ? ' board-wide' : ''}">${pages[currentTab]()}</section>`;
  bindPage();
}

function renderDashboard() {
  const checks = Object.values(privateState.preJan).filter(Boolean).length
    + Object.values(privateState.reset12).filter(Boolean).length
    + Object.values(privateState.habitCadence).filter(Boolean).length;
  const reflections = Object.values(privateState.reflections).filter((v) => String(v || '').trim()).length;
  const upcoming = [...(sharedState.events || [])]
    .filter((event) => event.date >= '2026-12-28')
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);
  return `
    <div class="hero sticker-hero">
      <span class="eyebrow">Welcome back, ${escapeHtml(session.user.name)} & ${escapeHtml(session.partner?.name || 'Partner')}</span>
      <h2>2027 Vision & <em>Life Planner</em></h2>
      <p class="muted">Private pages stay with you. Shared pages are saved for both of you, on phone or laptop.</p>
      <div class="stats">
        <div class="stat"><span>Private checklists</span><strong>${checks}/20</strong></div>
        <div class="stat"><span>Core words</span><strong>${privateState.selectedWords.length}/3</strong></div>
        <div class="stat"><span>Reflections</span><strong>${reflections}/50</strong></div>
        <div class="stat"><span>Shared plans</span><strong>${(sharedState.events || []).length}</strong></div>
      </div>
    </div>
    <div class="card">
      <h3>Coming up together</h3>
      <div class="event-list">
        ${upcoming.length ? upcoming.map((event) => `
          <div class="event"><div><strong>${escapeHtml(event.title)}</strong><div class="muted">${event.date}</div></div><span class="tag">${escapeHtml(event.owner)}</span></div>
        `).join('') : '<p class="muted">No shared plans yet. Add one on the 2027 calendar.</p>'}
      </div>
    </div>
  `;
}

function renderAudit() {
  return `
    <div class="grid-2">
      <div class="card tuesday-box">
        <h3>Ordinary Tuesday in <span class="mark">October 2027</span></h3>
        <p class="script">Live through a day before you plan the year.</p>
        <label class="stack">By October 2027, an ordinary Tuesday feels different because I...
          <textarea data-private="octoberSentence" rows="3">${escapeHtml(inputValue('octoberSentence'))}</textarea>
        </label>
        <label class="stack">Full scene notes
          <textarea data-private="octoberNotes" rows="4">${escapeHtml(inputValue('octoberNotes'))}</textarea>
        </label>
      </div>
      <div class="card january-box">
        <h3>By January 1st</h3>
        ${PRE_JAN_ITEMS.map((item, i) => `
          <label class="check-row"><input type="checkbox" data-prejan="${i}" ${privateState.preJan[i] ? 'checked' : ''}/> ${item}</label>
        `).join('')}
      </div>
    </div>
    <div class="card">
      <span class="eyebrow">Private</span>
      <h2>2026 Audit & <span class="mark">Time Reset</span></h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Wins</th><th>Challenges</th><th>Lessons</th></tr></thead>
          <tbody>
            ${privateState.auditRows.map((row, i) => `
              <tr>
                <td><textarea data-audit="${i}" data-col="wins">${escapeHtml(row.wins)}</textarea></td>
                <td><textarea data-audit="${i}" data-col="challenges">${escapeHtml(row.challenges)}</textarea></td>
                <td><textarea data-audit="${i}" data-col="lessons">${escapeHtml(row.lessons)}</textarea></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <button class="btn primary" id="addAuditRow" type="button">Add another row</button>
    </div>
    <div class="grid-2">
      <div class="card">
        <h3>Honest audit questions</h3>
        ${['auditWorked', 'auditDidnt', 'auditPostponed', 'auditChange'].map((key, idx) => `
          <label class="stack">${['What worked?', "What didn't?", 'What did you keep postponing?', 'What needs to change?'][idx]}
            <textarea data-private="${key}" rows="2"></textarea>
          </label>
        `).join('')}
      </div>
      <div class="card">
        <h3>Time wasted vs time invested</h3>
        <div class="grid-2">
          <div class="stack">
            <span>Time wasted</span>
            ${privateState.timeWasted.map((val, idx) => `<input data-tw="${idx}" value="${escapeHtml(val)}" placeholder="Write your own..." />`).join('')}
          </div>
          <div class="stack">
            <span>Time invested</span>
            ${privateState.timeInvested.map((val, idx) => `<input data-ti="${idx}" value="${escapeHtml(val)}" placeholder="Write your own..." />`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderWords() {
  const selected = privateState.selectedWords;
  const suggestions = Object.values(WORD_BANK).flat().filter((word) => !selected.includes(word));
  const showSuggestions = wordSuggestionsOpen && selected.length < 3;
  return `
    <div class="card">
      <span class="eyebrow">Private</span>
      <h2>Your <span class="mark">3 Core Words</span> for 2027</h2>
      <p class="muted">Pick up to three. Suggestions stay tucked away once you choose.</p>
      <div class="grid-3">
        ${[0, 1, 2].map((slot) => {
          const word = selected[slot];
          return `<div class="card word-slot"><p class="muted">Word #${slot + 1}</p><h3>${word || 'Pick a word'}</h3>
            ${word ? `<textarea data-word-action="${escapeHtml(word)}" rows="2" placeholder="If I took this word seriously, I would...">${escapeHtml(privateState.wordActions[word] || '')}</textarea>
            <button class="btn ghost" type="button" data-remove-word="${escapeHtml(word)}">Remove</button>` : ''}
          </div>`;
        }).join('')}
      </div>
      <div class="suggestion-wrap ${showSuggestions ? '' : 'condensed'}">
        ${selected.length ? `
          <div class="word-cloud chosen">
            ${selected.map((word) => `<span class="word float active">${escapeHtml(word)}</span>`).join('')}
          </div>
        ` : '<p class="script">A few words to try</p>'}
        ${selected.length < 3 ? `<button class="btn ghost" id="toggleSuggestions" type="button">${showSuggestions ? 'Hide suggestions' : 'See suggestions'}</button>` : ''}
        ${showSuggestions ? `
          <div class="word-cloud">
            ${suggestions.map((word, index) => `<button class="word float tilt-${index % 5}" type="button" data-pick-word="${escapeHtml(word)}">${escapeHtml(word)}</button>`).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function renderVisionBook() {
  return `
    <div class="card">
      <span class="eyebrow">Private</span>
      <h2>6 Life <span class="mark">Categories</span></h2>
      <div class="grid-3">
        ${LIFE_CATEGORIES.map((cat) => `
          <div class="card"><h4>${cat.title}</h4><textarea data-private="cat_${cat.key}" rows="4"></textarea></div>
        `).join('')}
      </div>
    </div>
    <div class="card">
      <h3>Winter Arc</h3>
      <div class="grid-4">
        ${WINTER_ARC.map((item) => `
          <div class="card"><p class="muted">${item.month}</p><h3>${item.theme}</h3><p class="script">${item.desc}</p><textarea data-private="arc_${item.month}" rows="3"></textarea></div>
        `).join('')}
      </div>
    </div>
    ${renderVisionBoard()}
  `;
}

function visionCards() {
  if (!Array.isArray(privateState.visionBoard)) privateState.visionBoard = [];
  return privateState.visionBoard;
}

function renderVisionBoard() {
  const cards = visionCards();
  const preview = cards.filter((card) => card.image).slice(0, 4);
  if (!visionBoardOpen) {
    return `
      <button class="vision-cover" id="openBoard" type="button">
        <div>
          <span class="eyebrow">Private</span>
          <h2>Vision Board</h2>
          <p class="script">Flip this card open into a wide board.</p>
          <p class="muted">Pin pictures and notes under each part of your life, the way a Milanote board or a Notion gallery holds a page.</p>
        </div>
        <div class="vision-mosaic">
          ${preview.length ? preview.map((card) => `<img src="${card.image}" alt="">`).join('') : '<span>Your pictures will gather here</span>'}
        </div>
      </button>
    `;
  }

  const wide = cards.find((card) => card.id === wideCardId);
  return `
    <div class="vision-canvas">
      <div class="board-toolbar">
        <div>
          <span class="eyebrow">Private</span>
          <h2>Vision Board</h2>
          <p class="script">Drag a card into another column. Tap one to open it wide.</p>
        </div>
        <button class="btn ghost" id="closeBoard" type="button">Fold board</button>
      </div>
      ${wide ? renderWideVisionCard(wide) : ''}
      <div class="board-columns">
        ${LIFE_CATEGORIES.map((cat) => {
          const columnCards = cards.filter((card) => card.column === cat.key);
          return `
            <section class="board-column" data-column="${cat.key}">
              <h4>${cat.title}</h4>
              <div class="pin-stack">
                ${columnCards.map((card) => `
                  <article class="pin-card ${card.id === wideCardId ? 'is-selected' : ''}" draggable="true" data-card="${card.id}">
                    ${card.image ? `<img src="${card.image}" alt="">` : `<p class="pin-kicker">Note</p>`}
                    <strong>${escapeHtml(card.title || (card.image ? 'Untitled image' : 'Untitled note'))}</strong>
                    ${card.body ? `<p>${escapeHtml(card.body)}</p>` : ''}
                  </article>
                `).join('') || '<p class="muted empty-pin">Empty column</p>'}
              </div>
              <div class="pin-add">
                <button type="button" data-add-note="${cat.key}">+ Note</button>
                <button type="button" data-add-image="${cat.key}">+ Image</button>
              </div>
            </section>
          `;
        }).join('')}
      </div>
      <input id="boardImageInput" type="file" accept="image/*" hidden />
    </div>
  `;
}

function renderWideVisionCard(card) {
  return `
    <article class="wide-card">
      ${card.image ? `<img src="${card.image}" alt="">` : `<div class="wide-note-mark">Note</div>`}
      <div>
        <label class="stack">Title
          <input data-card-title="${card.id}" value="${escapeHtml(card.title || '')}" placeholder="Name this card" />
        </label>
        <label class="stack">On the board
          <textarea data-card-body="${card.id}" rows="4" placeholder="What does this picture or note mean for 2027?">${escapeHtml(card.body || '')}</textarea>
        </label>
        <div class="pin-actions">
          <button class="btn ghost" type="button" data-close-card="${card.id}">Fold card</button>
          <button class="btn ghost" type="button" data-delete-card="${card.id}">Remove</button>
        </div>
      </div>
    </article>
  `;
}

function addVisionCard(column, type, image = '') {
  const card = {
    id: crypto.randomUUID(),
    column,
    type,
    title: '',
    body: '',
    image,
  };
  visionCards().push(card);
  wideCardId = card.id;
  queueSave('private');
  renderPage();
}

function readBoardImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that image.'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 900;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.68));
      };
      img.onerror = () => reject(new Error('Could not open that image.'));
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderReset() {
  const done = Object.values(privateState.reset12).filter(Boolean).length;
  return `
    <div class="card">
      <span class="eyebrow">Private</span>
      <h2>12-Step <span class="mark">Reset Checklist</span></h2>
      <p class="muted">${done}/12 complete</p>
      <div class="progress"><span style="width:${Math.round((done / 12) * 100)}%"></span></div>
      <div class="grid-2" style="margin-top:1rem">
        ${RESET_12_STEPS.map((step, i) => `
          <label class="check-row"><input type="checkbox" data-reset="${i}" ${privateState.reset12[i] ? 'checked' : ''}/><span><strong>${step.title}</strong><br>${step.desc}</span></label>
        `).join('')}
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <h3>If-Then plan</h3>
        <label class="stack">What usually happens<textarea data-private="ifThenUsually" rows="2"></textarea></label>
        <label class="stack">What I'll do this time<textarea data-private="ifThenThisTime" rows="2"></textarea></label>
        <label class="stack">What I'll do next<textarea data-private="ifThenNext" rows="2"></textarea></label>
      </div>
      <div class="card">
        <h3>Habit cadence</h3>
        ${HABIT_CADENCE.map((habit) => `
          <label class="habit"><input type="checkbox" data-cadence="${habit.key}" ${privateState.habitCadence[habit.key] ? 'checked' : ''}/><span><strong>${habit.label}:</strong> ${habit.desc}</span></label>
        `).join('')}
      </div>
    </div>
  `;
}

function renderReflections() {
  const items = REFLECTION_PROMPTS.map((q, i) => ({ q, i, ans: privateState.reflections[i] || '' }))
    .filter((item) => {
      const hay = `${item.q} ${item.ans}`.toLowerCase();
      if (refSearch && !hay.includes(refSearch.toLowerCase())) return false;
      if (refFilter === 'answered') return item.ans.trim();
      if (refFilter === 'unanswered') return !item.ans.trim();
      return true;
    });
  return `
    <div class="card">
      <span class="eyebrow">Private</span>
      <h2>50 Deep <span class="mark">Reflection Prompts</span></h2>
      <input id="reflectionSearch" value="${escapeHtml(refSearch)}" placeholder="Search prompts..." />
      <div class="pills" style="margin:0.8rem 0">
        ${['all', 'answered', 'unanswered'].map((filter) => `<button class="pill ${refFilter === filter ? 'active' : ''}" data-filter="${filter}">${filter}</button>`).join('')}
      </div>
      ${items.map((item) => `
        <details class="card"><summary>${item.i + 1}. ${item.q}</summary>
          <textarea data-ref="${item.i}" rows="3">${escapeHtml(item.ans)}</textarea>
        </details>
      `).join('')}
    </div>
  `;
}

function renderLetter() {
  const letter = privateState.letter;
  const shared = sharedState.sharedLetter || { body: '', sealed: true };
  const canOpen = new Date() >= new Date('2027-12-31');
  return `
    <div class="card">
      <span class="eyebrow">Private</span>
      <h2>Dear Future Me</h2>
      <p class="script">A letter only you can see.</p>
      <label class="stack">Right now I am...<textarea data-letter="now" rows="3">${escapeHtml(letter.now)}</textarea></label>
      <label class="stack">I hope you...<textarea data-letter="hope" rows="3">${escapeHtml(letter.hope)}</textarea></label>
      <label class="stack">Please never forget...<textarea data-letter="forget" rows="3">${escapeHtml(letter.forget)}</textarea></label>
      <label class="stack">The letter<textarea class="letter-paper" data-letter="body" rows="8">${escapeHtml(letter.body)}</textarea></label>
    </div>
    <div class="card">
      <span class="eyebrow">Shared</span>
      <h2>Our letter for 31 December 2027</h2>
      ${shared.sealed && !canOpen
        ? `<p class="muted">This letter is sealed until 31 December 2027. You can still write it now.</p>
           <textarea data-shared-letter rows="6">${escapeHtml(shared.body)}</textarea>
           <button class="btn primary" id="sealLetter" type="button">Save and keep sealed</button>`
        : `<textarea class="letter-paper" data-shared-letter rows="8">${escapeHtml(shared.body)}</textarea>`}
    </div>
  `;
}

function monthCells(monthIndex) {
  const blanks = mondayIndex(2027, monthIndex);
  const count = daysInMonth(2027, monthIndex);
  const cells = [];
  for (let i = 0; i < blanks; i += 1) cells.push('<span class="day empty"></span>');
  for (let day = 1; day <= count; day += 1) {
    const date = isoDate(2027, monthIndex, day);
    const has = (sharedState.events || []).some((event) => event.date === date);
    cells.push(`<button class="day ${has ? 'has' : ''} ${selectedDate === date ? 'today' : ''}" data-date="${date}">${day}</button>`);
  }
  return cells.join('');
}

function monthSlotKey(index) {
  return `2027-${String(index + 1).padStart(2, '0')}`;
}

function monthSlotView(index) {
  const key = monthSlotKey(index);
  return (sharedState.monthSlots && sharedState.monthSlots[key]) || { goals: '', achievements: '' };
}

function monthSlot(index) {
  if (!sharedState.monthSlots) sharedState.monthSlots = {};
  const key = monthSlotKey(index);
  if (!sharedState.monthSlots[key]) sharedState.monthSlots[key] = { goals: '', achievements: '' };
  return sharedState.monthSlots[key];
}

function monthSlotPreview(text, emptyLabel) {
  const value = String(text || '').trim();
  if (!value) return emptyLabel;
  return value.split('\n')[0];
}

function renderCalendarSlot(index, kind, label, emptyLabel) {
  const slot = monthSlotView(index);
  const open = openCalendarSlot && openCalendarSlot.month === index && openCalendarSlot.kind === kind;
  return `
    <div class="month-slot ${open ? 'open' : ''}">
      <button type="button" class="month-slot-toggle" data-month-slot="${index}" data-slot-kind="${kind}">
        <strong>${label}</strong>
        <span>${escapeHtml(monthSlotPreview(slot[kind], emptyLabel))}</span>
      </button>
      ${open ? `<textarea data-month-slot-edit="${index}" data-slot-kind="${kind}" rows="4" placeholder="${emptyLabel}">${escapeHtml(slot[kind] || '')}</textarea>` : ''}
    </div>
  `;
}

function renderCalendar() {
  const dayEvents = (sharedState.events || []).filter((event) => event.date === selectedDate);
  return `
    <div class="card">
      <span class="eyebrow">Shared</span>
      <h2>2027 Calendar</h2>
      <p class="muted">Tap a day to add a plan for you, ${escapeHtml(session.partner?.name || 'your partner')}, or both of you.</p>
      <div class="year-grid">
        ${MONTHS.map((month, index) => `
          <div class="mini-month">
            <h4>${month}</h4>
            <div class="dow"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
            <div class="days">${monthCells(index)}</div>
            ${renderCalendarSlot(index, 'goals', 'Goals', 'Tap to add goals')}
            ${renderCalendarSlot(index, 'achievements', 'Achievements', 'Tap to add achievements')}
          </div>
        `).join('')}
      </div>
    </div>
    <div class="card">
      <h3>${selectedDate}</h3>
      <div class="grid-2">
        <label class="stack">Plan title<input id="eventTitle" placeholder="Date night, trip, check-in..." /></label>
        <label class="stack">Whose plan
          <select id="eventOwner">
            <option value="us">Us</option>
            <option value="${escapeHtml(session.user.name)}">${escapeHtml(session.user.name)}</option>
            <option value="${escapeHtml(session.partner?.name || 'Partner')}">${escapeHtml(session.partner?.name || 'Partner')}</option>
          </select>
        </label>
      </div>
      <label class="stack">Notes<textarea id="eventNotes" rows="2"></textarea></label>
      <button class="btn primary" id="addEvent" type="button">Save this plan</button>
      <div class="event-list" style="margin-top:1rem">
        ${dayEvents.map((event) => `
          <div class="event">
            <div><strong>${escapeHtml(event.title)}</strong><div class="muted">${escapeHtml(event.notes || '')}</div></div>
            <div><span class="tag">${escapeHtml(event.owner)}</span> <button class="btn ghost" data-del-event="${event.id}">Remove</button></div>
          </div>
        `).join('') || '<p class="muted">No plans on this day yet.</p>'}
      </div>
    </div>
  `;
}

function renderCouples() {
  const area = sharedState.coupleActiveArea || COUPLE_AREAS[0];
  const strat = sharedState.coupleStrategies[area] || {};
  const notes = sharedState.coupleNotes || {};
  return `
    <div class="dark-panel">
      <span class="eyebrow">Shared</span>
      <h2>Couples' Strategic Planning</h2>
      <div class="grid-2">
        <div class="dark-card">
          <h3>Look back together</h3>
          ${[['coupleConnected', 'When did you feel most connected this year?'], ['coupleTeam', 'What did we navigate well as a team?'], ['coupleAlign', 'Where did our actions not align with our intentions?']].map(([key, label]) => `
            <label class="stack">${label}<textarea data-shared-note="${key}" rows="2">${escapeHtml(notes[key] || '')}</textarea></label>
          `).join('')}
        </div>
        <div>
          <div class="dark-card">
            <h3>Leaving behind in 2026</h3>
            ${coupleListHtml(sharedState.coupleLeavingItems, 'leave')}
          </div>
          <div class="dark-card" style="margin-top:0.8rem">
            <h3>Put it on the calendar</h3>
            ${coupleListHtml(sharedState.coupleCalendarItems, 'cal')}
          </div>
        </div>
      </div>
      <button class="goal-toggle" id="goalToggle" type="button">
        <span>
          <strong>5 goal areas</strong>
          <span class="muted">${goalsOpen ? 'Click again to fold this away' : 'Click to open the plan'}</span>
        </span>
        <span>${goalsOpen ? '−' : '+'}</span>
      </button>
      ${goalsOpen ? `
        <div class="pills">
          ${COUPLE_AREAS.map((item) => `<button class="pill ${area === item ? 'active' : ''}" data-carea="${item}">${item}</button>`).join('')}
        </div>
        <div class="grid-2" style="margin-top:0.8rem">
          ${[['what', 'The What'], ['why', 'The Why'], ['how', 'The How'], ['when', 'The When'], ['checkin', 'The Check-in'], ['reward', 'The Reward']].map(([key, label]) => `
            <label class="stack">${label}<input data-cstrat="${key}" value="${escapeHtml(strat[key] || '')}" /></label>
          `).join('')}
        </div>
        <button class="btn primary" id="saveGoals" type="button">Save goals</button>
      ` : ''}
    </div>
  `;
}

function blankWeek() {
  return {
    highlights: ['', '', '', '', ''],
    ratings: {},
    appreciateYou: ['', '', '', '', ''],
    appreciateMe: ['', '', '', '', ''],
    bothering: '',
    betterMe: ['', '', '', ''],
    betterYou: ['', '', '', ''],
    focus: ['', '', ''],
    lookWhat: '',
    lookWhen: '',
    lookWhere: '',
    lookPhoto: '',
    feeling: '',
    feelingNotes: '',
    loveAboutUs: '',
    promise: '',
  };
}

function asLines(value, count) {
  if (Array.isArray(value)) return Array.from({ length: count }, (_, i) => value[i] || '');
  const lines = String(value || '').split('\n');
  return Array.from({ length: count }, (_, i) => lines[i] || '');
}

function normalizeWeek(current = {}) {
  return {
    ...blankWeek(),
    ...current,
    highlights: asLines(current.highlights, 5),
    appreciateYou: asLines(current.appreciateYou, 5),
    appreciateMe: asLines(current.appreciateMe, 5),
    betterMe: asLines(current.betterMe, 4),
    betterYou: asLines(current.betterYou, 4),
    focus: asLines(current.focus, 3),
    ratings: current.ratings || {},
    lookWhat: current.lookWhat || current.lookForward || '',
    bothering: current.bothering || '',
    promise: current.promise || '',
  };
}

function weekHasContent(rec) {
  const week = normalizeWeek(rec || {});
  const lines = [...week.highlights, ...week.appreciateYou, ...week.appreciateMe, ...week.betterMe, ...week.betterYou, ...week.focus];
  return lines.some(Boolean)
    || week.bothering
    || week.lookWhat
    || week.lookWhen
    || week.lookWhere
    || week.lookPhoto
    || week.feeling
    || week.feelingNotes
    || week.loveAboutUs
    || week.promise
    || Object.keys(week.ratings).length > 0;
}

function weekView() {
  return normalizeWeek((sharedState.weekly || {})[weeklyKey] || {});
}

function weekRecord() {
  if (!sharedState.weekly) sharedState.weekly = {};
  sharedState.weekly[weeklyKey] = normalizeWeek(sharedState.weekly[weeklyKey] || {});
  return sharedState.weekly[weeklyKey];
}

function weekRangeLabel(key) {
  const plannerWeek = plannerWeekNumber(key);
  const fmt = (date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  if (plannerWeek) {
    const start = new Date(Date.UTC(2027, 0, 1 + (plannerWeek - 1) * 7));
    const end = plannerWeek === 52 ? new Date(Date.UTC(2027, 11, 31)) : new Date(Date.UTC(2027, 0, plannerWeek * 7));
    return `${fmt(start)} to ${fmt(end)}`;
  }
  const match = String(key || '').match(/^(\d{4})-W(\d{2})$/);
  if (!match) return key;
  const year = Number(match[1]);
  const week = Number(match[2]);
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const day = jan4.getUTCDay() || 7;
  const monday = new Date(jan4);
  monday.setUTCDate(jan4.getUTCDate() - day + 1 + (week - 1) * 7);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  return `${fmt(monday)} to ${fmt(sunday)}`;
}

function weekTitle(key) {
  const number = plannerWeekNumber(key);
  return number ? `Week ${number}` : weekRangeLabel(key);
}

function lineInputs(field, values) {
  return values.map((value, index) => `
    <label class="heart-line"><span>♡</span><input data-week-line="${field}" data-line="${index}" value="${escapeHtml(value)}" /></label>
  `).join('');
}

function renderWeekly() {
  const rec = weekView();
  const thisWeek = currentPlannerWeekKey();
  const earlierWeeks = Object.keys(sharedState.weekly || {})
    .filter((key) => !plannerWeekNumber(key) && weekHasContent(sharedState.weekly[key]))
    .sort()
    .reverse();
  const me = session.user?.name || 'Me';
  const you = session.partner?.name || 'You';
  const selectedNumber = plannerWeekNumber(weeklyKey);
  return `
    <div class="weekly-sheet">
      <div class="weekly-banner">
        <span class="eyebrow">Shared</span>
        <h2>Weekly <em>Relationship Check-In</em></h2>
        <p class="weekly-ribbon">Check in · Connect · Grow together</p>
        <p class="script">A little time together today for a stronger tomorrow.</p>
      </div>
      <div class="weekly-meta">
        <label>Week
          <select id="weekNumberSelect">
            ${Array.from({ length: 52 }, (_, index) => {
              const number = index + 1;
              const key = plannerWeekKey(number);
              return `<option value="${key}" ${weeklyKey === key ? 'selected' : ''}>Week ${number}${key === thisWeek ? ' · this week' : ''}</option>`;
            }).join('')}
            ${selectedNumber ? '' : `<option value="${weeklyKey}" selected>${escapeHtml(weekTitle(weeklyKey))}</option>`}
          </select>
        </label>
        <label>Week of <strong>${escapeHtml(weekRangeLabel(weeklyKey))}</strong></label>
        <label>Our names <strong>${escapeHtml(me)} & ${escapeHtml(you)}</strong></label>
      </div>
      <div class="week-switch">
        <button class="btn ghost" type="button" id="thisWeekBtn">This week · ${escapeHtml(weekTitle(thisWeek))}</button>
        ${earlierWeeks.length ? `
          <label>Earlier saved weeks
            <select id="pastWeekSelect">
              <option value="">Open an earlier week</option>
              ${earlierWeeks.map((key) => `<option value="${key}" ${key === weeklyKey ? 'selected' : ''}>${escapeHtml(weekRangeLabel(key))}</option>`).join('')}
            </select>
          </label>
        ` : ''}
        <p class="muted">${weeklyKey === thisWeek ? 'A new page opens each week. Week 1 to Week 52 stay saved.' : `You are viewing ${escapeHtml(weekTitle(weeklyKey))}. Earlier weeks stay saved.`}</p>
      </div>
      <div class="grid-2">
        <section class="weekly-block">
          <h3>Highlights of our week</h3>
          <p class="muted">What were some of our favorite moments together?</p>
          ${rec.highlights.map((value, index) => `
            <label class="num-line"><span>${index + 1}</span><input data-week-line="highlights" data-line="${index}" value="${escapeHtml(value)}" /></label>
          `).join('')}
        </section>
        <section class="weekly-block">
          <h3>How are we doing?</h3>
          <p class="muted">Rate each from 1 (needs attention) to 5 (we're great).</p>
          ${WEEKLY_RATINGS.map((label) => `
            <div class="rate-row"><span>${label}</span>
              <div class="rating">
                ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="${Number(rec.ratings[label]) === n ? 'active' : ''}" data-rate="${label}" data-score="${n}">${n}</button>`).join('')}
              </div>
            </div>
          `).join('')}
        </section>
      </div>
      <section class="weekly-block">
        <h3>What I appreciated this week</h3>
        <div class="grid-2">
          <div>
            <p><span class="tag-pill">You</span> I appreciate you for...</p>
            ${lineInputs('appreciateYou', rec.appreciateYou)}
          </div>
          <div>
            <p><span class="tag-pill">Me</span> I appreciate you for...</p>
            ${lineInputs('appreciateMe', rec.appreciateMe)}
          </div>
        </div>
      </section>
      <div class="grid-2">
        <section class="weekly-block">
          <h3>Is there anything bothering us?</h3>
          <p class="muted">Let's talk openly and kindly.</p>
          <label class="stack">On my mind<textarea data-week="bothering" rows="3">${escapeHtml(rec.bothering)}</textarea></label>
        </section>
        <section class="weekly-block note-card">
          <p class="script">We listen with love and speak with kindness.</p>
        </section>
      </div>
      <section class="weekly-block">
        <h3>What can we do better?</h3>
        <p class="muted">One small change can make a big difference.</p>
        <div class="grid-2">
          <div>
            <p><span class="tag-pill">I will...</span></p>
            ${lineInputs('betterMe', rec.betterMe)}
          </div>
          <div>
            <p><span class="tag-pill">I would love if you...</span></p>
            ${lineInputs('betterYou', rec.betterYou)}
          </div>
        </div>
      </section>
      <div class="grid-2">
        <section class="weekly-block">
          <h3>Our focus for next week</h3>
          <p class="muted">What do we want to focus on together?</p>
          ${lineInputs('focus', rec.focus)}
        </section>
        <section class="weekly-block">
          <h3>Something to look forward to</h3>
          <p class="muted">A plan, a date, or something fun for us.</p>
          <label class="stack">What<input data-week="lookWhat" value="${escapeHtml(rec.lookWhat)}" /></label>
          <label class="stack">When<input data-week="lookWhen" value="${escapeHtml(rec.lookWhen)}" /></label>
          <label class="stack">Where<input data-week="lookWhere" value="${escapeHtml(rec.lookWhere)}" /></label>
          <label class="photo-slot">
            ${rec.lookPhoto ? `<img src="${rec.lookPhoto}" alt="Our plan">` : '<span>Add a photo</span>'}
            <input id="weekPhoto" type="file" accept="image/*" hidden />
          </label>
        </section>
      </div>
      <div class="grid-3 weekly-close">
        <section class="weekly-block note-card">
          <h3>One thing I love about us</h3>
          <textarea data-week="loveAboutUs" rows="4">${escapeHtml(rec.loveAboutUs)}</textarea>
        </section>
        <section class="weekly-block">
          <h3>How are we feeling after this check-in?</h3>
          <div class="feeling-row">
            ${WEEKLY_FEELINGS.map((feeling) => `<button type="button" class="feeling ${rec.feeling === feeling ? 'active' : ''}" data-feeling="${escapeHtml(feeling)}">${escapeHtml(feeling)}</button>`).join('')}
          </div>
          <label class="stack">Notes<textarea data-week="feelingNotes" rows="2">${escapeHtml(rec.feelingNotes)}</textarea></label>
        </section>
        <section class="weekly-block note-card">
          <h3>Our promise to each other</h3>
          <textarea data-week="promise" rows="4">${escapeHtml(rec.promise)}</textarea>
        </section>
      </div>
      <p class="weekly-footer script">We're on the same team. We choose each other. Every week. Always.</p>
    </div>
  `;
}

function blankMonth() {
  return {
    focus: '',
    focusAreas: {},
    otherFocus: '',
    goals: Object.fromEntries(MONTHLY_GOAL_AREAS.map((area) => [area, ''])),
    weeks: Array.from({ length: 4 }, () => ({ focus: '', done: false })),
    habits: ['', '', '', ''],
    lettingGo: ['', '', ''],
    wins: ['', '', ''],
    progress: '',
    learned: '',
    improveNext: '',
    feeling: '',
    notes: '',
  };
}

function normalizeMonth(current = {}) {
  const blank = blankMonth();
  const goals = { ...blank.goals, ...(current.goals && typeof current.goals === 'object' && !Array.isArray(current.goals) ? current.goals : {}) };
  if (current.goalShort && !goals['Personal Growth']) goals['Personal Growth'] = current.goalShort;
  const weeks = Array.from({ length: 4 }, (_, index) => ({
    focus: current.weeks?.[index]?.focus || '',
    done: !!current.weeks?.[index]?.done,
  }));
  return {
    ...blank,
    ...current,
    focus: current.focus || current.goalShort || '',
    focusAreas: current.focusAreas || {},
    goals,
    weeks,
    habits: asLines(current.habits, 4),
    lettingGo: asLines(current.lettingGo, 3),
    wins: asLines(current.wins || current.highlights, 3),
    progress: current.progress || '',
    learned: current.learned || '',
    improveNext: current.improveNext || '',
    feeling: current.feeling || '',
    notes: current.notes || '',
  };
}

function monthView() {
  return normalizeMonth((sharedState.monthly || {})[monthlyKey] || {});
}

function monthRecord() {
  if (!sharedState.monthly) sharedState.monthly = {};
  sharedState.monthly[monthlyKey] = normalizeMonth(sharedState.monthly[monthlyKey] || {});
  return sharedState.monthly[monthlyKey];
}

function monthLineInputs(field, values) {
  return values.map((value, index) => `
    <label class="num-line"><span>${index + 1}</span><input data-month-line="${field}" data-line="${index}" value="${escapeHtml(value)}" /></label>
  `).join('');
}

function renderMonthly() {
  const rec = monthView();
  const thisMonth = currentPlannerMonthKey();
  const monthName = monthNameFromKey(monthlyKey);
  const me = session.user?.name || 'Me';
  const you = session.partner?.name || 'You';
  return `
    <div class="weekly-sheet">
      <div class="weekly-banner">
        <span class="eyebrow">Shared</span>
        <h2>Monthly <em>Goals</em></h2>
        <p class="weekly-ribbon">Dream it · Map it · Make it happen</p>
        <p class="script">Set this month’s focus, break it into weekly steps, and check the progress.</p>
      </div>
      <div class="weekly-meta">
        <label>Month
          <select id="monthlyKey">
            ${MONTHS.map((month, index) => {
              const key = `2027-${String(index + 1).padStart(2, '0')}`;
              return `<option value="${key}" ${monthlyKey === key ? 'selected' : ''}>${month} 2027${key === thisMonth ? ' · this month' : ''}</option>`;
            }).join('')}
          </select>
        </label>
        <label>Our names <strong>${escapeHtml(me)} & ${escapeHtml(you)}</strong></label>
      </div>
      <div class="month-pills">
        ${MONTHS.map((month, index) => {
          const key = `2027-${String(index + 1).padStart(2, '0')}`;
          return `<button type="button" class="month-pill ${monthlyKey === key ? 'active' : ''}" data-month-pick="${key}">${month}</button>`;
        }).join('')}
      </div>
      <p class="muted">${monthlyKey === '2027-01' ? 'This page is January. Each month saves on its own.' : `This page is ${escapeHtml(monthName)} 2027. January stays saved separately.`}</p>
      <section class="weekly-block">
        <h3>My monthly focus</h3>
        <p class="muted">Key theme or priority for ${escapeHtml(monthName)}.</p>
        <label class="stack">Focus<input data-month="focus" value="${escapeHtml(rec.focus)}" placeholder="What matters most this month?" /></label>
      </section>
      <div class="grid-2">
        <section class="weekly-block">
          <h3>Focus areas</h3>
          <div class="focus-grid">
            ${MONTHLY_FOCUS_AREAS.map((area) => `
              <label class="check-row"><input type="checkbox" data-month-focus="${escapeHtml(area)}" ${rec.focusAreas[area] ? 'checked' : ''}/> ${area}</label>
            `).join('')}
          </div>
          <label class="stack">Other<input data-month="otherFocus" value="${escapeHtml(rec.otherFocus)}" /></label>
        </section>
        <section class="weekly-block">
          <h3>Monthly goals</h3>
          <p class="muted">Small steps make big changes.</p>
          ${MONTHLY_GOAL_AREAS.map((area) => `
            <label class="stack">${area}<input data-month-goal="${escapeHtml(area)}" value="${escapeHtml(rec.goals[area] || '')}" /></label>
          `).join('')}
        </section>
      </div>
      <section class="weekly-block">
        <h3>Weekly plan</h3>
        <p class="muted">Main focus for each week of ${escapeHtml(monthName)}.</p>
        ${rec.weeks.map((week, index) => `
          <div class="week-plan-row">
            <strong>Week ${index + 1}</strong>
            <input data-month-week="${index}" value="${escapeHtml(week.focus)}" placeholder="Main focus" />
            <label class="done-toggle"><input type="checkbox" data-month-week-done="${index}" ${week.done ? 'checked' : ''}/> Done</label>
          </div>
        `).join('')}
      </section>
      <div class="grid-2">
        <section class="weekly-block">
          <h3>Habits to support them</h3>
          <p class="muted">Daily or weekly habits that will help.</p>
          ${monthLineInputs('habits', rec.habits)}
        </section>
        <section class="weekly-block">
          <h3>What I'm letting go of</h3>
          <p class="muted">Habits or mindsets to release this month.</p>
          ${monthLineInputs('lettingGo', rec.lettingGo)}
        </section>
      </div>
      <div class="grid-2">
        <section class="weekly-block">
          <h3>Rewards and wins</h3>
          <p class="muted">How progress will be celebrated.</p>
          ${monthLineInputs('wins', rec.wins)}
        </section>
        <section class="weekly-block note-card">
          <h3>Month check-in</h3>
          <label class="stack">What progress did I make?<textarea data-month="progress" rows="2">${escapeHtml(rec.progress)}</textarea></label>
          <label class="stack">What did I learn about myself this month?<textarea data-month="learned" rows="2">${escapeHtml(rec.learned)}</textarea></label>
          <label class="stack">What do I want to improve next month?<textarea data-month="improveNext" rows="2">${escapeHtml(rec.improveNext)}</textarea></label>
        </section>
      </div>
      <section class="weekly-block">
        <h3>How do I feel right now?</h3>
        <div class="feeling-row">
          ${MONTHLY_FEELINGS.map((feeling) => `<button type="button" class="feeling ${rec.feeling === feeling ? 'active' : ''}" data-month-feel="${escapeHtml(feeling)}">${escapeHtml(feeling)}</button>`).join('')}
        </div>
        <label class="stack">Notes and ideas<textarea data-month="notes" rows="3">${escapeHtml(rec.notes)}</textarea></label>
      </section>
      <p class="weekly-footer script">A better version of me is already in progress.</p>
    </div>
  `;
}

function blankDateNightRow() {
  return { date: '', day: '', idea: '', place: '', location: '', time: '', timeEnd: '', budget: '', plannedBy: 'Together', done: false };
}

function blankDateNightPlan() {
  return {
    focus: '',
    rows: Array.from({ length: 5 }, blankDateNightRow),
    goals: ['Spend quality time together', 'Try something new', 'Strengthen our connection', ''],
    ideas: ['', '', '', '', ''],
    notes: '',
    promise: 'We choose each other, we show up, and we make time for us.',
    excited: ['', '', '', ''],
    favoriteDate: '',
    bestMemory: '',
    loved: '',
    improve: '',
    rating: 0,
  };
}

function normalizeDateNightPlan(raw) {
  const blank = blankDateNightPlan();
  const source = Array.isArray(raw) ? { rows: raw } : (raw || {});
  const rows = Array.from({ length: 5 }, (_, index) => ({ ...blankDateNightRow(), ...((source.rows && source.rows[index]) || {}) }));
  return {
    ...blank,
    ...source,
    rows,
    goals: asLines(source.goals || blank.goals, 4),
    ideas: asLines(source.ideas, 5),
    excited: asLines(source.excited, 4),
  };
}

function dateNightView() {
  return normalizeDateNightPlan((sharedState.dateNights || {})[dateNightKey]);
}

function dateNightPlan() {
  if (!sharedState.dateNights) sharedState.dateNights = {};
  sharedState.dateNights[dateNightKey] = normalizeDateNightPlan(sharedState.dateNights[dateNightKey]);
  return sharedState.dateNights[dateNightKey];
}

function dateNightRows() {
  return dateNightPlan().rows;
}

function dayFromDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { weekday: 'short' });
}

function renderDateNight() {
  const plan = dateNightView();
  const monthName = monthNameFromKey(dateNightKey);
  const me = session.user?.name || 'Me';
  const you = session.partner?.name || 'Partner';
  return `
    <div class="weekly-sheet date-night-sheet">
      <div class="weekly-banner">
        <span class="eyebrow">Shared</span>
        <h2>Monthly <em>Date Night Planner</em></h2>
        <p class="weekly-ribbon">Intentional time together · Stronger connection · Beautiful memories</p>
        <p class="script">The best nights aren't about the plan, they're about being together.</p>
      </div>
      <div class="weekly-meta">
        <label>Month
          <select id="dateNightKey">${MONTHS.map((month, i) => `<option value="2027-${String(i + 1).padStart(2, '0')}" ${dateNightKey === `2027-${String(i + 1).padStart(2, '0')}` ? 'selected' : ''}>${month} 2027</option>`).join('')}</select>
        </label>
        <label class="stack">Our focus this month<input data-dn-plan="focus" value="${escapeHtml(plan.focus)}" placeholder="What kind of dates do we want?" /></label>
      </div>
      <div class="month-pills">
        ${MONTHS.map((month, index) => {
          const key = `2027-${String(index + 1).padStart(2, '0')}`;
          return `<button type="button" class="month-pill ${dateNightKey === key ? 'active' : ''}" data-dn-month="${key}">${month}</button>`;
        }).join('')}
      </div>
      <div class="date-night-list">
        ${plan.rows.map((row, i) => `
          <article class="date-night-card cute-date">
            <div class="date-night-head">
              <span class="heart-num">${i + 1}</span>
              <strong>Date night ${i + 1}</strong>
              <label class="done-toggle"><input data-dn="${i}" data-field="done" type="checkbox" ${row.done ? 'checked' : ''}/> Done ♡</label>
            </div>
            <div class="date-night-grid">
              <label class="stack">Date<input data-dn="${i}" data-field="date" type="date" value="${escapeHtml(row.date)}" /></label>
              <label class="stack">Day<input data-dn="${i}" data-field="day" value="${escapeHtml(row.day || dayFromDate(row.date))}" placeholder="Fri" /></label>
              <label class="stack">Date night idea<input data-dn="${i}" data-field="idea" value="${escapeHtml(row.idea)}" placeholder="Picnic, pottery, dinner..." /></label>
              <div class="stack">Location
                <div class="place-row">
                  <label><input type="radio" name="place-${i}" data-dn="${i}" data-field="place" value="At Home" ${row.place === 'At Home' ? 'checked' : ''}/> At Home</label>
                  <label><input type="radio" name="place-${i}" data-dn="${i}" data-field="place" value="Out" ${row.place === 'Out' ? 'checked' : ''}/> Out</label>
                </div>
                <input data-dn="${i}" data-field="location" value="${escapeHtml(row.location)}" placeholder="Where?" />
              </div>
              <label class="stack">Start<input data-dn="${i}" data-field="time" value="${escapeHtml(row.time)}" placeholder="7:00 PM" /></label>
              <label class="stack">End<input data-dn="${i}" data-field="timeEnd" value="${escapeHtml(row.timeEnd)}" placeholder="10:00 PM" /></label>
              <label class="stack">Budget<input data-dn="${i}" data-field="budget" value="${escapeHtml(row.budget)}" placeholder="$" /></label>
              <div class="stack">Planned by
                <div class="place-row">
                  ${[['Me', me], ['Partner', you], ['Together', 'Together']].map(([value, label]) => `
                    <label><input type="radio" name="planned-${i}" data-dn="${i}" data-field="plannedBy" value="${value}" ${row.plannedBy === value ? 'checked' : ''}/> ${escapeHtml(label)}</label>
                  `).join('')}
                </div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
      <div class="grid-3">
        <section class="weekly-block">
          <h3>Monthly goals</h3>
          ${plan.goals.map((value, index) => `<label class="heart-line"><span>♡</span><input data-dn-line="goals" data-line="${index}" value="${escapeHtml(value)}" /></label>`).join('')}
        </section>
        <section class="weekly-block">
          <h3>Date night ideas to try</h3>
          ${plan.ideas.map((value, index) => `<label class="num-line"><span>${index + 1}</span><input data-dn-line="ideas" data-line="${index}" value="${escapeHtml(value)}" /></label>`).join('')}
        </section>
        <section class="weekly-block">
          <h3>Notes & reminders</h3>
          <textarea data-dn-plan="notes" rows="6">${escapeHtml(plan.notes)}</textarea>
        </section>
      </div>
      <div class="grid-3 weekly-close">
        <section class="weekly-block note-card">
          <h3>Our promise</h3>
          <textarea data-dn-plan="promise" rows="4">${escapeHtml(plan.promise)}</textarea>
        </section>
        <section class="weekly-block">
          <h3>Things we're excited about this month</h3>
          ${plan.excited.map((value, index) => `<label class="heart-line"><span>♡</span><input data-dn-line="excited" data-line="${index}" value="${escapeHtml(value)}" /></label>`).join('')}
        </section>
        <section class="weekly-block note-card">
          <h3>Month in review</h3>
          <label class="stack">Favorite date<input data-dn-plan="favoriteDate" value="${escapeHtml(plan.favoriteDate)}" /></label>
          <label class="stack">Best memory<input data-dn-plan="bestMemory" value="${escapeHtml(plan.bestMemory)}" /></label>
          <label class="stack">What we loved<input data-dn-plan="loved" value="${escapeHtml(plan.loved)}" /></label>
          <label class="stack">What we can improve<input data-dn-plan="improve" value="${escapeHtml(plan.improve)}" /></label>
          <div class="rating">${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="${Number(plan.rating) === n ? 'active' : ''}" data-dn-rate="${n}">♡</button>`).join('')}</div>
        </section>
      </div>
      <p class="weekly-footer script">${escapeHtml(monthName)} is for choosing each other, one date at a time.</p>
    </div>
  `;
}

function dateIdeaText(index) {
  const custom = sharedState.dateIdeaTexts && sharedState.dateIdeaTexts[index];
  return custom == null || custom === '' ? DATE_IDEAS[index] : custom;
}

function renderDates() {
  const done = Object.values(sharedState.datesDone || {}).filter(Boolean).length;
  return `
    <div class="weekly-sheet date-ideas-sheet">
      <div class="weekly-banner">
        <span class="eyebrow">Shared</span>
        <h2>50 Intentional <em>Date Ideas</em></h2>
        <p class="weekly-ribbon">Keep the suggestion · Make it yours</p>
        <p class="script">${done} of 50 dates already lived. Edit any box and the original idea stays underneath.</p>
      </div>
      <button class="btn dark" id="randomDate" type="button">Pick a random date</button>
      <div class="date-idea-grid">
        ${DATE_IDEAS.map((idea, i) => `
          <article class="date-idea-card ${sharedState.datesDone[i] ? 'done' : ''}" id="date-card-${i}">
            <div class="date-idea-top">
              <span class="heart-num">${i + 1}</span>
              <label class="done-toggle"><input type="checkbox" data-dateidea="${i}" ${sharedState.datesDone[i] ? 'checked' : ''}/> Done</label>
            </div>
            <input data-dateidea-text="${i}" value="${escapeHtml(dateIdeaText(i))}" />
            <p class="suggestion">Suggestion: ${escapeHtml(idea)}</p>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function bindPage() {
  bindPrivateInputs();
  bindVisionBoard();

  document.querySelectorAll('[data-prejan]').forEach((el) => el.addEventListener('change', () => {
    privateState.preJan[el.dataset.prejan] = el.checked;
    queueSave('private');
    renderPage();
  }));
  document.querySelectorAll('[data-audit]').forEach((el) => el.addEventListener('input', () => {
    privateState.auditRows[el.dataset.audit][el.dataset.col] = el.value;
    queueSave('private');
  }));
  const addAudit = $('addAuditRow');
  if (addAudit) addAudit.addEventListener('click', () => {
    privateState.auditRows.push({ wins: '', challenges: '', lessons: '' });
    queueSave('private');
    renderPage();
  });
  document.querySelectorAll('[data-tw]').forEach((el) => el.addEventListener('input', () => {
    privateState.timeWasted[el.dataset.tw] = el.value;
    queueSave('private');
  }));
  document.querySelectorAll('[data-ti]').forEach((el) => el.addEventListener('input', () => {
    privateState.timeInvested[el.dataset.ti] = el.value;
    queueSave('private');
  }));
  document.querySelectorAll('[data-pick-word]').forEach((el) => el.addEventListener('click', () => {
    const word = el.dataset.pickWord;
    if (!privateState.selectedWords.includes(word) && privateState.selectedWords.length < 3) {
      privateState.selectedWords.push(word);
    }
    wordSuggestionsOpen = false;
    queueSave('private');
    renderPage();
  }));
  document.querySelectorAll('[data-remove-word]').forEach((el) => el.addEventListener('click', () => {
    privateState.selectedWords = privateState.selectedWords.filter((word) => word !== el.dataset.removeWord);
    wordSuggestionsOpen = privateState.selectedWords.length === 0;
    queueSave('private');
    renderPage();
  }));
  const toggleSuggestions = $('toggleSuggestions');
  if (toggleSuggestions) toggleSuggestions.addEventListener('click', () => {
    wordSuggestionsOpen = !wordSuggestionsOpen;
    renderPage();
  });
  document.querySelectorAll('[data-word-action]').forEach((el) => el.addEventListener('input', () => {
    privateState.wordActions[el.dataset.wordAction] = el.value;
    queueSave('private');
  }));
  document.querySelectorAll('[data-reset]').forEach((el) => el.addEventListener('change', () => {
    privateState.reset12[el.dataset.reset] = el.checked;
    queueSave('private');
    renderPage();
  }));
  document.querySelectorAll('[data-cadence]').forEach((el) => el.addEventListener('change', () => {
    privateState.habitCadence[el.dataset.cadence] = el.checked;
    queueSave('private');
  }));
  const search = $('reflectionSearch');
  if (search) search.addEventListener('input', () => { refSearch = search.value; renderPage(); $('reflectionSearch').focus(); });
  document.querySelectorAll('[data-filter]').forEach((el) => el.addEventListener('click', () => { refFilter = el.dataset.filter; renderPage(); }));
  document.querySelectorAll('[data-ref]').forEach((el) => el.addEventListener('input', () => {
    privateState.reflections[el.dataset.ref] = el.value;
    queueSave('private');
  }));
  document.querySelectorAll('[data-letter]').forEach((el) => el.addEventListener('input', () => {
    privateState.letter[el.dataset.letter] = el.value;
    queueSave('private');
  }));
  const sharedLetter = document.querySelector('[data-shared-letter]');
  if (sharedLetter) sharedLetter.addEventListener('input', () => {
    sharedState.sharedLetter = { ...(sharedState.sharedLetter || {}), body: sharedLetter.value, sealed: true };
    queueSave('shared');
  });
  const sealLetter = $('sealLetter');
  if (sealLetter) sealLetter.addEventListener('click', () => saveNow('shared'));

  document.querySelectorAll('[data-date]').forEach((el) => el.addEventListener('click', () => {
    selectedDate = el.dataset.date;
    calendarMonth = Number(selectedDate.slice(5, 7)) - 1;
    renderPage();
  }));
  document.querySelectorAll('[data-month-slot]').forEach((el) => el.addEventListener('click', () => {
    const month = Number(el.dataset.monthSlot);
    const kind = el.dataset.slotKind;
    const same = openCalendarSlot && openCalendarSlot.month === month && openCalendarSlot.kind === kind;
    openCalendarSlot = same ? null : { month, kind };
    renderPage();
    const editor = document.querySelector(`[data-month-slot-edit="${month}"][data-slot-kind="${kind}"]`);
    if (editor) editor.focus();
  }));
  document.querySelectorAll('[data-month-slot-edit]').forEach((el) => el.addEventListener('input', () => {
    monthSlot(Number(el.dataset.monthSlotEdit))[el.dataset.slotKind] = el.value;
    queueSave('shared');
  }));
  const addEvent = $('addEvent');
  if (addEvent) addEvent.addEventListener('click', () => {
    const title = $('eventTitle').value.trim();
    if (!title) return;
    sharedState.events.push({
      id: crypto.randomUUID(),
      date: selectedDate,
      title,
      owner: $('eventOwner').value,
      notes: $('eventNotes').value.trim(),
    });
    queueSave('shared');
    renderPage();
  });
  document.querySelectorAll('[data-del-event]').forEach((el) => el.addEventListener('click', () => {
    sharedState.events = sharedState.events.filter((event) => event.id !== el.dataset.delEvent);
    queueSave('shared');
    renderPage();
  }));

  document.querySelectorAll('[data-shared-note]').forEach((el) => el.addEventListener('input', () => {
    sharedState.coupleNotes[el.dataset.sharedNote] = el.value;
    queueSave('shared');
  }));
  bindCoupleList('leave', 'coupleLeavingItems');
  bindCoupleList('cal', 'coupleCalendarItems');
  const goalToggle = $('goalToggle');
  if (goalToggle) goalToggle.addEventListener('click', () => {
    goalsOpen = !goalsOpen;
    renderPage();
  });
  document.querySelectorAll('[data-carea]').forEach((el) => el.addEventListener('click', () => {
    sharedState.coupleActiveArea = el.dataset.carea;
    queueSave('shared');
    renderPage();
  }));
  document.querySelectorAll('[data-cstrat]').forEach((el) => el.addEventListener('input', () => {
    const area = sharedState.coupleActiveArea;
    if (!sharedState.coupleStrategies[area]) sharedState.coupleStrategies[area] = {};
    sharedState.coupleStrategies[area][el.dataset.cstrat] = el.value;
  }));
  const saveGoals = $('saveGoals');
  if (saveGoals) saveGoals.addEventListener('click', async () => {
    await saveNow('shared');
    goalsOpen = false;
    renderPage();
  });

  const thisWeekBtn = $('thisWeekBtn');
  if (thisWeekBtn) thisWeekBtn.addEventListener('click', () => {
    weeklyPinned = false;
    weeklyKey = currentPlannerWeekKey();
    renderPage();
  });
  const weekNumberSelect = $('weekNumberSelect');
  if (weekNumberSelect) weekNumberSelect.addEventListener('change', () => {
    weeklyPinned = weekNumberSelect.value !== currentPlannerWeekKey();
    weeklyKey = weekNumberSelect.value;
    renderPage();
  });
  const pastWeekSelect = $('pastWeekSelect');
  if (pastWeekSelect) pastWeekSelect.addEventListener('change', () => {
    if (!pastWeekSelect.value) return;
    weeklyPinned = true;
    weeklyKey = pastWeekSelect.value;
    renderPage();
  });
  document.querySelectorAll('[data-week]').forEach((el) => el.addEventListener('input', () => {
    weekRecord()[el.dataset.week] = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-week-line]').forEach((el) => el.addEventListener('input', () => {
    const rec = weekRecord();
    rec[el.dataset.weekLine][Number(el.dataset.line)] = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-rate]').forEach((el) => el.addEventListener('click', () => {
    weekRecord().ratings[el.dataset.rate] = Number(el.dataset.score);
    queueSave('shared');
    renderPage();
  }));
  document.querySelectorAll('[data-feeling]').forEach((el) => el.addEventListener('click', () => {
    weekRecord().feeling = el.dataset.feeling;
    queueSave('shared');
    renderPage();
  }));
  const weekPhoto = $('weekPhoto');
  const photoSlot = document.querySelector('.photo-slot');
  if (photoSlot && weekPhoto) {
    weekPhoto.addEventListener('change', async () => {
      const file = weekPhoto.files && weekPhoto.files[0];
      if (!file) return;
      try {
        weekRecord().lookPhoto = await readBoardImage(file);
        queueSave('shared');
        renderPage();
      } catch (error) {
        setSaveStatus(error.message);
      }
    });
  }

  const monthlyInput = $('monthlyKey');
  if (monthlyInput) monthlyInput.addEventListener('change', () => {
    monthlyPinned = monthlyInput.value !== currentPlannerMonthKey();
    monthlyKey = monthlyInput.value;
    renderPage();
  });
  document.querySelectorAll('[data-month-pick]').forEach((el) => el.addEventListener('click', () => {
    monthlyPinned = el.dataset.monthPick !== currentPlannerMonthKey();
    monthlyKey = el.dataset.monthPick;
    renderPage();
  }));
  document.querySelectorAll('[data-month]').forEach((el) => el.addEventListener('input', () => {
    monthRecord()[el.dataset.month] = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-month-line]').forEach((el) => el.addEventListener('input', () => {
    const rec = monthRecord();
    rec[el.dataset.monthLine][Number(el.dataset.line)] = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-month-goal]').forEach((el) => el.addEventListener('input', () => {
    monthRecord().goals[el.dataset.monthGoal] = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-month-focus]').forEach((el) => el.addEventListener('change', () => {
    monthRecord().focusAreas[el.dataset.monthFocus] = el.checked;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-month-week]').forEach((el) => el.addEventListener('input', () => {
    monthRecord().weeks[Number(el.dataset.monthWeek)].focus = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-month-week-done]').forEach((el) => el.addEventListener('change', () => {
    monthRecord().weeks[Number(el.dataset.monthWeekDone)].done = el.checked;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-month-feel]').forEach((el) => el.addEventListener('click', () => {
    monthRecord().feeling = el.dataset.monthFeel;
    queueSave('shared');
    renderPage();
  }));

  const dateNightInput = $('dateNightKey');
  if (dateNightInput) dateNightInput.addEventListener('change', () => { dateNightKey = dateNightInput.value; renderPage(); });
  document.querySelectorAll('[data-dn-month]').forEach((el) => el.addEventListener('click', () => {
    dateNightKey = el.dataset.dnMonth;
    renderPage();
  }));
  document.querySelectorAll('[data-dn]').forEach((el) => el.addEventListener('input', () => {
    const row = dateNightRows()[el.dataset.dn];
    row[el.dataset.field] = el.type === 'checkbox' ? el.checked : el.value;
    if (el.dataset.field === 'date' && !row.day) row.day = dayFromDate(el.value);
    queueSave('shared');
  }));
  document.querySelectorAll('[data-dn]').forEach((el) => el.addEventListener('change', () => {
    const row = dateNightRows()[el.dataset.dn];
    row[el.dataset.field] = el.type === 'checkbox' ? el.checked : el.value;
    if (el.dataset.field === 'date') {
      row.day = dayFromDate(el.value);
      queueSave('shared');
      renderPage();
      return;
    }
    queueSave('shared');
  }));
  document.querySelectorAll('[data-dn-plan]').forEach((el) => el.addEventListener('input', () => {
    dateNightPlan()[el.dataset.dnPlan] = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-dn-line]').forEach((el) => el.addEventListener('input', () => {
    dateNightPlan()[el.dataset.dnLine][Number(el.dataset.line)] = el.value;
    queueSave('shared');
  }));
  document.querySelectorAll('[data-dn-rate]').forEach((el) => el.addEventListener('click', () => {
    dateNightPlan().rating = Number(el.dataset.dnRate);
    queueSave('shared');
    renderPage();
  }));

  document.querySelectorAll('[data-dateidea]').forEach((el) => el.addEventListener('change', () => {
    sharedState.datesDone[el.dataset.dateidea] = el.checked;
    queueSave('shared');
    renderPage();
  }));
  document.querySelectorAll('[data-dateidea-text]').forEach((el) => el.addEventListener('input', () => {
    if (!sharedState.dateIdeaTexts) sharedState.dateIdeaTexts = {};
    sharedState.dateIdeaTexts[el.dataset.dateideaText] = el.value;
    queueSave('shared');
  }));
  const randomDate = $('randomDate');
  if (randomDate) randomDate.addEventListener('click', () => {
    const open = DATE_IDEAS.map((_, i) => i).filter((i) => !sharedState.datesDone[i]);
    if (!open.length) return;
    const pick = open[Math.floor(Math.random() * open.length)];
    const card = document.getElementById(`date-card-${pick}`);
    if (card) {
      card.classList.add('picked');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

async function enterApp() {
  const data = await api('/api/state');
  session = data;
  privateState = mergePrivate(data.private);
  sharedState = mergeShared(data.shared);
  $('authScreen').classList.add('hidden');
  $('appShell').classList.remove('hidden');
  $('whoami').textContent = `${data.user.name} · private pages`;
  $('mobileWho').textContent = data.user.name;
  $('coupleLabel').textContent = data.coupleName || '& Life Planner';
  renderNav();
  renderPage();
}

async function boot() {
  const status = await api('/api/status');
  if (status.loggedIn) {
    await enterApp();
    return;
  }
  $('setupForm').classList.toggle('hidden', status.setupComplete);
  $('loginForm').classList.toggle('hidden', !status.setupComplete);
  if (status.setupComplete) {
    $('loginCoupleName').value = status.coupleName || '';
    renderLoginPeople(status.people || []);
  }
}

function renderLoginPeople(people) {
  const wrap = $('loginPeople');
  const remembered = localStorage.getItem('plannerPerson') || '';
  wrap.innerHTML = people.map((name) => `
    <button type="button" class="login-person${name === remembered ? ' active' : ''}" data-login-name="${escapeHtml(name)}">${escapeHtml(name)}</button>
  `).join('');
  if (remembered && people.includes(remembered)) $('loginName').value = remembered;
  wrap.querySelectorAll('[data-login-name]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $('loginName').value = btn.dataset.loginName;
      localStorage.setItem('plannerPerson', btn.dataset.loginName);
      wrap.querySelectorAll('.login-person').forEach((el) => el.classList.toggle('active', el === btn));
      $('loginPass').focus();
    });
  });
}

$('setupBtn').addEventListener('click', async () => {
  try {
    showError('');
    await api('/api/setup', {
      method: 'POST',
      body: JSON.stringify({
        coupleName: $('coupleName').value,
        password: $('setupPass').value,
        user1: { name: $('user1Name').value },
        user2: { name: $('user2Name').value },
      }),
    });
    localStorage.setItem('plannerPerson', $('user1Name').value.trim());
    await enterApp();
  } catch (error) {
    showError(error.message);
  }
});

$('loginBtn').addEventListener('click', async () => {
  try {
    showError('');
    if (!$('loginName').value) throw new Error('Choose who is opening the planner.');
    await api('/api/login', {
      method: 'POST',
      body: JSON.stringify({ name: $('loginName').value, password: $('loginPass').value }),
    });
    localStorage.setItem('plannerPerson', $('loginName').value);
    await enterApp();
  } catch (error) {
    showError(error.message);
  }
});

$('logoutBtn').addEventListener('click', async () => {
  await api('/api/logout', { method: 'POST', body: '{}' });
  location.reload();
});

$('menuBtn').addEventListener('click', () => $('sidebar').classList.toggle('open'));

boot().catch((error) => showError(error.message));
