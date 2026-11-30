/* ============================================================
   SkillGod — Challenges Catalog & AI Generation Engine
   ============================================================ */

// ---- Base Challenge Datasets (Bilingual UK/EN) ----
const INITIAL_CHALLENGES = [
  {
    id: "ch-cv-1",
    category: "cv",
    difficulty: "junior",
    timeMinutes: 25,
    title: {
      uk: "Складання першого CV: Junior Web Developer",
      en: "First Tech CV: Junior Web Developer"
    },
    desc: {
      uk: "Опишіть свій пет-проєкт, технічні навички та освіту так, щоб пройти первинний скринінг рекрутера та ATS.",
      en: "Describe your pet projects, tech stack, and education to pass initial HR recruiter screening and ATS filters."
    },
    skills: ["CV Writing", "ATS Optimization", "Action Verbs", "Tech Profile"],
    isAiGenerated: false
  },
  {
    id: "ch-email-1",
    category: "email",
    difficulty: "middle",
    timeMinutes: 15,
    title: {
      uk: "Запит на перегляд дедлайну клієнту",
      en: "Deadline Extension Request to a Key Client"
    },
    desc: {
      uk: "Напишіть ввічливий, аргументований лист клієнту з поясненням затримки релізу та запропонуйте прозорий план дій.",
      en: "Compose a polite, well-argued email explaining a release delay and proposing an actionable recovery plan."
    },
    skills: ["Business Etiquette", "Problem Framing", "Tone of Voice", "Negotiation"],
    isAiGenerated: false
  },
  {
    id: "ch-report-1",
    category: "report",
    difficulty: "junior",
    timeMinutes: 20,
    title: {
      uk: "Executive Summary: Тижневий звіт продуктивності",
      en: "Executive Summary: Weekly Team Performance"
    },
    desc: {
      uk: "Перетворіть сирі цифри аналітики у лаконічне резюме для керівництва: підсвітіть ключові перемоги та блокери.",
      en: "Transform raw metrics into a concise management summary: highlight key wins, risks, and blockers."
    },
    skills: ["Data Synthesis", "Executive Summary", "Clarity", "Business Logic"],
    isAiGenerated: false
  },
  {
    id: "ch-soft-1",
    category: "soft",
    difficulty: "middle",
    timeMinutes: 20,
    title: {
      uk: "Конструктивний фідбек колезі без образи",
      en: "Constructive Peer Feedback without Conflict"
    },
    desc: {
      uk: "Сформулюйте зауваження до коду/дизайну колеги за моделлю SBI (Situation-Behavior-Impact), зберігаючи дружні стосунки.",
      en: "Frame constructive feedback on a peer's deliverable using the SBI framework, maintaining healthy rapport."
    },
    skills: ["SBI Framework", "Active Empathy", "Conflict De-escalation", "Soft Skills"],
    isAiGenerated: false
  },
  {
    id: "ch-cv-2",
    category: "cv",
    difficulty: "hardcore",
    timeMinutes: 30,
    title: {
      uk: "Супровідний лист (Cover Letter) для світчера",
      en: "Career Switcher Cover Letter for FinTech"
    },
    desc: {
      uk: "Поясніть зміну професії: як ваш попередній досвід (наприклад, продажі або викладання) стане суперсилою на новій посаді.",
      en: "Address a career pivot: convincingly demonstrate how your transferable skills empower your new role."
    },
    skills: ["Storytelling", "Transferable Skills", "Cover Letter", "Value Proposition"],
    isAiGenerated: false
  },
  {
    id: "ch-email-2",
    category: "email",
    difficulty: "hardcore",
    timeMinutes: 15,
    title: {
      uk: "Відповідь розлюченому замовнику (Incident Management)",
      en: "Urgent Incident Response to an Angry Stakeholder"
    },
    desc: {
      uk: "Критичний баг зупинив платежі. Напишіть заспокійливий офіційний лист, зніміть паніку та позначте ETA вирішення.",
      en: "A production outage halted payments. Write a calm, reassuring status update with transparent recovery ETA."
    },
    skills: ["Crisis Communication", "De-escalation", "Accountability", "Professionalism"],
    isAiGenerated: false
  }
];

// ---- Translations Dictionary ----
const i18n = {
  uk: {
    badgeTag: "Skills for Success",
    btnGenerateTaskText: "AI Генератор місій",
    settingsTitle: "⚙️ Налаштування",
    themeLabel: "Тема оформлення",
    light: "Світла",
    dark: "Темна",
    langLabel: "Мова інтерфейсу",
    apiKeyLabel: "Gemini API Ключ (опціонально)",
    apiKeyHint: "Для генерації унікальних завдань та оцінки рішень у реальному часі.",
    saveApiKeyBtn: "Зберегти",
    
    // Modal
    modalGenTitle: "⚡ AI Генератор унікальних місій",
    modalGenDesc: "Створіть нове завдання без повторів під ваш рівень і цілі.",
    lblTargetSkill: "Цільовий напрямок:",
    lblDifficulty: "Рівень складності:",
    lblTopicCustom: "Специфіка або компанія (опціонально):",
    cancelGenBtn: "Скасувати",
    confirmGenText: "Згенерувати нову місію ✨",
    
    // Hero
    heroPillText: "Тренінгова платформа професійних навичок",
    heroHeading: "Опануй кар'єрні навички через реальні <span class=\"accent\">бізнес-симуляції</span>",
    heroSubheading: "Практикуй написання резюме, формальних листів, аналітичних звітів та вирішення командних кейсів з миттєвим аналізом від Gemini AI.",
    statTotalLabel: "Доступних симуляцій",
    statCategoriesLabel: "Ключові напрямки",
    statAiMentorLabel: "Gemini менторинг",

    // Toolbar
    searchPlaceholder: "Пошук завдань (напр., CV, лист, звіт)...",
    tabAll: "Всі завдання",
    tabCv: "📄 CV & Працевлаштування",
    tabEmail: "✉️ Ділове листування",
    tabReport: "📊 Звіти та аналітика",
    tabSoft: "🤝 Софт скіли & Команда",

    // Card UI
    startChallenge: "Ознайомитись з місією →",
    minSuffix: "хв",
    diffJunior: "Junior",
    diffMiddle: "Middle",
    diffHardcore: "Pro / Challenge",
    
    // Empty
    emptyTitle: "Нічого не знайдено",
    emptyDesc: "Спробуйте змінити фільтр або створіть унікальне завдання через AI Генератор.",
    emptyGenBtn: "Створити нове завдання ✨",

    // Footer
    footerTagline: "Платформа розвитку професійних та софт скілів для молоді • Skills for Success Challenge",
    customTopicPlaceholder: "напр., Fintech стартап, банківська сфера, кризовий клієнт...",

    // Modal categories
    optSkillAll: "Будь-який напрямок (Random)",
    optSkillCv: "CV & Працевлаштування (Job Search)",
    optSkillEmail: "Ділове листування (Business Email)",
    optSkillReport: "Звіти та презентації (Reporting)",
    optSkillSoft: "Конфлікти та переговори (Soft Skills)",

    // Workspace
    lblWsBrief: "Бриф завдання",
    lblWsRequirements: "Критерії успіху та навички",
    lblWsExtraCriteria: "Додаткові критерії оцінювання",
    critTone: "Діловий тон",
    critMetrics: "Цифри та метрики",
    critConciseness: "Лаконічність",
    critEmpathy: "Емпатія",
    critCta: "Чіткий CTA",
    lblWsTipsTitle: "💡 Порада для вирішення",
    lblWsShareBtn: "Поділитися (JSON)",
    lblWsShareUrlBtn: "Поділитися URL",
    lblShareResultUrlBtn: "Поділитися результатом (URL)",
    urlCopiedMsg: "Посилання на завдання скопійовано в буфер обміну!",
    resultUrlCopiedMsg: "Посилання з вашим рішенням та оцінкою скопійовано!",
    btnImportTaskText: "Додати з файлу",
    lblDownloadPdfBtn: "Завантажити звіт (PDF)",
    cardShareTitle: "Поділитися",
    cardShareLink: "Поділитися посиланням",
    cardShareJson: "Завантажити JSON",
    cardShareLinkCopied: "Посилання на місію скопійовано!",
    shareSuccessMsg: "Файл завдання успішно завантажено! Ви можете переслати його колезі.",
    importSuccessMsg: "Завдання успішно імпортовано та додано до каталогу!",
    importInvalidMsg: "Некоректний формат файлу завдання.",
    pdfGeneratingMsg: "Створюємо PDF...",
    wsTipsText: "Сфокусуйтеся на чіткості, діловому тоні та вимірних результатах. Уникайте абстрактних фраз.",
    lblWsEditor: "Ваше рішення / чернетка:",
    wsCharCountLabel: "симв.",
    wsWordCountLabel: "слів",
    wsPlaceholder: "Введіть ваш текст тут (CV, лист, звіт або відповідь на кейс)...",
    wsClearBtn: "Очистити",
    wsSubmitBtnText: "Перевірити через Gemini AI ✨",
    wsSubmitEvaluating: "Аналізуємо ваше рішення...",
    reviewVerdictTitle: "Оцінка від Gemini AI",
    lblReviewStrengths: "Сильні сторони:",
    lblReviewImprovements: "Помилки та зони покращення:",
    lblReviewRewrite: "Рекомендація / Як переписати краще:",
    wsEmptySolutionAlert: "Будь ласка, напишіть текст рішення перед відправкою на перевірку!",
    timePrefix: "⏱ ~",
    timeSuffix: "хв"
  },
  en: {
    badgeTag: "Skills for Success",
    btnGenerateTaskText: "AI Challenge Generator",
    settingsTitle: "⚙️ Settings",
    themeLabel: "Theme",
    light: "Light",
    dark: "Dark",
    langLabel: "Interface Language",
    apiKeyLabel: "Gemini API Key (optional)",
    apiKeyHint: "Enables live dynamic mission generation and real-time review.",
    saveApiKeyBtn: "Save Key",
    
    // Modal
    modalGenTitle: "⚡ AI Unique Mission Generator",
    modalGenDesc: "Generate a custom, non-repetitive task tailored to your goals.",
    lblTargetSkill: "Target Skill Area:",
    lblDifficulty: "Difficulty Level:",
    lblTopicCustom: "Company or specific context (optional):",
    cancelGenBtn: "Cancel",
    confirmGenText: "Generate New Mission ✨",

    // Hero
    heroPillText: "Professional Career Skills Training Platform",
    heroHeading: "Master career soft skills through real <span class=\"accent\">business simulations</span>",
    heroSubheading: "Practice writing CVs, formal correspondence, analytical reports, and team problem-solving with instant Gemini AI feedback.",
    statTotalLabel: "Active Simulations",
    statCategoriesLabel: "Core Focus Areas",
    statAiMentorLabel: "Gemini Mentoring",

    // Toolbar
    searchPlaceholder: "Search missions (e.g. CV, email, report)...",
    tabAll: "All Challenges",
    tabCv: "📄 CV & Career",
    tabEmail: "✉️ Business Email",
    tabReport: "📊 Reports & Analytics",
    tabSoft: "🤝 Soft Skills & Team",

    // Card UI
    startChallenge: "Explore Mission →",
    minSuffix: "min",
    diffJunior: "Junior",
    diffMiddle: "Middle",
    diffHardcore: "Pro / Challenge",

    // Empty
    emptyTitle: "No missions match your search",
    emptyDesc: "Try adjusting your filters or generate a unique mission with AI.",
    emptyGenBtn: "Generate New Mission ✨",

    // Footer
    footerTagline: "Youth Career & Soft Skills Readiness Platform • Skills for Success Challenge",
    customTopicPlaceholder: "e.g., Fintech startup, banking sector, crisis communication...",

    // Modal categories
    optSkillAll: "Any Skill Area (Random)",
    optSkillCv: "CV & Career (Job Search)",
    optSkillEmail: "Business Email (Communication)",
    optSkillReport: "Reports & Presentations (Analytics)",
    optSkillSoft: "Soft Skills & Team Dilemmas",

    // Workspace
    lblWsBrief: "Mission Brief",
    lblWsRequirements: "Success Criteria & Key Skills",
    lblWsExtraCriteria: "Extra Evaluation Criteria",
    critTone: "Business Tone",
    critMetrics: "Metrics & Facts",
    critConciseness: "Conciseness",
    critEmpathy: "Empathy",
    critCta: "Clear CTA",
    lblWsTipsTitle: "💡 Pro-Tip for Solution",
    lblWsShareBtn: "Share (JSON)",
    lblWsShareUrlBtn: "Share URL",
    lblShareResultUrlBtn: "Share Result (URL)",
    urlCopiedMsg: "Challenge link copied to clipboard!",
    resultUrlCopiedMsg: "Result link with your solution and review copied!",
    btnImportTaskText: "Import from file",
    lblDownloadPdfBtn: "Download Report (PDF)",
    cardShareTitle: "Share",
    cardShareLink: "Share link",
    cardShareJson: "Download JSON",
    cardShareLinkCopied: "Mission link copied!",
    shareSuccessMsg: "Mission JSON downloaded! You can now send it to anyone.",
    importSuccessMsg: "Mission successfully imported and added to catalog!",
    importInvalidMsg: "Invalid challenge file format.",
    pdfGeneratingMsg: "Generating PDF...",
    wsTipsText: "Focus on clarity, business tone of voice, and measurable impact. Avoid vague statements.",
    lblWsEditor: "Your Solution / Draft:",
    wsCharCountLabel: "chars",
    wsWordCountLabel: "words",
    wsPlaceholder: "Enter your solution here (CV, formal email, executive report, or scenario response)...",
    wsClearBtn: "Clear",
    wsSubmitBtnText: "Review with Gemini AI ✨",
    wsSubmitEvaluating: "Evaluating your solution...",
    reviewVerdictTitle: "Gemini AI Assessment Report",
    lblReviewStrengths: "Key Strengths:",
    lblReviewImprovements: "Mistakes & Improvement Areas:",
    lblReviewRewrite: "Model Solution / Recommended Rewrite:",
    wsEmptySolutionAlert: "Please write your solution before submitting for review!",
    timePrefix: "⏱ ~",
    timeSuffix: "min"
  }
};

// ---- State Management ----
let challenges = JSON.parse(localStorage.getItem('sg-challenges')) || INITIAL_CHALLENGES;
let currentCategory = 'all';
let searchQuery = '';
let currentLang = localStorage.getItem('sg-lang') || 'uk';
if (currentLang !== 'uk' && currentLang !== 'en') currentLang = 'uk';
let currentTheme = localStorage.getItem('sg-theme') || 'light';
let selectedDiff = 'junior';

// ---- DOM Elements ----
const html = document.documentElement;
const challengesGrid = document.getElementById('challengesGrid');
const emptyState = document.getElementById('emptyState');
const filterTabs = document.getElementById('filterTabs');
const searchInput = document.getElementById('searchInput');
const statTotalCount = document.getElementById('statTotalCount');

// Settings Elements
const settingsBtn = document.getElementById('settingsBtn');
const settingsOverlay = document.getElementById('settingsOverlay');
const settingsClose = document.getElementById('settingsClose');
const themeLightBtn = document.getElementById('themeLightBtn');
const themeDarkBtn = document.getElementById('themeDarkBtn');
const langBtns = document.querySelectorAll('[data-lang]');

// Generator Modal Elements
const openGenerateModalBtn = document.getElementById('openGenerateModalBtn');
const generateModalOverlay = document.getElementById('generateModalOverlay');
const closeGenModalBtn = document.getElementById('closeGenModalBtn');
const cancelGenBtn = document.getElementById('cancelGenBtn');
const confirmGenBtn = document.getElementById('confirmGenBtn');
const emptyGenBtn = document.getElementById('emptyGenBtn');
const genSkillSelect = document.getElementById('genSkillSelect');
const genCustomTopic = document.getElementById('genCustomTopic');
const genSpinner = document.getElementById('genSpinner');
const confirmGenText = document.getElementById('confirmGenText');
const diffButtons = document.querySelectorAll('.seg-btn');

// ---- Category Meta & Helpers ----
const CATEGORY_MAP = {
  cv:     { labelUk: "📄 CV & Працевлаштування", labelEn: "📄 CV & Job Search" },
  email:  { labelUk: "✉️ Ділове листування",    labelEn: "✉️ Business Email" },
  report: { labelUk: "📊 Звіти та аналітика",     labelEn: "📊 Reporting" },
  soft:   { labelUk: "🤝 Софт скіли",            labelEn: "🤝 Soft Skills" }
};

// ---- Render Challenges ----
function renderChallenges() {
  const filtered = challenges.filter(item => {
    const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
    const title = (item.title[currentLang] || item.title.uk || '').toLowerCase();
    const desc = (item.desc[currentLang] || item.desc.uk || '').toLowerCase();
    const skills = item.skills.join(' ').toLowerCase();
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || title.includes(q) || desc.includes(q) || skills.includes(q);
    return matchesCategory && matchesSearch;
  });

  statTotalCount.textContent = challenges.length;

  if (filtered.length === 0) {
    challengesGrid.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';
  const t = i18n[currentLang];

  challengesGrid.innerHTML = filtered.map(item => {
    const titleText = item.title[currentLang] || item.title.uk;
    const descText = item.desc[currentLang] || item.desc.uk;
    const cat = CATEGORY_MAP[item.category] || { labelUk: item.category, labelEn: item.category };
    const catLabel = currentLang === 'uk' ? cat.labelUk : cat.labelEn;

    let diffLabel = t.diffJunior;
    if (item.difficulty === 'middle') diffLabel = t.diffMiddle;
    if (item.difficulty === 'hardcore') diffLabel = t.diffHardcore;

    return `
      <article class="challenge-card ${item.isAiGenerated ? 'is-ai-generated' : ''}" data-id="${item.id}">
        <div class="card-top">
          <span class="card-category-badge">${catLabel}</span>
          <span class="card-difficulty">${diffLabel}</span>
        </div>

        <h3 class="card-title">${titleText}</h3>
        <p class="card-desc">${descText}</p>

        <div class="card-skills">
          ${item.skills.map(s => `<span class="skill-chip">#${s}</span>`).join('')}
        </div>

        <div class="card-footer">
          <div class="card-meta">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>~${item.timeMinutes} ${t.minSuffix}</span>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <div class="card-share-wrapper" data-share-id="${item.id}">
              <button class="card-share-btn" onclick="toggleCardShareMenu(event, '${item.id}')" title="${t.cardShareTitle || 'Поділитися'}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="18" cy="5" r="3"/>
                  <circle cx="6" cy="12" r="3"/>
                  <circle cx="18" cy="19" r="3"/>
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
                </svg>
              </button>
              <div class="card-share-dropdown">
                <button class="card-share-dropdown-item" onclick="shareCardByLink(event, '${item.id}')">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                  </svg>
                  ${t.cardShareLink || 'Поділитися посиланням'}
                </button>
                <button class="card-share-dropdown-item" onclick="shareCardAsJson(event, '${item.id}')">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  ${t.cardShareJson || 'Завантажити JSON'}
                </button>
              </div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="startChallenge('${item.id}')">
              ${t.startChallenge}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ---- Card Share Dropdown Functions ----
window.toggleCardShareMenu = function(event, challengeId) {
  event.stopPropagation();
  const wrapper = document.querySelector(`.card-share-wrapper[data-share-id="${challengeId}"]`);
  if (!wrapper) return;

  // Close all other open dropdowns first
  document.querySelectorAll('.card-share-wrapper.open').forEach(w => {
    if (w !== wrapper) w.classList.remove('open');
  });

  wrapper.classList.toggle('open');
};

// Close share dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.card-share-wrapper')) {
    document.querySelectorAll('.card-share-wrapper.open').forEach(w => {
      w.classList.remove('open');
    });
  }
});

window.shareCardByLink = async function(event, challengeId) {
  event.stopPropagation();
  const ch = challenges.find(c => c.id === challengeId);
  if (!ch) return;
  const t = i18n[currentLang];
  const payload = buildStatePayload(ch, null, null);
  const shareUrl = generateShareUrl(payload);
  const copied = await copyToClipboard(shareUrl);
  if (copied) {
    showToast(t.cardShareLinkCopied || 'Посилання скопійовано!');
  } else {
    prompt('Скопіюйте посилання:', shareUrl);
  }
  // Close dropdown
  document.querySelectorAll('.card-share-wrapper.open').forEach(w => w.classList.remove('open'));
};

window.shareCardAsJson = function(event, challengeId) {
  event.stopPropagation();
  const ch = challenges.find(c => c.id === challengeId);
  if (!ch) return;
  const t = i18n[currentLang];
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(ch, null, 2));
  const downloadAnchor = document.createElement('a');
  const safeTitle = (ch.title[currentLang] || ch.title.uk || 'challenge')
    .toLowerCase()
    .replace(/[^a-z0-9а-яіїєґ]/gi, '_')
    .slice(0, 30);
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `skillgod_challenge_${safeTitle}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  showToast(t.shareSuccessMsg || "Файл завантажено!");
  // Close dropdown
  document.querySelectorAll('.card-share-wrapper.open').forEach(w => w.classList.remove('open'));
};

// Global hook for challenge click
let activeChallenge = null;

// Simulation Workspace DOM Elements
const workspaceOverlay = document.getElementById('workspaceOverlay');
const closeWsBtn = document.getElementById('closeWsBtn');
const wsCategoryBadge = document.getElementById('wsCategoryBadge');
const wsDifficultyBadge = document.getElementById('wsDifficultyBadge');
const wsTimer = document.getElementById('wsTimer');
const wsTitle = document.getElementById('wsTitle');
const wsDescription = document.getElementById('wsDescription');
const wsSkillsContainer = document.getElementById('wsSkillsContainer');
const wsTipsText = document.getElementById('wsTipsText');
const wsUserSolution = document.getElementById('wsUserSolution');
const wsCharCount = document.getElementById('wsCharCount');
const wsWordCount = document.getElementById('wsWordCount');
const wsClearBtn = document.getElementById('wsClearBtn');
const wsSubmitBtn = document.getElementById('wsSubmitBtn');
const wsSubmitSpinner = document.getElementById('wsSubmitSpinner');
const wsSubmitBtnText = document.getElementById('wsSubmitBtnText');
const wsReviewBox = document.getElementById('wsReviewBox');
const reviewScoreVal = document.getElementById('reviewScoreVal');
const reviewScoreBadge = document.getElementById('reviewScoreBadge');
const reviewVerdictTitle = document.getElementById('reviewVerdictTitle');
const reviewVerdictSummary = document.getElementById('reviewVerdictSummary');
const reviewStrengthsList = document.getElementById('reviewStrengthsList');
const reviewImprovementsList = document.getElementById('reviewImprovementsList');
const reviewRewriteText = document.getElementById('reviewRewriteText');
const wsShareBtn = document.getElementById('wsShareBtn');
const wsShareUrlBtn = document.getElementById('wsShareUrlBtn');
const shareResultUrlBtn = document.getElementById('shareResultUrlBtn');
const toastNotification = document.getElementById('toastNotification');
const downloadPdfBtn = document.getElementById('downloadPdfBtn');
const importChallengeBtn = document.getElementById('importChallengeBtn');
const importFileInput = document.getElementById('importFileInput');
let lastEvaluationResult = null;

// ---- Toast Notification Utility ----
let toastTimer = null;
function showToast(message) {
  if (!toastNotification) return;
  toastNotification.textContent = message;
  toastNotification.style.display = 'flex';
  // Trigger animation next tick
  requestAnimationFrame(() => {
    toastNotification.classList.add('show');
  });
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastNotification.classList.remove('show');
    setTimeout(() => {
      if (!toastNotification.classList.contains('show')) {
        toastNotification.style.display = 'none';
      }
    }, 300);
  }, 3500);
}

// ---- URL State & Compression Engine (pako + Base64url) ----
function encodeStateToUrlHash(dataObj) {
  try {
    const jsonStr = JSON.stringify(dataObj);
    let base64url = '';
    if (window.pako && typeof window.pako.deflate === 'function') {
      const compressed = window.pako.deflate(jsonStr, { level: 9 });
      let binary = '';
      const len = compressed.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(compressed[i]);
      }
      base64url = btoa(binary)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
    } else {
      // Fallback without compression
      base64url = btoa(unescape(encodeURIComponent(jsonStr)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
    }
    return base64url;
  } catch (err) {
    console.error('Failed to encode state to URL hash:', err);
    return null;
  }
}

function decodeStateFromUrlHash(encodedStr) {
  try {
    let base64 = encodedStr.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    if (window.pako && typeof window.pako.inflate === 'function') {
      try {
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const decompressed = window.pako.inflate(bytes, { to: 'string' });
        return JSON.parse(decompressed);
      } catch (inflateErr) {
        // May be uncompressed fallback
        const decoded = decodeURIComponent(escape(atob(base64)));
        return JSON.parse(decoded);
      }
    } else {
      const decoded = decodeURIComponent(escape(atob(base64)));
      return JSON.parse(decoded);
    }
  } catch (err) {
    console.error('Failed to decode state from URL hash:', err);
    return null;
  }
}

// Generate shareable link
function generateShareUrl(payload) {
  const hash = encodeStateToUrlHash(payload);
  if (!hash) return window.location.href;
  const origin = window.location.origin;
  return `${origin}/task/${hash}`;
}

// Update URL bar without reloading
function updateBrowserUrl(path, replace = false) {
  try {
    if (replace) {
      window.history.replaceState({ path }, '', path);
    } else {
      window.history.pushState({ path }, '', path);
    }
  } catch (e) {
    // Cross-origin or restricted file:// protocol safe fallback
    if (path.startsWith('/#') || path.startsWith('#')) {
      window.location.hash = path.replace(/^\//, '');
    }
  }
}

// Copy text to clipboard with fallback
async function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {}
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    textarea.remove();
    return true;
  } catch (e) {
    textarea.remove();
    return false;
  }
}

window.startChallenge = function(challengeId, options = {}) {
  const ch = challenges.find(c => c.id === challengeId);
  if (!ch) return;
  activeChallenge = ch;

  const t = i18n[currentLang];
  const cat = CATEGORY_MAP[ch.category] || { labelUk: ch.category, labelEn: ch.category };
  wsCategoryBadge.textContent = currentLang === 'uk' ? cat.labelUk : cat.labelEn;

  let diffLabel = t.diffJunior;
  if (ch.difficulty === 'middle') diffLabel = t.diffMiddle;
  if (ch.difficulty === 'hardcore') diffLabel = t.diffHardcore;
  wsDifficultyBadge.textContent = diffLabel;

  wsTimer.textContent = `⏱ ~${ch.timeMinutes} ${t.minSuffix}`;
  wsTitle.textContent = ch.title[currentLang] || ch.title.uk;
  wsDescription.textContent = ch.desc[currentLang] || ch.desc.uk;

  // Skills chips
  wsSkillsContainer.innerHTML = ch.skills.map(s => `<span class="skill-chip">#${s}</span>`).join('');

  // Contextual tips depending on category
  const tipsMap = {
    cv: {
      uk: "💡 Резюме має містити дієслова дії (розробив, оптимізував) та чіткі вимірні досягнення замість банального списку обов'язків.",
      en: "💡 Use active verbs (developed, optimized) and quantifiable outcomes rather than simple duty lists."
    },
    email: {
      uk: "💡 Дотримуйтесь правила ділового тону: чітка тема листа, ввічливе привітання, суть у перших двох реченнях та чіткий Call-to-Action (CTA).",
      en: "💡 Professional email rule: clear subject line, polite salutation, core message in first two sentences, and a crisp CTA."
    },
    report: {
      uk: "💡 Структуруйте звіт: короткий висновок (Executive Summary), головні метрики, виявлені проблеми та наступні кроки.",
      en: "💡 Structure your report: Executive Summary, key metrics, discovered blockers, and proposed next steps."
    },
    soft: {
      uk: "💡 Використовуйте модель SBI (Situation - Behavior - Impact) або 'Я-повідомлення'. Не переходьте на особистості.",
      en: "💡 Apply the SBI framework (Situation - Behavior - Impact) or 'I' statements. Never make it personal."
    }
  };
  wsTipsText.textContent = (tipsMap[ch.category] && tipsMap[ch.category][currentLang]) || tipsMap.cv[currentLang];

  // Set user solution if provided, else reset
  wsUserSolution.value = options.solutionText || '';
  updateTextCounts();

  // If review is provided in options, render it immediately
  if (options.review) {
    renderEvaluationReview(options.review, options.solutionText || '');
  } else {
    wsReviewBox.style.display = 'none';
    lastEvaluationResult = null;
  }

  workspaceOverlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  // Update browser URL if requested (or default if starting without hash)
  if (!options.fromUrl) {
    const payload = buildStatePayload(ch, options.solutionText || null, options.review || null);
    const hash = encodeStateToUrlHash(payload);
    if (hash) {
      updateBrowserUrl(`/task/${hash}`, false);
    }
  }
};

function buildStatePayload(challenge, solutionText, review) {
  const payload = {
    v: 1,
    task: {
      id: challenge.id,
      title: challenge.title,
      desc: challenge.desc,
      category: challenge.category,
      difficulty: challenge.difficulty,
      timeMinutes: challenge.timeMinutes,
      skills: challenge.skills,
      isAiGenerated: challenge.isAiGenerated
    },
    criteria: { ...extraCriteriaState }
  };
  if (solutionText) {
    payload.solution = solutionText;
  }
  if (review) {
    payload.review = review;
  }
  return payload;
}

function renderEvaluationReview(review, solutionText) {
  reviewScoreVal.textContent = review.score || 0;
  if (review.score >= 80) {
    reviewScoreBadge.style.background = 'var(--success)';
  } else if (review.score >= 60) {
    reviewScoreBadge.style.background = '#f59e0b';
  } else {
    reviewScoreBadge.style.background = '#ef4444';
  }

  reviewVerdictTitle.textContent = currentLang === 'uk' ? `Оцінка: ${review.score}/100` : `Score: ${review.score}/100`;
  reviewVerdictSummary.textContent = (currentLang === 'uk' ? review.verdictUk : review.verdictEn) || review.verdictUk;

  const strengths = (currentLang === 'uk' ? review.strengthsUk : review.strengthsEn) || [];
  reviewStrengthsList.innerHTML = strengths.map(item => `<li>${item}</li>`).join('');

  const improvements = (currentLang === 'uk' ? review.improvementsUk : review.improvementsEn) || [];
  reviewImprovementsList.innerHTML = improvements.map(item => `<li>${item}</li>`).join('');

  const rewrite = (currentLang === 'uk' ? review.rewriteSuggestionUk : review.rewriteSuggestionEn) || '';
  reviewRewriteText.textContent = rewrite;

  lastEvaluationResult = {
    challenge: activeChallenge,
    solutionText: solutionText,
    review: review,
    timestamp: new Date().toLocaleString()
  };

  wsReviewBox.style.display = 'flex';
}

function closeWorkspace() {
  workspaceOverlay.style.display = 'none';
  document.body.style.overflow = '';
  // Restore root path in URL if we were on /task/...
  if (window.location.pathname.startsWith('/task/') || window.location.hash.startsWith('#/task/') || window.location.hash.startsWith('#task/')) {
    updateBrowserUrl('/', false);
  }
}

closeWsBtn.addEventListener('click', closeWorkspace);
workspaceOverlay.addEventListener('click', (e) => {
  if (e.target === workspaceOverlay) closeWorkspace();
});

function updateTextCounts() {
  const text = wsUserSolution.value.trim();
  wsCharCount.textContent = wsUserSolution.value.length;
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  wsWordCount.textContent = words;
}

wsUserSolution.addEventListener('input', updateTextCounts);

wsClearBtn.addEventListener('click', () => {
  if (!wsUserSolution.value) return;
  if (confirm(currentLang === 'uk' ? 'Очистити поле вводу?' : 'Clear text editor?')) {
    wsUserSolution.value = '';
    updateTextCounts();
  }
});

// Extra Evaluation Criteria State
const EXTRA_CRITERIA_DESCRIPTIONS = {
  tone: 'Professional & polite business tone of voice',
  metrics: 'Use of concrete quantitative metrics, numbers, and facts',
  conciseness: 'Conciseness, clarity, and absence of fluff',
  empathy: 'High emotional intelligence, empathy, and conflict de-escalation',
  cta: 'Clear, actionable Call-to-Action (CTA) and next steps'
};

let extraCriteriaState = {
  tone: true,
  metrics: false,
  conciseness: true,
  empathy: false,
  cta: false
};

try {
  const savedCrit = localStorage.getItem('skillgod_extra_criteria');
  if (savedCrit) {
    extraCriteriaState = { ...extraCriteriaState, ...JSON.parse(savedCrit) };
  }
} catch (_) {}

function syncExtraCriteriaUI() {
  const container = document.getElementById('wsCriteriaToggles');
  if (!container) return;
  container.querySelectorAll('input[data-criterion]').forEach(input => {
    const key = input.getAttribute('data-criterion');
    const isChecked = !!extraCriteriaState[key];
    input.checked = isChecked;
    const chip = input.closest('.criteria-toggle-chip');
    if (chip) chip.classList.toggle('active', isChecked);
  });
}

document.getElementById('wsCriteriaToggles')?.addEventListener('change', (e) => {
  const input = e.target;
  if (!input.matches('input[data-criterion]')) return;
  const key = input.getAttribute('data-criterion');
  extraCriteriaState[key] = input.checked;
  const chip = input.closest('.criteria-toggle-chip');
  if (chip) chip.classList.toggle('active', input.checked);
  try {
    localStorage.setItem('skillgod_extra_criteria', JSON.stringify(extraCriteriaState));
  } catch (_) {}
});

syncExtraCriteriaUI();

// Gemini AI Review Engine (supports backend API or direct fallback)
async function analyzeSolutionWithGemini(challenge, solutionText) {
  const enabledCriteriaKeys = Object.keys(extraCriteriaState).filter(k => extraCriteriaState[k]);
  const enabledCriteriaList = enabledCriteriaKeys.map(k => EXTRA_CRITERIA_DESCRIPTIONS[k]).filter(Boolean);

  // If backend is enabled, use server endpoint
  if (typeof CONFIG !== 'undefined' && CONFIG.USE_BACKEND !== false) {
    const baseUrl = CONFIG.BACKEND_URL || '';
    const res = await fetch(`${baseUrl}/api/review-solution`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ challenge, solutionText, extraCriteria: enabledCriteriaList })
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData?.error || `HTTP ${res.status}: Failed to reach backend`);
    }

    return await res.json();
  }

  // Fallback to direct client-side Gemini API call if backend is disabled
  const apiKey = (typeof CONFIG !== 'undefined' && CONFIG.GEMINI_API_KEY) ? CONFIG.GEMINI_API_KEY : '';
  const model = (typeof CONFIG !== 'undefined' && CONFIG.GEMINI_MODEL) ? CONFIG.GEMINI_MODEL : 'gemini-flash-lite-latest';

  if (!apiKey) {
    throw new Error(currentLang === 'uk' 
      ? "API ключ Gemini не знайдено у config.js. Будь ласка, вкажіть дійсний ключ."
      : "Gemini API key is missing in config.js. Please provide a valid key.");
  }

  const extraCriteriaBlock = enabledCriteriaList.length > 0
    ? `\nAdditional Evaluation Criteria (enabled by user — factor these heavily into the score and feedback):\n- ${enabledCriteriaList.join('\n- ')}\n`
    : '';

  const prompt = `You are an expert Career Mentor & Soft Skills Evaluator assessing a submission by an early-career candidate (youth, 16-24 years old).

Challenge Category: ${challenge.category}
Difficulty: ${challenge.difficulty}
Mission Title: "${challenge.title.en || challenge.title.uk}"
Mission Context & Requirement: "${challenge.desc.en || challenge.desc.uk}"
Required Competencies: ${challenge.skills.join(', ')}${extraCriteriaBlock}

Candidate's Submission Text:
"""
${solutionText}
"""

Evaluate the candidate's submission thoroughly.
Respond STRICTLY in JSON format with NO markdown codeblocks or preamble:
{
  "score": 85,
  "verdictUk": "...",
  "verdictEn": "...",
  "strengthsUk": ["...", "..."],
  "strengthsEn": ["...", "..."],
  "improvementsUk": ["...", "..."],
  "improvementsEn": ["...", "..."],
  "rewriteSuggestionUk": "...",
  "rewriteSuggestionEn": "..."
}

Ensure the feedback is constructive, specific, and actionable.
Score from 0 to 100 based on clarity, professional tone, problem solving, and relevance to the brief.
CRITICAL SCORING RULE: If the submission is irrelevant to the task, gibberish, random characters, spam, or just a URL/link without an actual written solution to the prompt, you MUST give a score of 0 ("score": 0) and clearly state that no valid solution was provided.`;

  const maxTokens = 1200;
  const temperature = 0.4;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: temperature,
        maxOutputTokens: maxTokens
      }
    })
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData?.error?.message || `HTTP ${res.status}: Failed to reach Gemini API`);
  }

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error("Gemini returned an empty response");
  }

  const cleanJson = rawText.replace(/```json/gi, '').replace(/```/gi, '').trim();
  return JSON.parse(cleanJson);
}

wsSubmitBtn.addEventListener('click', async () => {
  const text = wsUserSolution.value.trim();
  if (!text) {
    alert(currentLang === 'uk' ? 'Будь ласка, напишіть ваше рішення перед відправкою на перевірку.' : 'Please enter your solution text before submitting for review.');
    return;
  }

  if (text.length < 20) {
    alert(currentLang === 'uk' ? 'Текст занадто короткий для якісного аналізу. Напишіть щонайменше кілька речень.' : 'Submission is too short for a meaningful review. Please write at least a few sentences.');
    return;
  }

  wsSubmitSpinner.style.display = 'inline-block';
  wsSubmitBtn.disabled = true;
  wsSubmitBtnText.textContent = currentLang === 'uk' ? 'Gemini аналізує роботу...' : 'Gemini analyzing...';

  try {
    const review = await analyzeSolutionWithGemini(activeChallenge, text);

    renderEvaluationReview(review, text);

    // Update URL hash with full test + user solution + evaluation result
    const payload = buildStatePayload(activeChallenge, text, review);
    const hash = encodeStateToUrlHash(payload);
    if (hash) {
      updateBrowserUrl(`/task/${hash}`, true);
    }

    wsReviewBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (err) {
    console.error("Gemini Review Error:", err);
    alert((currentLang === 'uk' ? 'Помилка звернення до Gemini API: ' : 'Gemini API Error: ') + err.message);
  } finally {
    wsSubmitSpinner.style.display = 'none';
    wsSubmitBtn.disabled = false;
    wsSubmitBtnText.textContent = currentLang === 'uk' ? 'Перевірити через Gemini AI ✨' : 'Review with Gemini AI ✨';
  }
});

// ---- URL Sharing Event Listeners ----
if (wsShareUrlBtn) {
  wsShareUrlBtn.addEventListener('click', async () => {
    if (!activeChallenge) return;
    const t = i18n[currentLang];
    const solutionText = wsUserSolution ? wsUserSolution.value.trim() : '';
    const payload = buildStatePayload(activeChallenge, solutionText || null, (lastEvaluationResult && lastEvaluationResult.review) || null);
    const shareUrl = generateShareUrl(payload);
    const copied = await copyToClipboard(shareUrl);
    if (copied) {
      showToast(t.urlCopiedMsg || 'Посилання скопійовано в буфер обміну!');
    } else {
      prompt(t.urlCopiedMsg || 'Скопіюйте посилання:', shareUrl);
    }
  });
}

if (shareResultUrlBtn) {
  shareResultUrlBtn.addEventListener('click', async () => {
    if (!activeChallenge || !lastEvaluationResult) return;
    const t = i18n[currentLang];
    const payload = buildStatePayload(activeChallenge, lastEvaluationResult.solutionText, lastEvaluationResult.review);
    const shareUrl = generateShareUrl(payload);
    const copied = await copyToClipboard(shareUrl);
    if (copied) {
      showToast(t.resultUrlCopiedMsg || 'Посилання на результат скопійовано в буфер обміну!');
    } else {
      prompt(t.resultUrlCopiedMsg || 'Скопіюйте посилання на результат:', shareUrl);
    }
  });
}

// ---- Challenge Share & Import (JSON) & PDF Export ----
if (wsShareBtn) {
  wsShareBtn.addEventListener('click', () => {
    if (!activeChallenge) return;
    const t = i18n[currentLang];
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeChallenge, null, 2));
    const downloadAnchor = document.createElement('a');
    const safeTitle = (activeChallenge.title[currentLang] || activeChallenge.title.uk || 'challenge')
      .toLowerCase()
      .replace(/[^a-z0-9а-яіїєґ]/gi, '_')
      .slice(0, 30);
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `skillgod_challenge_${safeTitle}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    alert(t.shareSuccessMsg || "Завдання завантажено у форматі JSON!");
  });
}

if (importChallengeBtn && importFileInput) {
  importChallengeBtn.addEventListener('click', () => {
    importFileInput.value = '';
    importFileInput.click();
  });

  importFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const t = i18n[currentLang];
    const reader = new FileReader();
    reader.onload = function(evt) {
      try {
        const imported = JSON.parse(evt.target.result);

        // Validation of basic structure
        if (!imported || typeof imported !== 'object') {
          throw new Error('Not an object');
        }

        // Support single challenge or array of challenges
        const challengesToAdd = Array.isArray(imported) ? imported : [imported];

        let addedCount = 0;
        challengesToAdd.forEach(item => {
          if (!item.title || !item.desc || !item.category) {
            return;
          }

          // Ensure proper format
          const formatted = {
            id: 'imported-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
            category: item.category || 'soft',
            difficulty: item.difficulty || 'junior',
            timeMinutes: item.timeMinutes || 20,
            title: typeof item.title === 'string' ? { uk: item.title, en: item.title } : (item.title || { uk: 'Завдання', en: 'Challenge' }),
            desc: typeof item.desc === 'string' ? { uk: item.desc, en: item.desc } : (item.desc || { uk: '', en: '' }),
            skills: Array.isArray(item.skills) ? item.skills : ["Imported Task"],
            isAiGenerated: item.isAiGenerated !== undefined ? item.isAiGenerated : true
          };

          // Prepend so imported appears first
          challenges.unshift(formatted);
          addedCount++;
        });

        if (addedCount > 0) {
          localStorage.setItem('sg-challenges', JSON.stringify(challenges));
          renderChallenges();
          alert(t.importSuccessMsg || `Успішно імпортовано ${addedCount} завдань!`);
        } else {
          alert(t.importInvalidMsg || "Файл не містить валідних завдань.");
        }
      } catch (err) {
        console.error("Import challenge error:", err);
        alert(t.importInvalidMsg || "Помилка читання JSON файлу.");
      }
    };
    reader.readAsText(file);
  });
}

// PDF Export Functionality
if (downloadPdfBtn) {
  downloadPdfBtn.addEventListener('click', async () => {
    if (!lastEvaluationResult) {
      alert(currentLang === 'uk' ? 'Спочатку отримайте звіт оцінки від Gemini!' : 'Please run an assessment first to get the report!');
      return;
    }

    const t = i18n[currentLang];
    const originalText = downloadPdfBtn.innerHTML;
    downloadPdfBtn.disabled = true;
    downloadPdfBtn.innerHTML = `<span>${t.pdfGeneratingMsg || 'Створюємо PDF...'}</span>`;

    const { challenge, solutionText, review, timestamp } = lastEvaluationResult;
    const cat = CATEGORY_MAP[challenge.category] || { labelUk: challenge.category, labelEn: challenge.category };
    const catLabel = currentLang === 'uk' ? cat.labelUk : cat.labelEn;
    const chTitle = challenge.title[currentLang] || challenge.title.uk;
    const chDesc = challenge.desc[currentLang] || challenge.desc.uk;
    const verdictText = (currentLang === 'uk' ? review.verdictUk : review.verdictEn) || review.verdictUk;
    const strengths = (currentLang === 'uk' ? review.strengthsUk : review.strengthsEn) || [];
    const improvements = (currentLang === 'uk' ? review.improvementsUk : review.improvementsEn) || [];
    const rewriteText = (currentLang === 'uk' ? review.rewriteSuggestionUk : review.rewriteSuggestionEn) || '';

    const critLabelsMap = {
      tone: t.critTone,
      metrics: t.critMetrics,
      conciseness: t.critConciseness,
      empathy: t.critEmpathy,
      cta: t.critCta
    };
    const enabledCriteriaLabels = Object.keys(extraCriteriaState)
      .filter(k => extraCriteriaState[k])
      .map(k => critLabelsMap[k] || k);

    // Create a styled PDF report container
    const printContainer = document.createElement('div');
    printContainer.style.width = '750px';
    printContainer.style.padding = '25px 30px';
    printContainer.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    printContainer.style.color = '#1e293b';
    printContainer.style.background = '#ffffff';
    printContainer.style.lineHeight = '1.5';
    printContainer.style.boxSizing = 'border-box';

    printContainer.innerHTML = `
      <style>
        .pdf-section {
          page-break-inside: avoid !important;
          break-inside: avoid !important;
          margin-bottom: 18px;
        }
      </style>

      <div class="pdf-section" style="border-bottom: 2px solid #6366f1; padding-bottom: 12px; margin-bottom: 20px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="vertical-align: top;">
              <h1 style="margin: 0; font-size: 22px; color: #0f172a; font-weight: 800;">SkillGod • Career Mentor Report</h1>
              <p style="margin: 4px 0 0 0; color: #64748b; font-size: 12px;">Skills for Success Challenge • Powered by Gemini AI</p>
            </td>
            <td style="vertical-align: top; text-align: right; font-size: 11px; color: #64748b; line-height: 1.4;">
              <div><strong>Дата:</strong> ${timestamp}</div>
              <div><strong>Напрямок:</strong> ${catLabel}</div>
            </td>
          </tr>
        </table>
      </div>

      <div class="pdf-section" style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px;">
        <h2 style="margin: 0 0 6px 0; font-size: 16px; color: #1e293b;">${chTitle}</h2>
        <p style="margin: 0; font-size: 13px; color: #475569;">${chDesc}</p>
        <div style="margin-top: 8px; font-size: 11px; color: #6366f1; font-weight: 600;">
          ${challenge.skills.map(s => `#${s}`).join(' ')}
        </div>
        ${enabledCriteriaLabels.length > 0 ? `
        <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed #cbd5e1; font-size: 11px; color: #475569;">
          <strong>${t.lblWsExtraCriteria || 'Додаткові критерії оцінювання'}:</strong>
          ${enabledCriteriaLabels.map(lbl => `<span style="display: inline-block; background: #eef2ff; color: #4f46e5; border: 1px solid #c7d2fe; border-radius: 999px; padding: 1px 7px; margin: 2px 3px 0 0; font-weight: 600;">✓ ${lbl}</span>`).join('')}
        </div>
        ` : ''}
      </div>

      <div class="pdf-section" style="background: #eef2ff; border-left: 5px solid #6366f1; padding: 14px 16px; border-radius: 6px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="width: 75px; vertical-align: middle;">
              <div style="background: #6366f1; color: white; padding: 8px 12px; border-radius: 8px; font-size: 22px; font-weight: 800; text-align: center;">
                ${review.score || 0}<span style="font-size: 12px; opacity: 0.85;">/100</span>
              </div>
            </td>
            <td style="vertical-align: middle; padding-left: 14px;">
              <h3 style="margin: 0 0 4px 0; font-size: 15px; color: #1e1b4b;">${currentLang === 'uk' ? 'Вердикт Gemini AI' : 'Gemini AI Assessment'}</h3>
              <p style="margin: 0; font-size: 13px; color: #3730a3; line-height: 1.4;">${verdictText}</p>
            </td>
          </tr>
        </table>
      </div>

      <div class="pdf-section">
        <h3 style="font-size: 14px; color: #047857; margin: 0 0 6px 0; text-transform: uppercase; letter-spacing: 0.5px;">
          🌟 ${currentLang === 'uk' ? 'Сильні сторони:' : 'Key Strengths:'}
        </h3>
        <ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #334155;">
          ${strengths.map(s => `<li style="margin-bottom: 3px;">${s}</li>`).join('')}
        </ul>
      </div>

      <div class="pdf-section">
        <h3 style="font-size: 14px; color: #b45309; margin: 0 0 6px 0; text-transform: uppercase; letter-spacing: 0.5px;">
          ⚠️ ${currentLang === 'uk' ? 'Зони для вдосконалення:' : 'Improvement Areas:'}
        </h3>
        <ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #334155;">
          ${improvements.map(imp => `<li style="margin-bottom: 3px;">${imp}</li>`).join('')}
        </ul>
      </div>

      ${rewriteText ? `
      <div class="pdf-section" style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 12px 14px;">
        <h3 style="font-size: 13px; color: #166534; margin: 0 0 6px 0; text-transform: uppercase;">
          ✍️ ${currentLang === 'uk' ? 'Рекомендоване формулювання:' : 'Recommended Rewrite:'}
        </h3>
        <div style="font-size: 12px; color: #14532d; white-space: pre-wrap; line-height: 1.4;">${rewriteText}</div>
      </div>
      ` : ''}

      <div class="pdf-section" style="border-top: 1px dashed #cbd5e1; padding-top: 12px;">
        <h4 style="font-size: 12px; color: #64748b; margin: 0 0 6px 0; text-transform: uppercase;">
          ${currentLang === 'uk' ? 'Текст вашого рішення:' : 'Candidate Submission:'}
        </h4>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px 12px; font-size: 12px; color: #334155; white-space: pre-wrap; line-height: 1.4;">
          ${solutionText}
        </div>
      </div>
    `;

    try {
      if (typeof html2pdf !== 'undefined') {
        const opt = {
          margin: [10, 10, 10, 10],
          filename: `SkillGod_Report_${challenge.category}_${Date.now()}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, logging: false, scrollY: 0, scrollX: 0 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };
        await html2pdf().set(opt).from(printContainer).save();
      } else {
        // Fallback to print window
        const printWin = window.open('', '_blank');
        printWin.document.write('<html><head><title>SkillGod Report</title></head><body>');
        printWin.document.write(printContainer.innerHTML);
        printWin.document.write('</body></html>');
        printWin.document.close();
        printWin.focus();
        printWin.print();
      }
    } catch (err) {
      console.error("PDF generation error:", err);
      alert((currentLang === 'uk' ? 'Не вдалося створити PDF: ' : 'Failed to generate PDF: ') + err.message);
    } finally {
      downloadPdfBtn.disabled = false;
      downloadPdfBtn.innerHTML = originalText;
    }
  });
}

// ---- Filter & Search Handlers ----
filterTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-tab');
  if (!btn) return;
  filterTabs.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentCategory = btn.dataset.category;
  renderChallenges();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderChallenges();
});

// ---- Unique AI Mission Generator ----
// Supports live Gemini API if key is entered, or creative procedural generation pool
async function generateUniqueMission() {
  const categoryChoice = genSkillSelect.value;
  const categories = categoryChoice === 'all' ? ['cv', 'email', 'report', 'soft'] : [categoryChoice];
  const chosenCat = categories[Math.floor(Math.random() * categories.length)];
  const topicContext = genCustomTopic.value.trim();
  const apiKey = (typeof CONFIG !== 'undefined' && CONFIG.GEMINI_API_KEY) ? CONFIG.GEMINI_API_KEY : '';
  const model = (typeof CONFIG !== 'undefined' && CONFIG.GEMINI_MODEL) ? CONFIG.GEMINI_MODEL : 'gemini-1.5-flash';

  // If backend is enabled, request mission from server
  if (typeof CONFIG !== 'undefined' && CONFIG.USE_BACKEND !== false) {
    try {
      const baseUrl = CONFIG.BACKEND_URL || '';
      const res = await fetch(`${baseUrl}/api/generate-mission`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: chosenCat,
          difficulty: selectedDiff,
          topicContext: topicContext
        })
      });

      if (res.ok) {
        const parsed = await res.json();
        return {
          id: `ai-${Date.now()}`,
          category: chosenCat,
          difficulty: selectedDiff,
          timeMinutes: parsed.timeMinutes || 20,
          title: { uk: parsed.titleUk, en: parsed.titleEn },
          desc: { uk: parsed.descUk, en: parsed.descEn },
          skills: parsed.skills || ["Communication", "Soft Skills"],
          isAiGenerated: true
        };
      }
    } catch (err) {
      console.warn("Backend mission generation error, falling back:", err);
    }
  }

  // If Gemini API Key exists directly in frontend config, call Gemini directly
  if (apiKey) {
    try {
      const prompt = `Generate a realistic career soft-skills challenge for a platform for youth.
Category: ${chosenCat} (cv, email, report, or soft)
Difficulty: ${selectedDiff}
Specific Context: ${topicContext || "Modern Tech / Banking Company"}
Respond strictly in JSON format without markdown code fences:
{
  "titleUk": "...",
  "titleEn": "...",
  "descUk": "...",
  "descEn": "...",
  "skills": ["Skill1", "Skill2", "Skill3"],
  "timeMinutes": 20
}`;
      
      const maxTokens = (typeof CONFIG !== 'undefined' && CONFIG.MAX_OUTPUT_TOKENS) ? CONFIG.MAX_OUTPUT_TOKENS : 500;
      const temperature = (typeof CONFIG !== 'undefined' && CONFIG.TEMPERATURE) ? CONFIG.TEMPERATURE : 0.7;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: temperature,
            maxOutputTokens: maxTokens
          }
        })
      });

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleanJson);
        return {
          id: `ai-${Date.now()}`,
          category: chosenCat,
          difficulty: selectedDiff,
          timeMinutes: parsed.timeMinutes || 20,
          title: { uk: parsed.titleUk, en: parsed.titleEn },
          desc: { uk: parsed.descUk, en: parsed.descEn },
          skills: parsed.skills || ["Communication", "Soft Skills"],
          isAiGenerated: true
        };
      }
    } catch (err) {
      console.warn("Gemini direct generation error, falling back to procedural generator:", err);
    }
  }

  // Smart Procedural Generation Engine (guarantees diverse combinations)
  const scenarios = {
    cv: [
      {
        uk: `ATS-оптимізація резюме для ${topicContext || "Fintech компанії"}`,
        en: `ATS Resume Optimization for ${topicContext || "a FinTech Firm"}`,
        descUk: "Переформатуйте блок досвіду, використовуючи метрики XYZ (Accomplished [X] as measured by [Y], by doing [Z]).",
        descEn: "Revamp your experience bullet points strictly using Google's XYZ formula to double your interview conversion rate."
      },
      {
        uk: `Elevator Pitch та секція "About Me" для ${topicContext || "молодого спеціаліста"}`,
        en: `Elevator Pitch & "About Me" Bio for ${topicContext || "an Early Career Talent"}`,
        descUk: "Складіть чітке позиціонування на 3-4 речення: хто ви, ваша цінність для бізнесу та чому саме ця компанія.",
        descEn: "Craft a crisp 3-4 sentence value hook: who you are, business value you deliver, and career mission."
      }
    ],
    email: [
      {
        uk: `Погодження підвищення заробітної плати (${topicContext || "річний Performance Review"})`,
        en: `Salary Negotiation & Performance Review Email (${topicContext || "Annual Cycle"})`,
        descUk: "Складіть офіційний лист тімліду з оглядом ваших досягнень, перевиконаних KPI та пропозицією зустрічі.",
        descEn: "Draft a formal email to leadership highlighting exceeded KPIs and requesting a compensation review discussion."
      },
      {
        uk: `Дипломатична відмова від овертаймів (${topicContext || "гарячий дедлайн"})`,
        en: `Diplomatic Boundary Setting on Overtime (${topicContext || "High-pressure Crunch"})`,
        descUk: "Ввічливо поясніть межі завантаження, запропонуйте пріоритизацію та уникніть професійного вигорання.",
        descEn: "Set clear boundaries assertively and professionally while proposing priority trade-offs."
      }
    ],
    report: [
      {
        uk: `Post-Mortem звіт після невдалого релізу (${topicContext || "сервіс платежів"})`,
        en: `Blameless Post-Mortem Report (${topicContext || "Payment Service Outage"})`,
        descUk: "Опишіть хронологію інциденту, першопричину (Root Cause) та превентивні кроки за принципом No-Blame культури.",
        descEn: "Structure a blameless post-mortem analyzing root cause, business impact, and corrective actions."
      }
    ],
    soft: [
      {
        uk: `Вирішення конфлікту думок щодо архітектури проекту (${topicContext || "між двома розробниками"})`,
        en: `Conflict Mediation on Tech Decision (${topicContext || "Cross-functional Debate"})`,
        descUk: "Знайдіть компроміс між швидкістю запуску та ідеальною якістю, аргументуючи бізнес-цілями.",
        descEn: "Mediate a heated debate by redirecting focus to shared business goals and objective evaluation metrics."
      }
    ]
  };

  const pool = scenarios[chosenCat] || scenarios.cv;
  const picked = pool[Math.floor(Math.random() * pool.length)];

  return {
    id: `ai-${Date.now()}`,
    category: chosenCat,
    difficulty: selectedDiff,
    timeMinutes: selectedDiff === 'junior' ? 15 : (selectedDiff === 'middle' ? 20 : 30),
    title: { uk: picked.uk, en: picked.en },
    desc: { uk: picked.descUk, en: picked.descEn },
    skills: ["AI-Tailored", "Critical Thinking", "Career Success", "Soft Skills"],
    isAiGenerated: true
  };
}

// Modal actions
function openModal() {
  generateModalOverlay.classList.add('active');
}
function closeModal() {
  generateModalOverlay.classList.remove('active');
}

openGenerateModalBtn.addEventListener('click', openModal);
emptyGenBtn.addEventListener('click', openModal);
closeGenModalBtn.addEventListener('click', closeModal);
cancelGenBtn.addEventListener('click', closeModal);

diffButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    diffButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedDiff = btn.dataset.diff;
  });
});

confirmGenBtn.addEventListener('click', async () => {
  genSpinner.style.display = 'inline-block';
  confirmGenBtn.disabled = true;

  try {
    const newMission = await generateUniqueMission();
    challenges.unshift(newMission);
    localStorage.setItem('sg-challenges', JSON.stringify(challenges));
    closeModal();
    renderChallenges();
  } finally {
    genSpinner.style.display = 'none';
    confirmGenBtn.disabled = false;
  }
});

// ---- Settings & Theme Management ----
function openSettings()  {
  settingsOverlay.classList.add('active');
  settingsBtn.classList.add('open');
}
function closeSettings() {
  settingsOverlay.classList.remove('active');
  settingsBtn.classList.remove('open');
}

settingsBtn.addEventListener('click', () => {
  settingsOverlay.classList.contains('active') ? closeSettings() : openSettings();
});
settingsClose.addEventListener('click', closeSettings);
settingsOverlay.addEventListener('click', (e) => {
  if (e.target === settingsOverlay) closeSettings();
});

function applyTheme(theme) {
  currentTheme = theme;
  html.setAttribute('data-theme', theme);
  localStorage.setItem('sg-theme', theme);

  themeLightBtn.classList.toggle('active', theme === 'light');
  themeDarkBtn.classList.toggle('active',  theme === 'dark');
}

themeLightBtn.addEventListener('click', () => applyTheme('light'));
themeDarkBtn.addEventListener('click',  () => applyTheme('dark'));

// ---- Language Application ----
function applyLang(lang) {
  currentLang = lang;
  html.setAttribute('lang', lang);
  localStorage.setItem('sg-lang', lang);

  const t = i18n[lang];

  document.getElementById('badgeTag').textContent            = t.badgeTag;
  document.getElementById('btnGenerateTaskText').textContent = t.btnGenerateTaskText;
  document.getElementById('settingsTitle').textContent       = t.settingsTitle;
  document.getElementById('themeLabel').textContent           = t.themeLabel;
  document.getElementById('langLabel').textContent            = t.langLabel;

  // Modal
  document.getElementById('modalGenTitle').textContent       = t.modalGenTitle;
  document.getElementById('modalGenDesc').textContent        = t.modalGenDesc;
  document.getElementById('lblTargetSkill').textContent      = t.lblTargetSkill;
  document.getElementById('lblDifficulty').textContent       = t.lblDifficulty;
  document.getElementById('lblTopicCustom').textContent      = t.lblTopicCustom;
  document.getElementById('cancelGenBtn').textContent        = t.cancelGenBtn;
  document.getElementById('confirmGenText').textContent      = t.confirmGenText;
  genCustomTopic.placeholder                                 = t.customTopicPlaceholder;

  // Modal select options
  if (genSkillSelect && genSkillSelect.options.length >= 5) {
    genSkillSelect.options[0].text = t.optSkillAll;
    genSkillSelect.options[1].text = t.optSkillCv;
    genSkillSelect.options[2].text = t.optSkillEmail;
    genSkillSelect.options[3].text = t.optSkillReport;
    genSkillSelect.options[4].text = t.optSkillSoft;
  }

  // Workspace Modal (if present)
  const lblWsBrief = document.getElementById('lblWsBrief');
  if (lblWsBrief) lblWsBrief.textContent = t.lblWsBrief;
  const lblWsRequirements = document.getElementById('lblWsRequirements');
  if (lblWsRequirements) lblWsRequirements.textContent = t.lblWsRequirements;
  const lblWsExtraCriteria = document.getElementById('lblWsExtraCriteria');
  if (lblWsExtraCriteria) lblWsExtraCriteria.textContent = t.lblWsExtraCriteria;
  const critMap = {
    tone: t.critTone,
    metrics: t.critMetrics,
    conciseness: t.critConciseness,
    empathy: t.critEmpathy,
    cta: t.critCta
  };
  document.querySelectorAll('[data-criterion-label]').forEach(el => {
    const key = el.getAttribute('data-criterion-label');
    if (critMap[key]) el.textContent = critMap[key];
  });
  const lblWsTipsTitle = document.getElementById('lblWsTipsTitle');
  if (lblWsTipsTitle) lblWsTipsTitle.textContent = t.lblWsTipsTitle;
  const wsTipsText = document.getElementById('wsTipsText');
  if (wsTipsText) wsTipsText.textContent = t.wsTipsText;
  const lblWsEditor = document.getElementById('lblWsEditor');
  if (lblWsEditor) lblWsEditor.textContent = t.lblWsEditor;
  const wsUserSolution = document.getElementById('wsUserSolution');
  if (wsUserSolution) wsUserSolution.placeholder = t.wsPlaceholder;
  const wsClearBtn = document.getElementById('wsClearBtn');
  if (wsClearBtn) wsClearBtn.textContent = t.wsClearBtn;
  const wsSubmitBtnText = document.getElementById('wsSubmitBtnText');
  if (wsSubmitBtnText) wsSubmitBtnText.textContent = t.wsSubmitBtnText;
  const reviewVerdictTitle = document.getElementById('reviewVerdictTitle');
  if (reviewVerdictTitle) reviewVerdictTitle.textContent = t.reviewVerdictTitle;
  const lblReviewStrengths = document.getElementById('lblReviewStrengths');
  if (lblReviewStrengths) lblReviewStrengths.textContent = t.lblReviewStrengths;
  const lblReviewImprovements = document.getElementById('lblReviewImprovements');
  if (lblReviewImprovements) lblReviewImprovements.textContent = t.lblReviewImprovements;
  const lblReviewRewrite = document.getElementById('lblReviewRewrite');
  if (lblReviewRewrite) lblReviewRewrite.textContent = t.lblReviewRewrite;
  const lblWsShareBtn = document.getElementById('lblWsShareBtn');
  if (lblWsShareBtn) lblWsShareBtn.textContent = t.lblWsShareBtn;
  const lblWsShareUrlBtn = document.getElementById('lblWsShareUrlBtn');
  if (lblWsShareUrlBtn) lblWsShareUrlBtn.textContent = t.lblWsShareUrlBtn;
  const lblShareResultUrlBtn = document.getElementById('lblShareResultUrlBtn');
  if (lblShareResultUrlBtn) lblShareResultUrlBtn.textContent = t.lblShareResultUrlBtn;
  const btnImportTaskText = document.getElementById('btnImportTaskText');
  if (btnImportTaskText) btnImportTaskText.textContent = t.btnImportTaskText;
  const lblDownloadPdfBtn = document.getElementById('lblDownloadPdfBtn');
  if (lblDownloadPdfBtn) lblDownloadPdfBtn.textContent = t.lblDownloadPdfBtn;

  // Hero
  const heroPillEl = document.getElementById('heroPillText');
  if (heroPillEl) heroPillEl.textContent = t.heroPillText;
  document.getElementById('heroHeading').innerHTML           = t.heroHeading;
  document.getElementById('heroSubheading').textContent      = t.heroSubheading;
  document.getElementById('statTotalLabel').textContent      = t.statTotalLabel;
  document.getElementById('statCategoriesLabel').textContent = t.statCategoriesLabel;
  document.getElementById('statAiMentorLabel').textContent   = t.statAiMentorLabel;

  // Toolbar
  searchInput.placeholder                                    = t.searchPlaceholder;
  document.getElementById('tabAll').textContent              = t.tabAll;
  document.getElementById('tabCv').textContent               = t.tabCv;
  document.getElementById('tabEmail').textContent            = t.tabEmail;
  document.getElementById('tabReport').textContent           = t.tabReport;
  document.getElementById('tabSoft').textContent             = t.tabSoft;

  // Empty state
  document.getElementById('emptyTitle').textContent          = t.emptyTitle;
  document.getElementById('emptyDesc').textContent           = t.emptyDesc;
  document.getElementById('emptyGenBtn').textContent         = t.emptyGenBtn;

  // Footer
  document.getElementById('footerTagline').textContent       = t.footerTagline;

  // Theme buttons
  themeLightBtn.querySelector('[data-i18n="light"]').textContent = t.light;
  themeDarkBtn.querySelector('[data-i18n="dark"]').textContent   = t.dark;

  // Active lang buttons
  langBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  renderChallenges();
}

langBtns.forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// ---- Handle Initial URL Routing / Embedded State ----
function initUrlRouting() {
  function handleRoute() {
    let hash = '';
    const path = window.location.pathname;

    // Check pathname: /task/<hash> or task/<hash>
    const taskPathMatch = path.match(/\/task\/([^/?#]+)/);
    if (taskPathMatch && taskPathMatch[1]) {
      hash = taskPathMatch[1];
    } else if (window.location.hash) {
      // Check location.hash: #/task/<hash> or #task/<hash> or #<hash>
      const hashMatch = window.location.hash.match(/#(?:\/?task\/)?([^/?#]+)/);
      if (hashMatch && hashMatch[1]) {
        hash = hashMatch[1];
      }
    }

    if (!hash) return;

    // Decode state
    const data = decodeStateFromUrlHash(hash);
    if (!data || !data.task) return;

    if (data.criteria && typeof data.criteria === 'object') {
      extraCriteriaState = { ...extraCriteriaState, ...data.criteria };
      try {
        localStorage.setItem('skillgod_extra_criteria', JSON.stringify(extraCriteriaState));
      } catch (_) {}
      syncExtraCriteriaUI();
    }

    const taskData = data.task;
    const challengeObj = {
      id: taskData.id || ('shared-' + Date.now()),
      category: taskData.category || 'soft',
      difficulty: taskData.difficulty || 'junior',
      timeMinutes: taskData.timeMinutes || 20,
      title: typeof taskData.title === 'string' ? { uk: taskData.title, en: taskData.title } : (taskData.title || { uk: 'Завдання', en: 'Challenge' }),
      desc: typeof taskData.desc === 'string' ? { uk: taskData.desc, en: taskData.desc } : (taskData.desc || { uk: '', en: '' }),
      skills: Array.isArray(taskData.skills) ? taskData.skills : ['Career Skill'],
      isAiGenerated: taskData.isAiGenerated !== undefined ? taskData.isAiGenerated : true
    };

    // If challenge isn't in current list, insert it at top
    const existingIdx = challenges.findIndex(c => c.id === challengeObj.id);
    if (existingIdx === -1) {
      challenges.unshift(challengeObj);
      renderChallenges();
    } else {
      challenges[existingIdx] = challengeObj;
    }

    // Open workspace with saved solution and evaluation review
    window.startChallenge(challengeObj.id, {
      solutionText: data.solution || '',
      review: data.review || null,
      fromUrl: true
    });
  }

  // Listen to popstate (back/forward)
  window.addEventListener('popstate', (e) => {
    if (!window.location.pathname.startsWith('/task/') && !window.location.hash.includes('task/')) {
      closeWorkspace();
    } else {
      handleRoute();
    }
  });

  // Listen to hashchange
  window.addEventListener('hashchange', handleRoute);

  // Initial call on load
  handleRoute();
}

// ---- Initialization ----
applyTheme(currentTheme);
applyLang(currentLang);
renderChallenges();
initUrlRouting();
