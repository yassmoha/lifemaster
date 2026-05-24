/* ═══════════════════════════════════════════
   LIFEMASTER — APP.JS
   Full application logic: Auth, Tasks, Money,
   Goals, Health, Fitness, SelfDev, Motivation,
   AI Assistant, Emergency Room, Notifications,
   XP/Levels, Persistent Storage
═══════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────
   CONSTANTS & DATA
────────────────────────────────────── */
const LEVELS = [
  { level: 1,  title: 'مبتدئ',          xpRequired: 0,    xpNext: 100  },
  { level: 2,  title: 'محترف ناشئ',     xpRequired: 100,  xpNext: 250  },
  { level: 3,  title: 'منظم متقدم',     xpRequired: 250,  xpNext: 500  },
  { level: 4,  title: 'سيد الوقت',      xpRequired: 500,  xpNext: 800  },
  { level: 5,  title: 'حكيم المال',     xpRequired: 800,  xpNext: 1200 },
  { level: 6,  title: 'قائد ذاته',      xpRequired: 1200, xpNext: 1800 },
  { level: 7,  title: 'صانع النجاح',    xpRequired: 1800, xpNext: 2600 },
  { level: 8,  title: 'محارب الحياة',   xpRequired: 2600, xpNext: 3600 },
  { level: 9,  title: 'أسطورة المنظمين',xpRequired: 3600, xpNext: 5000 },
  { level: 10, title: 'سيد الحياة 👑',  xpRequired: 5000, xpNext: 9999 },
];

const QUOTES = [
  { text: 'النجاح ليس نهاية الطريق، والفشل ليس قاطعة الطريق، المهم هو الشجاعة للمضي قدماً.', author: 'ونستون تشرشل', type: 'motivate' },
  { text: 'لا تنتظر. الوقت لن يكون مناسباً أبداً.', author: 'نابليون هيل', type: 'motivate' },
  { text: 'إذا كنت تريد أن تعيش حياة لم تعشها من قبل، عليك أن تفعل أشياء لم تفعلها من قبل.', author: 'جنيفر أنيستون', type: 'motivate' },
  { text: 'كل صباح نبدأ من جديد. كل لحظة هي فرصة لتغيير مجرى حياتك.', author: 'LifeMaster', type: 'motivate' },
  { text: 'اسمعني جيداً: أنت تهدر وقتك وتتذرع بالانشغال. هذا ليس انشغالاً، هذا هروب!', author: 'غاضب', type: 'angry' },
  { text: 'كم يوماً ستضيع قبل أن تقرر تغيير نفسك؟ الوقت لا ينتظر أحداً!', author: 'صوت الحقيقة', type: 'angry' },
  { text: 'حتى الأشجار تنمو ببطء ولكنها لا تتوقف. لماذا أنت توقفت؟', author: 'الطبيعة', type: 'sad' },
  { text: 'وحيد في رحلتك؟ كل عظيم في التاريخ بدأ وحده وانتهى محاطاً بالتاريخ.', author: 'التاريخ', type: 'sad' },
  { text: 'المال لا يُدار بالخوف منه، بل بفهمه وإحترامه. راقب كل قرش لأن القروش تصنع الملايين.', author: 'وارن بافيت', type: 'motivate' },
  { text: 'لا تبكِ على ما فات، قم وابنِ ما هو آتٍ.', author: 'مجهول', type: 'motivate' },
  { text: 'جسدك يستمع لكل كلمة تقولها. قل له كل يوم: أنا قادر وأنا أتحسن.', author: 'علم النفس', type: 'motivate' },
  { text: 'أنت لم تفشل، أنت فقط وجدت ألف طريقة لا تعمل. حاول مرة أخرى.', author: 'توماس إديسون', type: 'motivate' },
];

const STORIES = [
  {
    emoji: '🏆',
    title: 'من موظف بسيط إلى مليونير',
    text: 'بدأ أكيو موريتا حياته بدون مال، لكنه لم يبدأ بدون خطة. كل شهر كان يوفر 10% من راتبه مهما كان المبلغ صغيراً. استثمر في نفسه وتعلم مهارات جديدة. بعد 15 سنة، أسس Sony ليكون من أنجح رجال الأعمال في التاريخ. الدرس: البداية الصغيرة + الثبات = نجاح كبير.'
  },
  {
    emoji: '💪',
    title: 'رحلة 100 كيلو',
    text: 'رجل كان وزنه 130 كيلو، قرر يوماً واحداً أن يتغير. لم يبدأ بالجري، بدأ بالمشي 10 دقائق يومياً. بعد أسبوع صارت 20 دقيقة. بعد شهر صار يجري. بعد سنة وصل لوزن 80 كيلو وأتم أول ماراثون في حياته. القرار الواحد غير مسار حياته كاملاً.'
  },
  {
    emoji: '📚',
    title: 'الطالب الذي قرأ ألف كتاب',
    text: 'كان يقرأ كتاباً كل أسبوع فقط. بعد عشر سنوات، قرأ أكثر من 500 كتاب. هذه الكتب أعطته فهماً عميقاً للأعمال والحياة والناس. اليوم يُدرّس في أفضل الجامعات. لم يكن عبقرياً، كان منتظماً.'
  },
];

const CHALLENGES = [
  { id: 'c1', title: 'لا تستخدم هاتفك لأول ساعة بعد الاستيقاظ', xp: 20 },
  { id: 'c2', title: 'اشرب 8 أكواب ماء اليوم', xp: 15 },
  { id: 'c3', title: 'اكتب 3 أشياء أنت ممتن لها الآن', xp: 10 },
  { id: 'c4', title: 'اتمم 30 دقيقة من العمل دون انقطاع', xp: 25 },
  { id: 'c5', title: 'تواصل مع شخص لم تتحدث معه منذ فترة', xp: 15 },
  { id: 'c6', title: 'نم مبكراً الليلة (قبل الـ11 مساءً)', xp: 20 },
  { id: 'c7', title: 'امشِ 5000 خطوة على الأقل', xp: 20 },
  { id: 'c8', title: 'لا تنفق على الكماليات اليوم', xp: 25 },
];

const FITNESS_TIPS = [
  '30 دقيقة من الرياضة اليومية تغير جسدك وعقلك خلال 90 يوماً.',
  'العضلات لا تُبنى في الصالة، تُبنى خلال النوم والراحة.',
  'أفضل تمرين هو الذي ستفعله فعلاً، حتى لو كان 15 دقيقة.',
  'الثبات يهزم الكمال. تمرين يومي متوسط أفضل من تمرين أسبوعي مكثف.',
  'جسدك مصمم للحركة. احترمه بالتحرك.',
];

const MOOD_RESPONSES = {
  angry: {
    title: '😡 أنت غاضب — وهذا طبيعي',
    text: 'الغضب طاقة — يمكنك استخدامها أو السماح لها بحرقك. اختر بحكمة.\n\n🌬️ تنفس ببطء: شهيق 4 ثوانٍ — حبس 4 — زفير 6.\n\nقبل أن تتصرف، اسأل نفسك: "هل سأندم على هذا بعد ساعة؟"\n\n💡 الغضب عادةً يخفي جرحاً أعمق. ما الذي يؤلمك فعلاً؟'
  },
  anxious: {
    title: '😰 القلق يسرق حاضرك',
    text: '95% مما نقلق منه لا يحدث أبداً.\n\n🌱 تقنية التأريض: اذكر 5 أشياء تراها الآن، 4 تلمسها، 3 تسمعها.\n\nأنت بأمان في هذه اللحظة. تنفس.\n\n✍️ اكتب مخاوفك على ورقة — حين تكتبها تفقد نصف قوتها.'
  },
  sad: {
    title: '😢 الحزن جزء من الإنسانية',
    text: 'لا تحارب حزنك — عِشه ثم اتركه يرحل.\n\nأنت لست وحدك. الألم يجعلنا أكثر عمقاً وفهماً للحياة.\n\n❤️ تواصل مع شخص تثق به. لا تحمل الثقل وحدك.\n\n🌅 هذه اللحظة ستمر. كل شعور مؤقت، حتى الحزن.'
  },
  stressed: {
    title: '🤯 التوتر يعني أنك تهتم',
    text: 'لكن الاهتمام الزائد يصبح عائقاً. دعنا نعيد الأمور لحجمها.\n\n📋 اكتب كل ما يقلقك، ثم رتبه: ماذا يمكنك التحكم فيه الآن؟ ركز فقط على هذا.\n\n⏰ تقنية بومودورو: 25 دقيقة تركيز + 5 دقيقة راحة. تكرار.\n\n🚶 خذ استراحة 5 دقائق ومشي.'
  },
  lost: {
    title: '😶 الضياع بداية الوضوح',
    text: 'حين تضيع، يعني أنك خرجت من طريق لا يليق بك.\n\nاسأل نفسك: "ما الذي يجعلني أشعر بالحياة؟" الجواب هو البوصلة.\n\n🗺️ لا تحتاج خطة 10 سنوات. تحتاج الخطوة التالية الواحدة.\n\n💫 التاريخ مليء بمن ضاعوا ثم وجدوا أنفسهم وغيروا العالم.'
  },
  tired: {
    title: '😩 الإرهاق رسالة لا عقوبة',
    text: 'جسدك وعقلك يصرخان: "أحتاج راحة".\n\nالراحة ليست كسلاً — هي استثمار في نفسك.\n\n😴 إذا أمكن، نم 20 دقيقة الآن. القيلولة القصيرة تعيد شحن العقل بشكل مثير.\n\n🍵 اشرب شيئاً دافئاً. ابتعد عن الشاشات 15 دقيقة. أغمض عينيك واسمع صوت تنفسك.'
  },
};

const AFFIRMATIONS = [
  'أنا قادر على تحقيق أهدافي.',
  'كل يوم أتحسن وأتطور.',
  'أستحق النجاح والسعادة.',
  'أنا أقوى مما أعتقد.',
  'اختياراتي تصنع مستقبلي.',
  'أنا ممتن لكل ما أملكه.',
  'أتحكم في ردود أفعالي.',
  'النجاح طريقة تفكير قبل أن يكون نتيجة.',
];

const WORKOUT_EMOJIS = {
  cardio:'🏃', weights:'🏋️', yoga:'🧘', swimming:'🏊',
  cycling:'🚴', home:'🏠', walking:'🚶', sports:'⚽', other:'💪'
};

const AI_API_KEY_PLACEHOLDER = ''; // filled at runtime from Anthropic env

/* ──────────────────────────────────────
   STATE
────────────────────────────────────── */
let state = {
  user: null,
  xp: 0,
  level: 1,
  tasks: [],
  transactions: [],
  goals: [],
  health: { water: 0, sleep: [], meals: [] },
  workouts: [],
  skills: [],
  books: [],
  completedChallenges: [],
  notifs: [],
  chatHistory: [],
  editingTaskId: null,
  selectedMoneyType: 'income',
  breathingInterval: null,
};

/* ──────────────────────────────────────
   PERSISTENCE
────────────────────────────────────── */
function saveState() {
  try {
    localStorage.setItem('lm_state', JSON.stringify(state));
  } catch(e) { console.warn('Save failed', e); }
}

function loadState() {
  try {
    const raw = localStorage.getItem('lm_state');
    if (raw) {
      const saved = JSON.parse(raw);
      state = { ...state, ...saved };
    }
  } catch(e) { console.warn('Load failed', e); }
}

/* ──────────────────────────────────────
   AUTH
────────────────────────────────────── */
document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    document.getElementById(target === 'login' ? 'loginForm' : 'registerForm').classList.add('active');
  });
});

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('authError');
  if (!email || !pass) { err.textContent = 'يرجى ملء جميع الحقول'; return; }
  const users = JSON.parse(localStorage.getItem('lm_users') || '{}');
  if (!users[email] || users[email].pass !== btoa(pass)) {
    err.textContent = 'البريد أو كلمة المرور غير صحيحة';
    return;
  }
  err.textContent = '';
  state.user = users[email];
  const userState = JSON.parse(localStorage.getItem('lm_data_' + email) || 'null');
  if (userState) Object.assign(state, userState);
  localStorage.setItem('lm_current', email);
  launchApp();
}

function handleRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPass').value;
  const err = document.getElementById('authError');
  if (!name || !email || !pass) { err.textContent = 'يرجى ملء جميع الحقول'; return; }
  if (pass.length < 8) { err.textContent = 'كلمة المرور يجب أن تكون 8 أحرف على الأقل'; return; }
  if (!email.includes('@')) { err.textContent = 'بريد إلكتروني غير صالح'; return; }
  const users = JSON.parse(localStorage.getItem('lm_users') || '{}');
  if (users[email]) { err.textContent = 'هذا البريد مسجل مسبقاً'; return; }
  users[email] = { name, email, pass: btoa(pass), avatar: '👑' };
  localStorage.setItem('lm_users', JSON.stringify(users));
  state.user = users[email];
  state.xp = 0; state.level = 1;
  state.tasks = []; state.transactions = []; state.goals = [];
  state.health = { water: 0, sleep: [], meals: [] };
  state.workouts = []; state.skills = []; state.books = [];
  state.completedChallenges = []; state.notifs = []; state.chatHistory = [];
  localStorage.setItem('lm_current', email);
  err.textContent = '';
  launchApp();
  showToast('مرحباً ' + name + '! رحلتك تبدأ الآن 🚀', 'gold');
}

function handleGuestLogin() {
  state.user = { name: 'ضيف', email: 'guest', avatar: '👤' };
  state.xp = 0; state.level = 1;
  state.tasks = []; state.transactions = []; state.goals = [];
  state.health = { water: 0, sleep: [], meals: [] };
  state.workouts = []; state.skills = []; state.books = [];
  state.completedChallenges = []; state.notifs = []; state.chatHistory = [];
  launchApp();
  showToast('دخول سريع! 👋', 'info');
}

function handleLogout() {
  if (state.user && state.user.email !== 'guest') {
    localStorage.setItem('lm_data_' + state.user.email, JSON.stringify(state));
  }
  localStorage.removeItem('lm_current');
  state = { user: null, xp: 0, level: 1, tasks: [], transactions: [], goals: [],
    health: { water: 0, sleep: [], meals: [] }, workouts: [], skills: [], books: [],
    completedChallenges: [], notifs: [], chatHistory: [],
    editingTaskId: null, selectedMoneyType: 'income', breathingInterval: null };
  document.getElementById('appScreen').classList.remove('active');
  document.getElementById('authScreen').classList.add('active');
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPass').value = '';
}

function checkAutoLogin() {
  const current = localStorage.getItem('lm_current');
  if (!current) return;
  const users = JSON.parse(localStorage.getItem('lm_users') || '{}');
  if (!users[current]) return;
  state.user = users[current];
  const userState = JSON.parse(localStorage.getItem('lm_data_' + current) || 'null');
  if (userState) Object.assign(state, userState);
  launchApp();
}

function launchApp() {
  document.getElementById('authScreen').classList.remove('active');
  document.getElementById('appScreen').classList.add('active');
  updateUserUI();
  updateXpUI();
  navigate('dashboard');
  initNotifications();
  startMotivationScheduler();
  refreshDashboard();
}

/* ──────────────────────────────────────
   NAVIGATION
────────────────────────────────────── */
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === page);
  });
  const titles = {
    dashboard: 'لوحة التحكم', tasks: 'المهام والجدول', money: 'تنظيم المال',
    goals: 'الأهداف والمشاريع', health: 'الصحة والرفاهية', fitness: 'الرياضة',
    selfdev: 'تطوير الذات', motivation: 'التحفيز والإلهام', ai: 'المساعد الذكي',
    emergency: 'غرفة الطوارئ',
  };
  document.getElementById('topbarTitle').textContent = titles[page] || '';
  closeSidebar();
  if (page === 'dashboard') refreshDashboard();
  if (page === 'tasks') renderTasks();
  if (page === 'money') renderMoney();
  if (page === 'goals') renderGoals();
  if (page === 'health') renderHealth();
  if (page === 'fitness') renderFitness();
  if (page === 'selfdev') renderSelfDev();
  if (page === 'motivation') renderMotivation();
  if (page === 'emergency') renderEmergency();
}

/* ──────────────────────────────────────
   SIDEBAR
────────────────────────────────────── */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const open = sidebar.classList.toggle('open');
  overlay.classList.toggle('show', open);
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

/* ──────────────────────────────────────
   USER UI
────────────────────────────────────── */
function updateUserUI() {
  if (!state.user) return;
  document.getElementById('sidebarName').textContent = state.user.name;
  document.getElementById('sidebarAvatar').textContent = state.user.avatar || '👑';
}

function updateXpUI() {
  const lvlData = getLevelData();
  document.getElementById('xpDisplay').textContent = state.xp + ' XP';
  document.getElementById('levelDisplay').textContent = state.level;
  document.getElementById('sidebarRank').textContent = lvlData.title;
  const pct = getLevelProgress();
  document.getElementById('sidebarXpFill').style.width = pct + '%';
  document.getElementById('sidebarXpLabel').textContent =
    state.xp + ' / ' + lvlData.xpNext + ' XP';
  document.getElementById('statXP').textContent = state.xp;
  updateJourneyCard();
  persistUser();
}

function getLevelData() {
  return LEVELS.find(l => l.level === state.level) || LEVELS[LEVELS.length - 1];
}

function getLevelProgress() {
  const cur = getLevelData();
  const prev = LEVELS.find(l => l.level === state.level - 1);
  const base = prev ? prev.xpNext : 0;
  return Math.min(100, Math.round(((state.xp - base) / (cur.xpNext - base)) * 100));
}

function gainXP(amount) {
  const prevLevel = state.level;
  state.xp += amount;
  // Check level up
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (state.xp >= LEVELS[i].xpRequired) {
      state.level = LEVELS[i].level;
      break;
    }
  }
  if (state.level > prevLevel) {
    showLevelUp();
  }
  updateXpUI();
  showToast('+' + amount + ' XP ⚡', 'gold');
}

function showLevelUp() {
  const lvl = getLevelData();
  document.getElementById('luLevel').textContent = state.level;
  document.getElementById('luTitle').textContent = lvl.title;
  document.getElementById('luMessage').textContent = 'أحسنت! وصلت للمستوى ' + state.level + '!';
  openModal('levelUpModal');
}

function updateJourneyCard() {
  const lvl = getLevelData();
  const next = LEVELS.find(l => l.level === state.level + 1);
  document.getElementById('jLevel').textContent = state.level;
  document.getElementById('jTitle').textContent = lvl.title;
  document.getElementById('jXpFill').style.width = getLevelProgress() + '%';
  document.getElementById('jXpNums').textContent = state.xp + ' / ' + lvl.xpNext + ' XP للمستوى التالي';
  document.getElementById('jNext').textContent = next ? 'المستوى القادم: ' + next.title : '🏆 لقد وصلت للقمة!';
}

function persistUser() {
  if (!state.user || state.user.email === 'guest') return;
  try {
    localStorage.setItem('lm_data_' + state.user.email, JSON.stringify(state));
  } catch(e){}
}

/* ──────────────────────────────────────
   DASHBOARD
────────────────────────────────────── */
function refreshDashboard() {
  const name = state.user ? state.user.name : 'صديقي';
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'صباح الخير' : hour < 17 ? 'مساء الخير' : 'مساء النور';
  document.getElementById('dashGreeting').textContent = greet + '، ' + name + ' 👋';
  document.getElementById('dashDate').textContent = new Date().toLocaleDateString('ar-SA', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

  // Stats
  document.getElementById('statTasks').textContent = state.tasks.filter(t => t.done).length;
  const totalSavings = state.transactions.filter(t => t.type === 'savings').reduce((s, t) => s + t.amount, 0);
  document.getElementById('statSavings').textContent = formatNum(totalSavings);
  document.getElementById('statGoals').textContent = state.goals.filter(g => g.progress < 100).length;

  // Today tasks
  const today = getTodayStr();
  const todayTasks = state.tasks.filter(t => t.date === today);
  const cont = document.getElementById('todayTasks');
  if (!todayTasks.length) {
    cont.innerHTML = '<div class="empty-hint">لا توجد مهام اليوم — أضف مهمة من قسم المهام!</div>';
  } else {
    cont.innerHTML = todayTasks.map(t => `
      <div style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--bg-secondary);border-radius:8px;font-size:0.85rem;">
        <span>${t.done ? '✅' : '⏳'}</span>
        <span style="${t.done ? 'text-decoration:line-through;opacity:0.5;' : ''}">${t.title}</span>
        ${t.time ? '<span style="color:var(--text-muted);font-size:0.75rem;margin-right:auto;">' + t.time + '</span>' : ''}
      </div>
    `).join('');
  }

  // Money mini
  const income = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const savings = state.transactions.filter(t => t.type === 'savings').reduce((s, t) => s + t.amount, 0);
  document.getElementById('mmIncome').textContent = formatNum(income);
  document.getElementById('mmExpense').textContent = formatNum(expense);
  document.getElementById('mmSave').textContent = formatNum(savings);
  document.getElementById('mmLeft').textContent = formatNum(income - expense - savings);

  // Daily quote
  refreshQuote();
}

function refreshQuote() {
  const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  document.getElementById('dailyQuote').innerHTML =
    '"' + q.text + '"<br><span style="font-size:0.78rem;color:var(--gold);font-style:normal;margin-top:8px;display:block;">— ' + q.author + '</span>';
}

/* ──────────────────────────────────────
   TASKS
────────────────────────────────────── */
function openTaskModal(editId) {
  state.editingTaskId = editId || null;
  document.getElementById('taskModalTitle').textContent = editId ? 'تعديل المهمة' : 'إضافة مهمة جديدة';
  if (editId) {
    const t = state.tasks.find(x => x.id === editId);
    if (t) {
      document.getElementById('taskTitle').value = t.title;
      document.getElementById('taskDesc').value = t.desc || '';
      document.getElementById('taskDate').value = t.date;
      document.getElementById('taskTime').value = t.time || '';
      document.getElementById('taskPriority').value = t.priority;
      document.getElementById('taskCategory').value = t.category;
      document.getElementById('taskNotif').checked = t.notif !== false;
    }
  } else {
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDesc').value = '';
    document.getElementById('taskDate').value = getTodayStr();
    document.getElementById('taskTime').value = '';
    document.getElementById('taskPriority').value = 'medium';
    document.getElementById('taskCategory').value = 'personal';
    document.getElementById('taskNotif').checked = true;
  }
  openModal('taskModal');
}

function saveTask() {
  const title = document.getElementById('taskTitle').value.trim();
  const date  = document.getElementById('taskDate').value;
  if (!title || !date) { showToast('يرجى إدخال العنوان والتاريخ', 'error'); return; }

  const task = {
    id: state.editingTaskId || genId(),
    title,
    desc: document.getElementById('taskDesc').value.trim(),
    date,
    time: document.getElementById('taskTime').value,
    priority: document.getElementById('taskPriority').value,
    category: document.getElementById('taskCategory').value,
    notif: document.getElementById('taskNotif').checked,
    done: false,
    createdAt: Date.now(),
  };

  if (state.editingTaskId) {
    const idx = state.tasks.findIndex(t => t.id === state.editingTaskId);
    if (idx >= 0) { task.done = state.tasks[idx].done; state.tasks[idx] = task; }
  } else {
    state.tasks.unshift(task);
    gainXP(5);
  }

  if (task.notif && task.time && task.date) scheduleTaskReminder(task);

  closeModal('taskModal');
  renderTasks();
  refreshDashboard();
  persistUser();
  showToast(state.editingTaskId ? 'تم تحديث المهمة ✅' : 'تمت إضافة المهمة ✅', 'success');
}

function toggleTask(id) {
  const t = state.tasks.find(x => x.id === id);
  if (!t) return;
  t.done = !t.done;
  if (t.done) gainXP(15);
  renderTasks();
  refreshDashboard();
  persistUser();
  if (t.done) showToast('أحسنت! مهمة مكتملة 🎉', 'success');
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  renderTasks();
  refreshDashboard();
  persistUser();
}

let currentFilter = 'all';
function filterTasks(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderTasks();
}

function renderTasks() {
  const today = getTodayStr();
  let tasks = [...state.tasks];
  if (currentFilter === 'today') tasks = tasks.filter(t => t.date === today);
  else if (currentFilter === 'pending') tasks = tasks.filter(t => !t.done);
  else if (currentFilter === 'done') tasks = tasks.filter(t => t.done);
  else if (currentFilter === 'overdue') tasks = tasks.filter(t => !t.done && t.date < today);

  const cont = document.getElementById('tasksList');
  if (!tasks.length) {
    cont.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div><p>لا توجد مهام</p><p class="empty-sub">أضف مهمة جديدة الآن!</p></div>`;
    return;
  }

  tasks.sort((a, b) => {
    const prioOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    return (prioOrder[a.priority] || 2) - (prioOrder[b.priority] || 2);
  });

  cont.innerHTML = tasks.map(t => {
    const overdue = !t.done && t.date < today;
    return `
      <div class="task-item ${t.done ? 'done' : ''} ${overdue ? 'overdue' : ''} ${t.priority === 'urgent' ? 'urgent' : ''}">
        <div class="task-check ${t.done ? 'checked' : ''}" onclick="toggleTask('${t.id}')"></div>
        <div class="task-body">
          <div class="task-title">${escHtml(t.title)}</div>
          ${t.desc ? '<div class="task-desc">' + escHtml(t.desc) + '</div>' : ''}
          <div class="task-meta">
            <span class="task-tag ${t.priority}">${priLabel(t.priority)}</span>
            <span class="task-tag">${catLabel(t.category)}</span>
            ${t.time ? '<span class="task-time">🕐 ' + t.time + '</span>' : ''}
            <span class="task-time">📅 ${formatDate(t.date)}</span>
            ${overdue ? '<span class="task-tag" style="background:rgba(240,80,80,0.15);color:var(--red);">⚠️ متأخرة</span>' : ''}
          </div>
        </div>
        <div class="task-actions">
          <button class="task-del" onclick="openTaskModal('${t.id}')">✏️</button>
          <button class="task-del" onclick="deleteTask('${t.id}')">🗑️</button>
        </div>
      </div>
    `;
  }).join('');
}

/* ──────────────────────────────────────
   MONEY
────────────────────────────────────── */
function openMoneyModal() {
  document.getElementById('moneyAmount').value = '';
  document.getElementById('moneyDesc').value = '';
  document.getElementById('moneyDate').value = getTodayStr();
  selectMoneyType('income', document.querySelector('.mtype-btn[data-type="income"]'));
  openModal('moneyModal');
}

function selectMoneyType(type, btn) {
  state.selectedMoneyType = type;
  document.querySelectorAll('.mtype-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function saveMoney() {
  const amount = parseFloat(document.getElementById('moneyAmount').value);
  const desc = document.getElementById('moneyDesc').value.trim();
  if (!amount || amount <= 0 || !desc) { showToast('يرجى إدخال المبلغ والوصف', 'error'); return; }

  const tr = {
    id: genId(),
    type: state.selectedMoneyType,
    amount,
    desc,
    category: document.getElementById('moneyCategory').value,
    date: document.getElementById('moneyDate').value,
    createdAt: Date.now(),
  };

  state.transactions.unshift(tr);
  gainXP(8);
  closeModal('moneyModal');
  renderMoney();
  refreshDashboard();
  persistUser();
  showToast('تمت إضافة المعاملة ✅', 'success');
}

function deleteTransaction(id) {
  state.transactions = state.transactions.filter(t => t.id !== id);
  renderMoney();
  refreshDashboard();
  persistUser();
}

function renderMoney() {
  const income   = sum(state.transactions, t => t.type === 'income');
  const expense  = sum(state.transactions, t => t.type === 'expense');
  const savings  = sum(state.transactions, t => t.type === 'savings');
  const invest   = sum(state.transactions, t => t.type === 'invest');
  const emergency= sum(state.transactions, t => t.type === 'emergency');
  const balance  = income - expense - savings - invest - emergency;

  document.getElementById('totalIncome').textContent  = formatNum(income);
  document.getElementById('totalExpense').textContent = formatNum(expense);
  document.getElementById('totalBalance').textContent = formatNum(balance);
  document.getElementById('totalBalance').style.color = balance >= 0 ? 'var(--gold)' : 'var(--red)';

  // Buckets
  const total = income || 1;
  const buckets = [
    { key: 'savings',  val: savings,   fillId: 'bSavingsFill',  amtId: 'bSavings' },
    { key: 'invest',   val: invest,    fillId: 'bInvestFill',   amtId: 'bInvest' },
    { key: 'essential',val: expense,   fillId: 'bEssentialFill',amtId: 'bEssential' },
    { key: 'emergency',val: emergency, fillId: 'bEmergencyFill',amtId: 'bEmergency' },
    { key: 'entertainment', val: 0,    fillId: 'bEntertainFill',amtId: 'bEntertain' },
  ];
  buckets.forEach(b => {
    document.getElementById(b.amtId).textContent = formatNum(b.val);
    document.getElementById(b.fillId).style.width = Math.min(100, (b.val / total * 100)).toFixed(1) + '%';
  });

  // Transactions list
  const cont = document.getElementById('transactionsList');
  if (!state.transactions.length) {
    cont.innerHTML = `<div class="empty-state"><div class="empty-icon">💳</div><p>لا توجد معاملات بعد</p></div>`;
    return;
  }

  const typeIcons = { income:'💵', expense:'🔻', savings:'🏦', invest:'📈', emergency:'🆘' };
  const typeLabels= { income:'دخل', expense:'مصروف', savings:'مدخرات', invest:'استثمار', emergency:'طوارئ' };
  cont.innerHTML = state.transactions.slice(0, 50).map(t => `
    <div class="transaction-item">
      <div class="tr-icon ${t.type}">${typeIcons[t.type] || '💳'}</div>
      <div class="tr-info">
        <div class="tr-desc">${escHtml(t.desc)}</div>
        <div class="tr-date">${typeLabels[t.type]} • ${formatDate(t.date)}</div>
      </div>
      <div class="tr-amount ${t.type}">${t.type === 'expense' ? '-' : '+'}${formatNum(t.amount)}</div>
      <button class="tr-del" onclick="deleteTransaction('${t.id}')">🗑️</button>
    </div>
  `).join('');
}

/* ──────────────────────────────────────
   GOALS
────────────────────────────────────── */
function openGoalModal() {
  document.getElementById('goalTitle').value = '';
  document.getElementById('goalDesc').value = '';
  document.getElementById('goalDeadline').value = '';
  document.getElementById('goalProgress').value = 0;
  document.getElementById('goalProgressLabel').textContent = '0';
  openModal('goalModal');
}

function saveGoal() {
  const title = document.getElementById('goalTitle').value.trim();
  if (!title) { showToast('يرجى إدخال عنوان الهدف', 'error'); return; }
  const goal = {
    id: genId(),
    title,
    desc: document.getElementById('goalDesc').value.trim(),
    category: document.getElementById('goalCategory').value,
    deadline: document.getElementById('goalDeadline').value,
    progress: parseInt(document.getElementById('goalProgress').value) || 0,
    createdAt: Date.now(),
  };
  state.goals.unshift(goal);
  gainXP(20);
  closeModal('goalModal');
  renderGoals();
  persistUser();
  showToast('تمت إضافة الهدف 🎯', 'success');
}

function updateGoalProgress(id) {
  const goal = state.goals.find(g => g.id === id);
  if (!goal) return;
  const newProg = prompt('أدخل نسبة الإنجاز الجديدة (0-100):', goal.progress);
  if (newProg === null) return;
  const val = Math.min(100, Math.max(0, parseInt(newProg) || 0));
  if (val > goal.progress) gainXP(Math.round((val - goal.progress) / 5));
  goal.progress = val;
  if (val === 100) { showToast('🏆 أنجزت هدفك! رائع!', 'gold'); gainXP(50); }
  renderGoals();
  persistUser();
}

function deleteGoal(id) {
  state.goals = state.goals.filter(g => g.id !== id);
  renderGoals();
  persistUser();
}

function renderGoals() {
  const cont = document.getElementById('goalsList');
  if (!state.goals.length) {
    cont.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🎯</div><p>لا توجد أهداف بعد</p><p class="empty-sub">حدد هدفك الأول الآن!</p></div>`;
    return;
  }
  const catIcons = { financial:'💰', career:'💼', health:'🏥', education:'📚', personal:'👤', project:'🚀' };
  cont.innerHTML = state.goals.map(g => `
    <div class="goal-item">
      <div class="goal-header">
        <div class="goal-icon">${catIcons[g.category] || '🎯'}</div>
        <button class="goal-del" onclick="deleteGoal('${g.id}')">🗑️</button>
      </div>
      <div class="goal-title">${escHtml(g.title)}</div>
      ${g.desc ? '<div class="goal-desc">' + escHtml(g.desc) + '</div>' : ''}
      ${g.deadline ? '<div class="goal-deadline">📅 الموعد النهائي: ' + formatDate(g.deadline) + '</div>' : ''}
      <div class="goal-progress-bar">
        <div class="goal-progress-fill" style="width:${g.progress}%"></div>
      </div>
      <div class="goal-progress-nums">
        <span>${g.progress}% منجز</span>
        ${g.progress === 100 ? '<span style="color:var(--gold)">✅ مكتمل!</span>' : '<span>' + (100 - g.progress) + '% متبقي</span>'}
      </div>
      <button class="goal-update-btn" onclick="updateGoalProgress('${g.id}')">تحديث التقدم</button>
    </div>
  `).join('');
}

/* ──────────────────────────────────────
   HEALTH
────────────────────────────────────── */
function renderHealth() {
  renderWaterGlasses();
  document.getElementById('waterCurrent').textContent = state.health.water;
  renderSleepHistory();
  renderMealsList();
  updateHealthStats();
}

function renderWaterGlasses() {
  const target = parseInt(document.getElementById('waterTarget').value) || 8;
  const cont = document.getElementById('waterGlasses');
  let html = '';
  for (let i = 0; i < target; i++) {
    html += `<div class="water-glass ${i < state.health.water ? 'filled' : ''}" onclick="addWater()"></div>`;
  }
  cont.innerHTML = html;
}

function addWater() {
  const target = parseInt(document.getElementById('waterTarget').value) || 8;
  if (state.health.water < target) {
    state.health.water++;
    document.getElementById('waterCurrent').textContent = state.health.water;
    renderWaterGlasses();
    if (state.health.water === target) {
      gainXP(10);
      showToast('🎉 أتممت هدف الماء اليوم!', 'success');
    }
    persistUser();
  }
}

function resetWater() {
  state.health.water = 0;
  document.getElementById('waterCurrent').textContent = 0;
  renderWaterGlasses();
  persistUser();
}

function logSleep() {
  const hours = parseFloat(document.getElementById('sleepHours').value);
  if (!hours || hours <= 0) return;
  const today = getTodayStr();
  const existing = state.health.sleep.findIndex(s => s.date === today);
  if (existing >= 0) {
    state.health.sleep[existing].hours = hours;
  } else {
    state.health.sleep.push({ date: today, hours });
  }
  if (state.health.sleep.length > 14) state.health.sleep.shift();
  if (hours >= 7 && hours <= 9) gainXP(10);
  renderSleepHistory();
  updateHealthStats();
  persistUser();
  showToast('تم تسجيل النوم ✅', 'success');
}

function renderSleepHistory() {
  const cont = document.getElementById('sleepHistory');
  if (!state.health.sleep.length) { cont.innerHTML = '<span style="color:var(--text-muted);font-size:0.8rem;">لا يوجد سجل نوم</span>'; return; }
  const days = ['أحد','اثن','ثلا','أرب','خمس','جمع','سبت'];
  cont.innerHTML = state.health.sleep.slice(-7).map(s => {
    const d = new Date(s.date);
    const pct = Math.min(100, (s.hours / 10) * 100);
    return `
      <div class="sleep-bar">
        <div class="sb-hours">${s.hours}س</div>
        <div class="sb-bar-wrap">
          <div class="sb-fill" style="height:${pct}%;background:${s.hours < 6 ? 'var(--red)' : s.hours > 9 ? 'var(--gold)' : 'var(--purple)'}"></div>
        </div>
        <div class="sb-label">${days[d.getDay()]}</div>
      </div>`;
  }).join('');
}

function addMeal() {
  const name = document.getElementById('mealInput').value.trim();
  const type = document.getElementById('mealType').value;
  if (!name) return;
  state.health.meals.push({ id: genId(), name, type, date: getTodayStr() });
  document.getElementById('mealInput').value = '';
  renderMealsList();
  gainXP(5);
  persistUser();
}

function renderMealsList() {
  const today = getTodayStr();
  const todayMeals = state.health.meals.filter(m => m.date === today);
  const cont = document.getElementById('mealsList');
  if (!todayMeals.length) { cont.innerHTML = '<span style="color:var(--text-muted);font-size:0.82rem;">لا توجد وجبات مسجلة اليوم</span>'; return; }
  const typeLabels = { breakfast:'إفطار', lunch:'غداء', dinner:'عشاء', snack:'خفيفة' };
  cont.innerHTML = todayMeals.map(m => `
    <div class="meal-item">
      <span class="meal-type-badge ${m.type}">${typeLabels[m.type]}</span>
      <span>${escHtml(m.name)}</span>
      <button onclick="deleteMeal('${m.id}')" style="background:none;border:none;color:var(--text-muted);cursor:pointer;margin-right:auto;">🗑️</button>
    </div>
  `).join('');
}

function deleteMeal(id) {
  state.health.meals = state.health.meals.filter(m => m.id !== id);
  renderMealsList();
  persistUser();
}

function updateHealthStats() {
  const last7 = state.health.sleep.slice(-7);
  const avgSleep = last7.length ? (last7.reduce((s, x) => s + x.hours, 0) / last7.length).toFixed(1) : '—';
  document.getElementById('avgSleep').textContent = avgSleep !== '—' ? avgSleep + ' ساعة' : '—';
  document.getElementById('avgWater').textContent = state.health.water + ' أكواب';
  const streak = calcHealthStreak();
  document.getElementById('healthStreak').textContent = streak + ' يوم';
}

function calcHealthStreak() {
  let streak = 0;
  const today = getTodayStr();
  for (let i = 0; i < 30; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    const sleep = state.health.sleep.find(s => s.date === ds);
    if (sleep && sleep.hours >= 6) streak++;
    else if (ds !== today) break;
  }
  return streak;
}

/* ──────────────────────────────────────
   FITNESS
────────────────────────────────────── */
function openWorkoutModal() {
  document.getElementById('workoutType').value = 'cardio';
  document.getElementById('workoutDuration').value = '';
  document.getElementById('workoutCalories').value = '';
  document.getElementById('workoutNotes').value = '';
  openModal('workoutModal');
}

function saveWorkout() {
  const duration = parseInt(document.getElementById('workoutDuration').value);
  if (!duration || duration <= 0) { showToast('يرجى إدخال مدة التمرين', 'error'); return; }
  const w = {
    id: genId(),
    type: document.getElementById('workoutType').value,
    duration,
    calories: parseInt(document.getElementById('workoutCalories').value) || 0,
    notes: document.getElementById('workoutNotes').value.trim(),
    date: getTodayStr(),
    createdAt: Date.now(),
  };
  state.workouts.unshift(w);
  gainXP(20);
  closeModal('workoutModal');
  renderFitness();
  persistUser();
  showToast('تمرين مسجل 💪 +20 XP', 'success');
}

function deleteWorkout(id) {
  state.workouts = state.workouts.filter(w => w.id !== id);
  renderFitness();
  persistUser();
}

function renderFitness() {
  const today = getTodayStr();
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
  const weekStr = weekAgo.toISOString().split('T')[0];

  document.getElementById('fitTotal').textContent = state.workouts.length;
  document.getElementById('fitWeek').textContent = state.workouts.filter(w => w.date >= weekStr).length;
  document.getElementById('fitStreak').textContent = calcFitnessStreak();

  const cont = document.getElementById('workoutList');
  if (!state.workouts.length) {
    cont.innerHTML = `<div class="empty-state"><div class="empty-icon">💪</div><p>لا توجد تمارين مسجلة بعد</p><p class="empty-sub">جسدك يستحق الاهتمام — ابدأ الآن!</p></div>`;
  } else {
    const typeNames = { cardio:'كارديو', weights:'أثقال', yoga:'يوغا', swimming:'سباحة', cycling:'دراجة', home:'منزلي', walking:'مشي', sports:'رياضة', other:'أخرى' };
    cont.innerHTML = state.workouts.slice(0, 20).map(w => `
      <div class="workout-item">
        <div class="workout-emoji">${WORKOUT_EMOJIS[w.type] || '💪'}</div>
        <div class="workout-info">
          <div class="workout-type">${typeNames[w.type] || w.type}</div>
          <div class="workout-details">⏱ ${w.duration} دقيقة ${w.calories ? '• 🔥 ' + w.calories + ' سعرة' : ''} ${w.notes ? '• ' + escHtml(w.notes) : ''}</div>
          <div class="workout-details" style="color:var(--text-muted);">📅 ${formatDate(w.date)}</div>
        </div>
        <button class="workout-del" onclick="deleteWorkout('${w.id}')">🗑️</button>
      </div>
    `).join('');
  }

  // Tip
  document.getElementById('fitTipText').textContent = FITNESS_TIPS[Math.floor(Math.random() * FITNESS_TIPS.length)];
}

function calcFitnessStreak() {
  let streak = 0;
  const today = getTodayStr();
  for (let i = 0; i < 60; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    if (state.workouts.some(w => w.date === ds)) streak++;
    else if (ds !== today) break;
  }
  return streak;
}

/* ──────────────────────────────────────
   SELF DEV
────────────────────────────────────── */
function openSkillModal() {
  document.getElementById('skillName').value = '';
  document.getElementById('skillCat').value = 'pro';
  document.getElementById('skillLevel').value = '1';
  openModal('skillModal');
}

function saveSkill() {
  const name = document.getElementById('skillName').value.trim();
  if (!name) { showToast('يرجى إدخال اسم المهارة', 'error'); return; }
  state.skills.push({
    id: genId(),
    name,
    cat: document.getElementById('skillCat').value,
    level: parseInt(document.getElementById('skillLevel').value),
  });
  gainXP(15);
  closeModal('skillModal');
  renderSelfDev();
  persistUser();
  showToast('تمت إضافة المهارة 🧠', 'success');
}

function deleteSkill(id) {
  state.skills = state.skills.filter(s => s.id !== id);
  renderSelfDev();
  persistUser();
}

function addBook() {
  const title = document.getElementById('bookInput').value.trim();
  if (!title) return;
  state.books.push({ id: genId(), title, read: false });
  document.getElementById('bookInput').value = '';
  renderBooksList();
  gainXP(5);
  persistUser();
}

function toggleBook(id) {
  const b = state.books.find(x => x.id === id);
  if (!b) return;
  b.read = !b.read;
  if (b.read) gainXP(25);
  renderBooksList();
  persistUser();
}

function deleteBook(id) {
  state.books = state.books.filter(b => b.id !== id);
  renderBooksList();
  persistUser();
}

function renderSelfDev() {
  const catMap = { pro: 'skillsPro', soft: 'skillsSoft', tech: 'skillsTech' };
  Object.values(catMap).forEach(id => { document.getElementById(id).innerHTML = ''; });

  if (!state.skills.length) {
    Object.values(catMap).forEach(id => {
      document.getElementById(id).innerHTML = '<span style="color:var(--text-muted);font-size:0.8rem;">لا توجد مهارات بعد</span>';
    });
  } else {
    state.skills.forEach(s => {
      const contId = catMap[s.cat] || 'skillsPro';
      const dots = Array(4).fill(0).map((_, i) => `<div class="skill-dot ${i < s.level ? 'filled' : ''}"></div>`).join('');
      const el = document.createElement('div');
      el.className = 'skill-item';
      el.innerHTML = `<span class="skill-name">${escHtml(s.name)}</span><div class="skill-level-dots">${dots}</div><button class="skill-del" onclick="deleteSkill('${s.id}')">✕</button>`;
      document.getElementById(contId).appendChild(el);
    });
  }
  renderBooksList();
}

function renderBooksList() {
  const cont = document.getElementById('booksList');
  if (!state.books.length) { cont.innerHTML = '<span style="color:var(--text-muted);font-size:0.82rem;">لا توجد كتب في القائمة بعد</span>'; return; }
  cont.innerHTML = state.books.map(b => `
    <div class="book-item">
      <div class="book-check ${b.read ? 'read' : ''}" onclick="toggleBook('${b.id}')">${b.read ? '✓' : ''}</div>
      <span class="book-title ${b.read ? 'read' : ''}">${escHtml(b.title)}</span>
      <button class="book-del" onclick="deleteBook('${b.id}')">🗑️</button>
    </div>
  `).join('');
}

/* ──────────────────────────────────────
   MOTIVATION
────────────────────────────────────── */
let quotesShown = 0;

function renderMotivation() {
  loadMoreQuotes(true);
  renderStories();
  renderChallenges();
}

function loadMoreQuotes(reset) {
  const cont = document.getElementById('quotesGrid');
  if (reset) { cont.innerHTML = ''; quotesShown = 0; }
  const batch = [...QUOTES].sort(() => Math.random() - 0.5).slice(0, 6);
  batch.forEach(q => {
    const card = document.createElement('div');
    card.className = 'quote-card';
    card.innerHTML = `
      <div class="quote-text">${escHtml(q.text)}</div>
      <div class="quote-author">— ${escHtml(q.author)}</div>
      <span class="quote-type ${q.type === 'motivate' ? 'qt-motivate' : q.type === 'angry' ? 'qt-angry' : 'qt-sad'}">
        ${q.type === 'motivate' ? '⚡ تحفيز' : q.type === 'angry' ? '🔥 صريح' : '💙 دعم'}
      </span>`;
    cont.appendChild(card);
  });
}

function renderStories() {
  const cont = document.getElementById('storiesList');
  cont.innerHTML = STORIES.map(s => `
    <div class="story-card">
      <div class="story-emoji">${s.emoji}</div>
      <div class="story-title">${escHtml(s.title)}</div>
      <div class="story-text">${escHtml(s.text)}</div>
    </div>
  `).join('');
}

function renderChallenges() {
  const cont = document.getElementById('challengesList');
  cont.innerHTML = CHALLENGES.map(c => {
    const done = state.completedChallenges.includes(c.id);
    return `
      <div class="challenge-item ${done ? 'done' : ''}" onclick="toggleChallenge('${c.id}')">
        <div class="ch-check ${done ? 'done' : ''}">${done ? '✓' : ''}</div>
        <div class="ch-info">
          <div class="ch-title">${escHtml(c.title)}</div>
          <div class="ch-xp">+${c.xp} XP</div>
        </div>
      </div>
    `;
  }).join('');
}

function toggleChallenge(id) {
  const c = CHALLENGES.find(x => x.id === id);
  if (!c) return;
  if (state.completedChallenges.includes(id)) {
    state.completedChallenges = state.completedChallenges.filter(x => x !== id);
  } else {
    state.completedChallenges.push(id);
    gainXP(c.xp);
    showToast('تحدي مكتمل! +' + c.xp + ' XP ⚡', 'gold');
  }
  renderChallenges();
  persistUser();
}

function switchMotivTab(tab, btn) {
  document.querySelectorAll('.m-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.m-tab-content').forEach(t => t.classList.remove('active'));
  document.getElementById('mt-' + tab).classList.add('active');
}

/* ──────────────────────────────────────
   AI ASSISTANT
────────────────────────────────────── */
async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  appendChatMsg(text, 'user');

  // Build system context
  const userName = state.user ? state.user.name : 'صديقي';
  const systemPrompt = `أنت مساعد ذكي احترافي في تطبيق LifeMaster. 
اسمك "ماستر". تتحدث العربية بطلاقة وبأسلوب ودود ومحفز.
المستخدم اسمه: ${userName}، المستوى: ${state.level}، XP: ${state.xp}.
لديه ${state.tasks.filter(t=>!t.done).length} مهمة معلقة و${state.goals.length} هدف.
أجب على أي سؤال بشكل احترافي. ساعد في تنظيم الوقت والمال والصحة والرياضة وتطوير الذات.
كن محفزاً وعملياً. الردود بالعربية فقط. لا تكن طويلاً أكثر من اللازم.`;

  // Show typing
  const typingId = 'typing_' + Date.now();
  appendTypingIndicator(typingId);

  try {
    state.chatHistory.push({ role: 'user', content: text });
    if (state.chatHistory.length > 20) state.chatHistory = state.chatHistory.slice(-20);

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: systemPrompt,
        messages: state.chatHistory,
      }),
    });

    const data = await response.json();
    removeTypingIndicator(typingId);

    if (data.content && data.content[0]) {
      const reply = data.content[0].text;
      state.chatHistory.push({ role: 'assistant', content: reply });
      appendChatMsg(reply, 'bot');
    } else {
      appendChatMsg('عذراً، حدث خطأ ما. حاول مرة أخرى.', 'bot');
    }
  } catch (err) {
    removeTypingIndicator(typingId);
    appendChatMsg('عذراً، لا يمكن الاتصال بالمساعد الآن. تأكد من الاتصال بالإنترنت.', 'bot');
  }
  persistUser();
}

function sendQuick(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function appendChatMsg(text, role) {
  const cont = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg ' + role;
  div.innerHTML = `<div class="msg-bubble">${text.replace(/\n/g, '<br>')}</div>`;
  cont.appendChild(div);
  cont.scrollTop = cont.scrollHeight;
}

function appendTypingIndicator(id) {
  const cont = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot typing-indicator';
  div.id = id;
  div.innerHTML = `<div class="msg-bubble"><div class="dot-typing"><span></span><span></span><span></span></div></div>`;
  cont.appendChild(div);
  cont.scrollTop = cont.scrollHeight;
}

function removeTypingIndicator(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

/* ──────────────────────────────────────
   EMERGENCY ROOM
────────────────────────────────────── */
function renderEmergency() {
  document.getElementById('emResponse').classList.remove('show');
  document.getElementById('emExerciseArea').classList.remove('show');
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
}

function selectMood(mood, label) {
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  const resp = MOOD_RESPONSES[mood];
  if (!resp) return;
  const cont = document.getElementById('emResponse');
  cont.innerHTML = `<strong style="color:var(--gold);font-size:1rem;">${resp.title}</strong><br><br>${resp.text.replace(/\n/g, '<br>')}`;
  cont.classList.add('show');
}

function startBreathing() {
  openModal('breathingModal');
  const circle = document.getElementById('breathCircle');
  const text = document.getElementById('breathText');
  const instruction = document.getElementById('breathInstruction');
  const cycleEl = document.getElementById('breathCycle');
  let cycle = 0;
  let phase = 0;
  const phases = [
    { label: 'شهيق...', dur: 4000, cls: 'inhale', inst: 'تنفس ببطء من الأنف' },
    { label: 'احبس...', dur: 4000, cls: '', inst: 'احبس نفسك بهدوء' },
    { label: 'زفير...', dur: 6000, cls: 'exhale', inst: 'أخرج الهواء ببطء من الفم' },
    { label: 'راحة...', dur: 2000, cls: '', inst: 'استعد للدورة التالية' },
  ];

  function runPhase() {
    if (phase === 0) { cycle++; cycleEl.textContent = cycle; }
    const p = phases[phase];
    circle.className = 'breath-circle ' + p.cls;
    text.textContent = p.label;
    instruction.textContent = p.inst;
    phase = (phase + 1) % phases.length;
    if (cycle < 4 || phase !== 0) {
      state.breathingInterval = setTimeout(runPhase, p.dur);
    } else {
      text.textContent = 'أحسنت! 🌟';
      instruction.textContent = 'انتهى التمرين. تنفسك أفضل الآن.';
      gainXP(10);
    }
  }
  setTimeout(runPhase, 1500);
}

function stopBreathing() {
  clearTimeout(state.breathingInterval);
  state.breathingInterval = null;
}

function startGrounding() {
  const area = document.getElementById('emExerciseArea');
  area.innerHTML = `
    <h3 style="margin-bottom:14px;">🌱 تقنية التأريض 5-4-3-2-1</h3>
    <div style="display:flex;flex-direction:column;gap:12px;font-size:0.9rem;line-height:1.7;">
      <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;border-right:3px solid var(--green);">
        <strong>5 أشياء تراها:</strong> انظر حولك وسمِّ 5 أشياء مختلفة تقع عليها عيناك الآن.
      </div>
      <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;border-right:3px solid var(--blue);">
        <strong>4 أشياء تلمسها:</strong> الأرض تحت قدميك، الكرسي، ملابسك، الهاتف — ماذا تحس؟
      </div>
      <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;border-right:3px solid var(--gold);">
        <strong>3 أشياء تسمعها:</strong> اغمض عينيك وركز على 3 أصوات من حولك.
      </div>
      <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;border-right:3px solid var(--purple);">
        <strong>2 أشياء تشمّها:</strong> هواء الغرفة، طعام قريب، عطر — ماذا تشم؟
      </div>
      <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;border-right:3px solid var(--orange);">
        <strong>1 شيء تتذوقه:</strong> لاحظ الطعم في فمك الآن.
      </div>
      <p style="color:var(--text-secondary);font-size:0.85rem;margin-top:8px;">أنت في الحاضر. أنت بأمان. 💙</p>
    </div>`;
  area.classList.add('show');
  gainXP(5);
}

function showAffirmations() {
  const area = document.getElementById('emExerciseArea');
  const shuffled = [...AFFIRMATIONS].sort(() => Math.random() - 0.5);
  area.innerHTML = `
    <h3 style="margin-bottom:14px;">💎 تأكيدات إيجابية</h3>
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${shuffled.map(a => `
        <div style="padding:12px 16px;background:linear-gradient(135deg,rgba(240,192,64,0.08),rgba(224,120,32,0.05));
          border:1px solid rgba(240,192,64,0.2);border-radius:10px;font-size:0.9rem;color:var(--text-primary);">
          ✨ ${escHtml(a)}
        </div>`).join('')}
    </div>
    <p style="color:var(--text-secondary);font-size:0.82rem;margin-top:14px;">كرر كل جملة بصوت عالٍ 3 مرات وصدّقها بقلبك.</p>`;
  area.classList.add('show');
  gainXP(5);
}

function showSOS() {
  const area = document.getElementById('emExerciseArea');
  area.innerHTML = `
    <h3 style="margin-bottom:14px;color:var(--red);">🆘 تحتاج مساعدة فورية؟</h3>
    <div style="font-size:0.9rem;line-height:1.9;color:var(--text-secondary);">
      <p>إذا كنت في أزمة نفسية حادة، يرجى التواصل مع:</p>
      <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
        <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;">👨‍⚕️ طبيب أو مرشد نفسي متخصص</div>
        <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;">👪 أحد أفراد عائلتك أو صديق مقرب</div>
        <div style="padding:12px;background:var(--bg-secondary);border-radius:10px;">🏥 أقرب مركز صحي أو طوارئ</div>
      </div>
      <p style="margin-top:14px;color:var(--gold);">أنت لست وحدك. طلب المساعدة شجاعة وليس ضعفاً. 💙</p>
    </div>`;
  area.classList.add('show');
}

/* ──────────────────────────────────────
   NOTIFICATIONS & REMINDERS
────────────────────────────────────── */
function initNotifications() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
  // Check overdue tasks
  checkTaskAlerts();
  setInterval(checkTaskAlerts, 60000); // every minute
}

function checkTaskAlerts() {
  const now = new Date();
  const todayStr = getTodayStr();
  const nowTime = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');

  state.tasks.forEach(task => {
    if (task.done || !task.notif || !task.time || task.date !== todayStr) return;
    if (task.time === nowTime) sendPushNotification('⏰ تذكير مهمة', task.title);

    // 5 min after
    const d5 = new Date(task.date + 'T' + task.time);
    d5.setMinutes(d5.getMinutes() + 5);
    const t5 = d5.getHours().toString().padStart(2,'0') + ':' + d5.getMinutes().toString().padStart(2,'0');
    if (t5 === nowTime && !task.done) sendPushNotification('⚠️ لم تستجب بعد!', 'مهمة "' + task.title + '" تنتظرك');

    // 30 min after
    const d30 = new Date(task.date + 'T' + task.time);
    d30.setMinutes(d30.getMinutes() + 30);
    const t30 = d30.getHours().toString().padStart(2,'0') + ':' + d30.getMinutes().toString().padStart(2,'0');
    if (t30 === nowTime && !task.done) sendPushNotification('🚨 تنبيه مهم', 'مرت 30 دقيقة على موعد "' + task.title + '"');

    // 60 min after
    const d60 = new Date(task.date + 'T' + task.time);
    d60.setMinutes(d60.getMinutes() + 60);
    const t60 = d60.getHours().toString().padStart(2,'0') + ':' + d60.getMinutes().toString().padStart(2,'0');
    if (t60 === nowTime && !task.done) sendPushNotification('🔴 ساعة كاملة!', '"' + task.title + '" لم تُنجز بعد. هل كل شيء بخير؟');
  });
}

function scheduleTaskReminder(task) {
  if (!task.time || !task.date) return;
  addNotif('📋 مهمة جديدة', 'تم إضافة "' + task.title + '" بتاريخ ' + formatDate(task.date) + ' الساعة ' + task.time, 'info');
  sendPushNotification('✅ مهمة جديدة', task.title + ' — الساعة ' + task.time);
}

function sendPushNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification(title, { body, icon: '⬡', tag: 'lifemaster' }); } catch(e){}
  }
  addNotif(title, body);
}

function addNotif(title, body, type = 'info') {
  state.notifs.unshift({ id: genId(), title, body, type, time: new Date().toLocaleTimeString('ar-SA') });
  if (state.notifs.length > 50) state.notifs.pop();
  updateNotifDot();
  renderNotifList();
}

function updateNotifDot() {
  document.getElementById('notifDot').classList.toggle('show', state.notifs.length > 0);
}

function renderNotifList() {
  const cont = document.getElementById('notifList');
  if (!state.notifs.length) { cont.innerHTML = '<div class="notif-empty">لا توجد إشعارات</div>'; return; }
  cont.innerHTML = state.notifs.slice(0, 20).map(n => `
    <div class="notif-item ${n.type}">
      <strong>${escHtml(n.title)}</strong>
      <div style="font-size:0.8rem;margin-top:4px;color:var(--text-secondary);">${escHtml(n.body)}</div>
      <div style="font-size:0.7rem;color:var(--text-muted);margin-top:4px;">${n.time}</div>
    </div>
  `).join('');
}

function clearNotifs() {
  state.notifs = [];
  updateNotifDot();
  renderNotifList();
  persistUser();
}

function toggleNotifPanel() {
  document.getElementById('notifPanel').classList.toggle('open');
}

document.addEventListener('click', e => {
  const panel = document.getElementById('notifPanel');
  const btn = document.getElementById('notifBtn');
  if (panel && !panel.contains(e.target) && !btn.contains(e.target)) {
    panel.classList.remove('open');
  }
});

/* ──────────────────────────────────────
   MOTIVATION SCHEDULER
────────────────────────────────────── */
function startMotivationScheduler() {
  setInterval(() => {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();

    const scheduledMessages = [
      { h: 7, m: 0, msg: getMotivMsg('morning') },
      { h: 12, m: 0, msg: getMotivMsg('noon') },
      { h: 18, m: 0, msg: getMotivMsg('evening') },
      { h: 21, m: 30, msg: getMotivMsg('night') },
    ];

    scheduledMessages.forEach(s => {
      if (s.h === h && s.m === m) sendPushNotification('LifeMaster 💫', s.msg);
    });
  }, 60000);
}

function getMotivMsg(time) {
  const msgs = {
    morning: [
      'صباح جديد، فرصة جديدة! لا تضيع يومك. ☀️',
      'الناجحون يبدأون يومهم قبل الساعة 8. أنت أحد منهم! 🚀',
      'كم مهمة ستنجز اليوم؟ ابدأ بالأصعب أولاً!',
    ],
    noon: [
      'نصف اليوم مضى. هل أنجزت ما خططت له؟ 📋',
      'وقت الغداء فرصة للإعادة شحن الطاقة. استرح ثم عد بقوة!',
      'راجع مهامك الآن. لا تدع المساء يفاجئك! ⏰',
    ],
    evening: [
      'المساء وقت المراجعة والتخطيط. ماذا أنجزت اليوم؟ 📊',
      'كل مهمة أنجزتها اليوم هي خطوة نحو هدفك الكبير. 🎯',
      'كيف كان يومك مالياً؟ هل سجّلت مصاريفك؟ 💰',
    ],
    night: [
      'قبل النوم: سجّل 3 أشياء جيدة حدثت اليوم. 🌙',
      'النوم الجيد استثمار في الغد. أغلق هاتفك وارتح. 😴',
      'من يخطط لغده الليلة، يملك يده غداً. هل خططت؟ 📅',
    ],
  };
  const arr = msgs[time];
  return arr[Math.floor(Math.random() * arr.length)];
}

/* ──────────────────────────────────────
   MODALS
────────────────────────────────────── */
function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

/* ──────────────────────────────────────
   TOAST
────────────────────────────────────── */
let toastTimeout;
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

/* ──────────────────────────────────────
   HELPERS
────────────────────────────────────── */
function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }
function getTodayStr() { return new Date().toISOString().split('T')[0]; }
function formatDate(str) {
  if (!str) return '';
  try {
    return new Date(str + 'T00:00:00').toLocaleDateString('ar-SA', { month: 'short', day: 'numeric' });
  } catch(e) { return str; }
}
function formatNum(n) {
  if (isNaN(n)) return '0';
  return new Intl.NumberFormat('ar-SA', { maximumFractionDigits: 2 }).format(n);
}
function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function sum(arr, filterFn) { return arr.filter(filterFn).reduce((s, t) => s + t.amount, 0); }

function priLabel(p) {
  return { low:'منخفضة', medium:'متوسطة', high:'عالية', urgent:'عاجلة!' }[p] || p;
}
function catLabel(c) {
  return { work:'💼 عمل', personal:'👤 شخصي', health:'🏥 صحة', finance:'💰 مالي', study:'📚 دراسة', other:'أخرى' }[c] || c;
}

/* ──────────────────────────────────────
   INIT
────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  checkAutoLogin();

  // Set today's date on task modal
  const today = getTodayStr();
  const taskDateEl = document.getElementById('taskDate');
  if (taskDateEl) taskDateEl.value = today;
  const moneyDateEl = document.getElementById('moneyDate');
  if (moneyDateEl) moneyDateEl.value = today;

  // Keyboard shortcut: Escape closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
      document.getElementById('notifPanel').classList.remove('open');
    }
  });
});