/**
 * Maxim Sitov portfolio — plain JavaScript, editable content.
 * Replace the project placeholders and pending URLs in SETTINGS before publishing.
 */
const SETTINGS = {
  email: 'sitov.maxim@gmail.com',
  socials: {
    Behance: 'https://www.behance.net/mskw0w',
    Dribbble: 'https://dribbble.com/mskw0w',
    LinkedIn: 'https://www.linkedin.com/in/mskw0w/',
    Telegram: 'https://t.me/mskw0w'
  },
  reviewLinks: {
    irina: 'https://www.linkedin.com/in/mskw0w/details/recommendations/?detailScreenTabIndex=0',
    anton: 'https://www.linkedin.com/in/mskw0w/details/recommendations/?detailScreenTabIndex=0'
  }
};

// Published project previews. Case links can be added when the full case studies are ready.
// Figma Preview variants: use these exact proportions at every breakpoint.
const COVER_FORMATS = Object.freeze({
  tall: { width: 452, height: 678 },
  medium: { width: 452, height: 516 },
  wide: { width: 452, height: 254 },
  landscape: { width: 480, height: 316 }
});
const PROJECTS = [
  {
    "id": "coinask",
    "name": {
      "ru": "Coinask",
      "en": "Coinask"
    },
    "type": {
      "ru": "Fintech / AI",
      "en": "Fintech / AI"
    },
    "href": "",
    "image": "assets/projects/posters/coinask-v2.jpg",
    "title": {
      "ru": "Понятная картина криптопортфеля",
      "en": "A clearer picture of a crypto portfolio"
    },
    "description": {
      "ru": "Портфельная аналитика: состав активов, диверсификация, риски и неиспользуемый капитал.",
      "en": "Portfolio analytics covering asset allocation, diversification, risk and idle capital."
    },
    "column": 1,
    "coverFormat": "tall",
    "video": "assets/projects/videos/coinask-preview-v2.mp4",
    "videoWidth": 1080,
    "videoHeight": 1620,
    "videoBackground": "#f5f5f5"
  },
  {
    "id": "tribe",
    "href": "",
    "image": "assets/projects/Tribe.png",
    "name": {
      "ru": "Tribe",
      "en": "Tribe"
    },
    "type": {
      "ru": "Community / UI Concept",
      "en": "Community / UI Concept"
    },
    "title": {
      "ru": "Новый взгляд на интерфейс сообществ",
      "en": "Rethinking the community interface"
    },
    "description": {
      "ru": "Концепт обновления ленты, навигации и брендинга сообществ в светлой и тёмной темах.",
      "en": "A UI refresh concept for community feeds, navigation and branding in light and dark themes."
    },
    "column": 2,
    "coverFormat": "wide"
  },
  {
    "id": "ictools",
    "name": {
      "ru": "ICTools",
      "en": "ICTools"
    },
    "type": {
      "ru": "B2B / Production Tools",
      "en": "B2B / Production Tools"
    },
    "href": "",
    "image": "assets/projects/ICTools.png",
    "title": {
      "ru": "Задачи, версии и публикация в одном процессе",
      "en": "Connecting tasks, versions and publishing"
    },
    "description": {
      "ru": "Инструменты для художников: подготовка сцен, проверка качества и передача ассетов команде.",
      "en": "Tools for artists to prepare scenes, run quality checks and publish assets for their team."
    },
    "column": 3,
    "coverFormat": "medium"
  },
  {
    "id": "quivar",
    "name": {
      "ru": "QuivAR",
      "en": "QuivAR"
    },
    "type": {
      "ru": "Sports / Mobile App",
      "en": "Sports / Mobile App"
    },
    "href": "",
    "image": "assets/projects/QuivAR.png",
    "title": {
      "ru": "Стрельба из лука с дополненной реальностью",
      "en": "Augmented reality for archery practice"
    },
    "description": {
      "ru": "Сканирование мишеней, анализ выстрелов и результаты тренировок в мобильном приложении.",
      "en": "A mobile app for target scanning, shot analysis and tracking practice results."
    },
    "column": 1,
    "coverFormat": "medium"
  },
  {
    "id": "vprognoze-web",
    "name": {
      "ru": "ВПрогнозе",
      "en": "Vprognoze"
    },
    "type": {
      "ru": "Sports / Web & Mobile",
      "en": "Sports / Web & Mobile"
    },
    "href": "",
    "image": "assets/projects/VPROGNOZE - Web.png",
    "title": {
      "ru": "Спортивные прогнозы и статистика авторов",
      "en": "Sports predictions and forecaster statistics"
    },
    "description": {
      "ru": "Веб- и мобильные интерфейсы: лента прогнозов, профили и показатели авторов.",
      "en": "Web and mobile interfaces for prediction feeds, profiles and forecaster statistics."
    },
    "column": 2,
    "mobileImage": "assets/projects/VP - Mobile.png",
    "coverFormat": "medium"
  },
  {
    "id": "fatra",
    "href": "./fatra.html",
    "image": "assets/projects/posters/fatra-v3.jpg",
    "name": {
      "ru": "FATRA",
      "en": "FATRA"
    },
    "type": {
      "ru": "Fintech / Web Design",
      "en": "Fintech / Web Design"
    },
    "title": {
      "ru": "Как объяснить сложную инвестиционную модель",
      "en": "Making a complex investment model easier to understand"
    },
    "description": {
      "ru": "Сайт токенизированной кредитной платформы в GCC: модель финансирования бизнеса и информация для инвесторов.",
      "en": "A website for a tokenized SME credit platform in the GCC, explaining its model and investor offering."
    },
    "column": 3,
    "coverFormat": "landscape",
    "video": "assets/projects/videos/fatra-preview-v3-1920.mp4",
    "videoCompact": "assets/projects/videos/fatra-preview-v3-960.mp4",
    "videoWidth": 1920,
    "videoHeight": 1264,
    "videoBackground": "#ffffff"
  },
  {
    "id": "element360",
    "name": {
      "ru": "Element360",
      "en": "Element360"
    },
    "type": {
      "ru": "Real Estate / Web Design",
      "en": "Real Estate / Web Design"
    },
    "href": "",
    "image": "assets/projects/Element360.png",
    "title": {
      "ru": "Недвижимость в контексте района",
      "en": "Property in its neighbourhood context"
    },
    "description": {
      "ru": "Сайт недвижимости в Дубае: объекты, инфраструктура и особенности района.",
      "en": "A Dubai real estate website presenting properties, local amenities and neighbourhood details."
    },
    "column": 2,
    "coverFormat": "wide"
  }
];
const ARCHIVE_PROJECTS = [
  {
    "id": "reachgoals",
    "name": {
      "en": "ReachGoals",
      "ru": "ReachGoals"
    },
    "type": {
      "en": "Productivity / Mobile App",
      "ru": "Productivity / Mobile App"
    },
    "href": "",
    "image": "assets/projects/ReachGoals.png",
    "title": {
      "ru": "Привычки и личные цели",
      "en": "Habits and personal goals"
    },
    "description": {
      "ru": "Интерфейс трекера привычек.",
      "en": "A habit tracker interface."
    },
    "coverFormat": "wide"
  },
  {
    "id": "juicybet",
    "name": {
      "en": "JuicyBet",
      "ru": "JuicyBet"
    },
    "type": {
      "en": "Web3 / Web App",
      "ru": "Web3 / Web App"
    },
    "href": "",
    "image": "assets/projects/JuicyBet.png",
    "title": {
      "ru": "Ставки в Web3",
      "en": "Betting in Web3"
    },
    "description": {
      "ru": "Интерфейс платформы ставок в экосистеме Web3.",
      "en": "A betting platform interface for the Web3 ecosystem."
    },
    "coverFormat": "wide"
  }
];
const ALL_PROJECTS = [...PROJECTS, ...ARCHIVE_PROJECTS];
const MOBILE_PROJECTS = ['coinask', 'fatra', 'ictools'].map(id => PROJECTS.find(project => project.id === id));

// Set local src/full paths when the four original photographs are ready.
// Empty Figma containers remain decorative and do not open an empty Lightbox.
const HERO_PHOTOS = [
  { src: '', alt: { en: 'Photo 1', ru: 'Фото 1' } },
  { src: '', alt: { en: 'Photo 2', ru: 'Фото 2' } },
  { src: '', alt: { en: 'Photo 3', ru: 'Фото 3' } },
  { src: '', alt: { en: 'Photo 4', ru: 'Фото 4' } }
];

const COPY = {
  en: {
    skipLink: 'Skip to content',
    navHome: 'Home', allProjectsLabel: 'All projects',
    allProjectsTitle: 'Interfaces shaped by\nwhat people do.',
    allProjectsDescription: 'Mobile apps, web platforms and tools for teams.\nDifferent industries, user needs and levels of complexity.',
    menuProjects:'9 projects', menuYears:'10+ years', menuAboutHint:'A little more', menuAbout:'About me', letsTalk:"Let's talk.", expandText:'Show more', collapseText:'Show less',
    navCv: 'CV', navWork: 'Selected Work', navExperience: 'Experience', navAbout: 'About',
    heroTitle: "Hey there, I'm Max",
    heroSubtitle: "I've spent the last 10+ years designing digital products,\nfrom mobile apps and AI tools to complex enterprise platforms.\nYou can explore some of my favourite projects below.",
    heroBackground: 'Along the way, I\'ve worked on projects for Disney and UNICEF, designed products across entertainment, technology and enterprise software at <a href="https://icvr.io/" target="_blank" rel="noopener noreferrer">ICVR</a>, and explored AI and fintech at <a href="https://coinask.ai/" target="_blank" rel="noopener noreferrer">Coinask</a>.',
    heroCurrent: 'I\'m currently designing a secure, collaborative<br class="desktop-break"> note-taking app at <a href="https://fixnote.space/" target="_blank" rel="noopener noreferrer">FixNote</a>. I care as much about how things<br class="desktop-break"> work as how they look.',
    heroTelegram: "Let's talk on Telegram", heroEmail: 'or email me', heroAvailability: 'Open to full-time roles and select freelance work',
    footerCredit: 'Designed and built by me', footerUpdated: 'Last updated 13 Dec 2026',
    tags: ['AI Interfaces', 'Fintech & Crypto', 'Enterprise Tools', 'Complex Workflows', 'Data Visualization', 'Design Systems', 'Interaction Design'],
    workTitle: 'Selected Work',
    workSubtitle: 'Shipped products, early concepts,\nand design explorations across different industries.',
    viewAll: 'Show all projects', showLess: 'Show fewer projects',
    experienceTitle: '10+ years<br>of design experience.',
    experienceSubtitle: "Over the years, I've worked with startups, product teams,\nand international companies, designing everything from early\nconcepts to complex digital platforms.",
    reviewsTitle: "From people<br>I've worked with.",
    reviewsSubtitle: "A few words from colleagues and people\nI've had the chance to collaborate with over the years.",
    backTop: 'Back to top ↑',
    projectsLabel: 'Selected projects',
    experience: [
      {
        company: 'Craftology',
        roles: [
          ['Product Designer', '2026 – present'],
          ['Senior UX Designer', '2020 – 2023'],
          ['UX/UI Designer', '2019 – 2020']
        ],
        paragraphs: [
          'Led the design of ICTools, a suite of tools for automating workflows for artists and production teams in the gaming and animation industries. Designed interfaces for task management and production workflows, and built the design system from the ground up.',
          'Worked on Walle, a platform for accessing, testing, and integrating AI models through cloud infrastructure and ComfyUI. Designed the user experience and design system for the product.',
          'Designed the entire QuivAR mobile app for augmented reality archery training. Created user flows for target scanning, shot analysis, and tracking results from training sessions and online competitions.',
          'Also designed interfaces for virtual environments and web platforms, as well as educational materials and presentations for international conferences.'
        ]
      },
      {
        company: 'Coinask',
        roles: [['Lead Product Designer', '2025 – 2026']],
        paragraphs: [
          "Worked on an AI-powered platform for cryptocurrency market analysis, monitoring and analyzing users' holdings, and managing assets through integrations with crypto exchanges.",
          'Designed an interactive widget system for managing assets and performing transactions through connected exchanges. Formulated product hypotheses to improve analytics and user experience. Created the visual identity and UI concept for the MVP.'
        ]
      },
      {
        company: 'DELVE — Data Action Company',
        roles: [['Creative Designer', '2017 – 2018']],
        paragraphs: [
          'Developed visual concepts and advertising materials for international brands, including AT&T, Adorama, and UNICEF. Created graphics for digital advertising campaigns and social media.',
          'Collaborated with the analytics team to evaluate campaign performance and used the findings to refine visual design solutions.'
        ]
      }
    ],
    reviews: [
      {
        id: 'irina', name: 'Irina V. Voronina', position: 'Senior IT Project Manager & Product Owner', avatar: './assets/irina.png?v=20261122-figma-sync',
        paragraphs: [
          'Max produces great UI designs - there is no doubt about that. And he produces them fast when a strict deadline is set and timely reviews are provided.',
          "Although sometimes particular details might be missing but those were usually corrected instantly during our review sessions. We worked together on two major projects, and I think the second one really contributed to Max's growth as a designer and Figma user :)",
          'I can confirm that designing applications as well as presentations is something he can do very well, and I plan to collaborate with him in the future if any of my projects require a designer.'
        ]
      },
      {
        id: 'anton', name: 'Anton Lipkanou', position: 'DELVE President / Performance Expert', avatar: './assets/anton.png?v=20261122-figma-sync',
        paragraphs: [
          'Maxim is a solid, dedicated, hard-working designer. While he was working in my team, I always knew I can lean on him.',
          'Moreover, due to his international experience and exposure to multiple ways of running a business while being both on the brand and consulting sides of the equation, he gets the under-the-hood architecture - which includes stressful, fast-paced environment and constant balancing between doing what the client wants - and what she really needs.',
          'His proactiveness and readiness to go the extra mile to educate the client helped us in building the strong, long-lasting relations.',
          "I would encourage everybody to consider Maxim as an addition to your team, and please don't hesitate to reach out to me directly for more details."
        ]
      }
    ]
  },
  ru: {
    skipLink: 'Перейти к содержимому',
    navHome: 'На главную', allProjectsLabel: 'Все проекты',
    allProjectsTitle: 'Интерфейсы вокруг того,\nчто делают люди.',
    allProjectsDescription: 'Мобильные приложения, веб-сервисы и инструменты для команд.\nРазные индустрии, пользовательские сценарии и масштабы задач.',
    menuProjects:'9 проектов', menuYears:'10+ лет', menuAboutHint:'Чуть больше', menuAbout:'Обо мне', letsTalk:'Давай обсудим.', expandText:'Подробнее', collapseText:'Свернуть',
    navCv: 'Резюме', navWork: 'Проекты', navExperience: 'Опыт', navAbout: 'Обо мне',
    heroTitle: 'Привет, я Макс',
    heroSubtitle: 'Больше 10 лет я проектирую цифровые продукты: от мобильных приложений и AI-инструментов до сложных корпоративных платформ. Ниже — несколько моих любимых проектов.',
    heroBackground: 'За это время я работал над проектами для Disney и UNICEF, проектировал продукты для индустрии развлечений, технологий и корпоративного ПО в <a href="https://icvr.io/" target="_blank" rel="noopener noreferrer">ICVR</a> и исследовал AI и финтех в <a href="https://coinask.ai/" target="_blank" rel="noopener noreferrer">Coinask</a>.',
    heroCurrent: 'Сейчас я проектирую безопасное приложение для совместной работы с заметками в <a href="https://fixnote.space/" target="_blank" rel="noopener noreferrer">FixNote</a>. Для меня одинаково важно, как продукт работает и как он выглядит.',
    heroTelegram: 'Написать в Telegram', heroEmail: 'или на почту', heroAvailability: 'Открыт к работе в команде и отдельным фриланс-проектам',
    footerCredit: 'Дизайн и разработка — мои', footerUpdated: 'Обновлено 13 дек. 2026',
    tags: ['AI-интерфейсы', 'Финтех и крипто', 'Корпоративные инструменты', 'Сложные сценарии', 'Визуализация данных', 'Дизайн-системы', 'Дизайн взаимодействия'],
    workTitle: 'Избранные проекты',
    workSubtitle: 'Реализованные продукты, ранние концепции\nи дизайн-исследования из разных индустрий.',
    viewAll: 'Смотреть все работы', showLess: 'Свернуть проекты',
    experienceTitle: 'Более 10 лет<br>в дизайне.',
    experienceSubtitle: 'Работал со стартапами, продуктовыми командами\nи международными компаниями — от первых концепций\nдо сложных цифровых платформ.',
    reviewsTitle: 'От тех, с кем<br>я работал.',
    reviewsSubtitle: 'Несколько слов от коллег и людей,\nс которыми мне довелось сотрудничать.',
    backTop: 'Наверх ↑',
    projectsLabel: 'Избранные проекты',
    experience: [
      {
        company: 'Craftology',
        roles: [
          ['Product Designer', '2026 – настоящее время'],
          ['Senior UX Designer', '2020 – 2023'],
          ['UX/UI Designer', '2019 – 2020']
        ],
        paragraphs: [
          'Руководил дизайном ICTools — набора инструментов для автоматизации процессов художников и производственных команд в игровой и анимационной индустриях. Проектировал интерфейсы управления задачами и производственными процессами, создал дизайн-систему с нуля.',
          'Работал над Walle — платформой для доступа, тестирования и интеграции AI-моделей через облачную инфраструктуру и ComfyUI. Проектировал пользовательский опыт и дизайн-систему продукта.',
          'Спроектировал мобильное приложение QuivAR для тренировок по стрельбе из лука с дополненной реальностью: от сканирования мишеней до анализа выстрелов и отслеживания результатов тренировок и соревнований.',
          'Также создавал интерфейсы виртуальных окружений и веб-платформ, образовательные материалы и презентации для международных конференций.'
        ]
      },
      {
        company: 'Coinask',
        roles: [['Lead Product Designer', '2025 – 2026']],
        paragraphs: [
          'Работал над AI-платформой для анализа криптовалютного рынка, мониторинга и аналитики активов пользователей, а также управления ими через интеграции с криптобиржами.',
          'Разработал систему интерактивных виджетов для управления активами и совершения операций через подключённые биржи. Формулировал продуктовые гипотезы для улучшения аналитики и пользовательского опыта. Создал визуальную айдентику и UI-концепцию MVP.'
        ]
      },
      {
        company: 'DELVE — Data Action Company',
        roles: [['Creative Designer', '2017 – 2018']],
        paragraphs: [
          'Разрабатывал визуальные концепции и рекламные материалы для международных брендов, включая AT&T, Adorama и UNICEF. Создавал графику для цифровых рекламных кампаний и социальных сетей.',
          'Вместе с аналитической командой оценивал эффективность кампаний и на основе результатов совершенствовал визуальные решения.'
        ]
      }
    ],
    reviews: [
      {
        id: 'irina', name: 'Irina V. Voronina', position: 'Senior IT Project Manager & Product Owner', avatar: './assets/irina.png?v=20261122-figma-sync',
        paragraphs: [
          'Макс создаёт отличные интерфейсы, в этом нет никаких сомнений. Причём делает это быстро, когда сроки чётко определены, а обратная связь поступает вовремя.',
          'Иногда отдельные детали требовали доработки, но обычно мы исправляли их прямо во время обсуждений. Мы вместе работали над двумя крупными проектами, и, думаю, второй из них очень помог Максу вырасти как дизайнеру и пользователю Figma :)',
          'Могу подтвердить, что ему одинаково хорошо удаются и приложения, и презентации. Я планирую сотрудничать с ним снова, если для моих проектов понадобится дизайнер.'
        ]
      },
      {
        id: 'anton', name: 'Anton Lipkanou', position: 'DELVE President / Performance Expert', avatar: './assets/anton.png?v=20261122-figma-sync',
        paragraphs: [
          'Максим — надёжный, ответственный и трудолюбивый дизайнер. Пока он работал в моей команде, я всегда знал, что могу на него положиться.',
          'Благодаря международному опыту и работе как на стороне брендов, так и в консалтинге, Максим понимает внутреннюю логику бизнеса: быстрый темп, стрессовые ситуации и постоянный баланс между тем, что клиент хочет, и тем, что ему действительно нужно.',
          'Его инициативность и готовность разбираться в задачах глубже, помогая клиентам лучше понять решения, позволяли нам выстраивать крепкие и долгосрочные отношения.',
          'Я бы рекомендовал Максима любой команде и буду рад лично рассказать о нём подробнее.'
        ]
      }
    ]
  }
};


const $ = (selector) => document.querySelector(selector);
const IS_PROJECTS_PAGE = document.body.dataset.page === 'projects';
const IS_CASE_PAGE = document.body.dataset.page === 'case';
const IS_HOME_PAGE = !IS_PROJECTS_PAGE && !IS_CASE_PAGE;
// Each case page ships its own copy file, loaded before this script.
if (window.CASE_COPY) for (const key of Object.keys(COPY)) Object.assign(COPY[key], window.CASE_COPY[key]);
let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('portfolio-lang') || 'en'; } catch(e) {}
let locale = (new URLSearchParams(location.search).get('lang') || savedLanguage) === 'ru' ? 'ru' : 'en';
let cleanupProjectMedia = () => {};
const pausedPreviews = new Set();
const text = (value) => document.createTextNode(value);

function figmaIcon(name) {
  const icon = document.createElement('img');
  icon.src = `./assets/figma/${name}.svg`;
  icon.width = 16; icon.height = 16; icon.alt = '';
  return icon;
}

function renderHeroPhotos() {
  $('#hero-extra-photos').replaceChildren(...HERO_PHOTOS.map((photo, index) => {
    const tile = document.createElement(photo.src ? 'button' : 'div');
    tile.className = `hero-photo hero-photo--extra hero-photo--${index + 1}${photo.src ? '' : ' hero-photo--placeholder'}`;
    tile.style.setProperty('--photo-index', index + 1);
    if (photo.src) {
      tile.type = 'button';
      tile.dataset.photoIndex = index;
      tile.setAttribute('aria-haspopup', 'dialog');
      tile.setAttribute('aria-label', (locale === 'ru' ? 'Открыть: ' : 'Open: ') + photo.alt[locale]);
      const img = document.createElement('img');
      img.src = photo.src; img.alt = ''; img.width = 124; img.height = 124;
      tile.append(img);
    } else tile.setAttribute('aria-hidden', 'true');
    return tile;
  }));
}

function setupHeroPhotos() {
  const group = $('#hero-photos');
  const dialog = $('#photo-lightbox');
  let photoIndex = 0;
  let opener = null;
  let firstTouch = false;
  function expand(value) { group.classList.toggle('is-expanded', value); }
  function sizePhotos() {
    const size = Math.min(124, (group.clientWidth - 48) / 5);
    group.style.setProperty('--photo-step', `${size + 12}px`);
    group.style.setProperty('--photo-scale', size / 124);
  }
  new ResizeObserver(sizePhotos).observe(group);
  sizePhotos();
  group.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') expand(true); });
  group.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !group.contains(document.activeElement)) expand(false);
  });
  group.addEventListener('focusin', () => expand(true));
  group.addEventListener('focusout', event => {
    if (!group.contains(event.relatedTarget) && !group.matches(':hover')) expand(false);
  });
  group.addEventListener('pointerdown', event => {
    firstTouch = event.pointerType !== 'mouse' && !group.classList.contains('is-expanded');
    if (firstTouch) {
      expand(true);
      // Avoid focusing/opening the tile during the initial touch.
      event.preventDefault();
    }
  });
  group.addEventListener('pointercancel', () => { firstTouch = false; });
  group.addEventListener('click', event => {
    if (firstTouch) { firstTouch = false; return; }
    expand(true);
    const tile = event.target.closest('[data-photo-index]');
    if (!tile) return;
    photoIndex = Number(tile.dataset.photoIndex);
    opener = tile;
    showPhoto();
    document.body.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`;
    dialog.showModal();
    $('#lightbox-close').focus({ preventScroll: true });
  });
  group.addEventListener('keydown', event => {
    if (event.key === 'Escape') { expand(false); group.blur(); }
    if (event.target === group && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault(); expand(true);
      group.querySelector('button')?.focus({ preventScroll: true });
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!group.contains(event.target) && !dialog.open) expand(false);
  });
  function showPhoto() {
    const photo = HERO_PHOTOS[photoIndex];
    if (!photo?.src) return;
    const available = HERO_PHOTOS.filter(item => item.src);
    $('#lightbox-image').src = photo.full || photo.src;
    $('#lightbox-image').alt = photo.alt[locale];
    $('#lightbox-caption').textContent = photo.alt[locale];
    $('#lightbox-counter').textContent = `${available.indexOf(photo) + 1} / ${available.length}`;
    $('#lightbox-prev').hidden = $('#lightbox-next').hidden = available.length < 2;
  }
  function movePhoto(direction) {
    const available = HERO_PHOTOS.map((photo, index) => photo.src ? index : -1).filter(index => index >= 0);
    photoIndex = available[(available.indexOf(photoIndex) + direction + available.length) % available.length];
    showPhoto();
  }
  $('#lightbox-prev').addEventListener('click', () => movePhoto(-1));
  $('#lightbox-next').addEventListener('click', () => movePhoto(1));
  $('#lightbox-close').addEventListener('click', () => dialog.close());
  let backdropPress = false;
  dialog.addEventListener('pointerdown', event => { backdropPress = event.target === dialog; });
  dialog.addEventListener('click', event => { if (backdropPress && event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); movePhoto(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  dialog.addEventListener('close', () => {
    document.body.style.paddingRight = '';
    $('#lightbox-image').removeAttribute('src');
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });
}

function projectCard(project) {
  const outer = document.createElement('article');
  outer.className = `project-card project-card--${project.id}`;
  outer.dataset.project = project.id;
  if (project.column) outer.dataset.column = project.column;
  const format = COVER_FORMATS[project.coverFormat];
  outer.dataset.coverFormat = project.coverFormat;
  outer.style.setProperty('--cover-ratio', `${format.width} / ${format.height}`);
  const cover = document.createElement(project.href ? 'a' : 'div');
  if (project.href) { cover.href = `${project.href}?lang=${locale}`; cover.setAttribute('aria-label', (locale === 'ru' ? 'Открыть кейс ' : 'Open case study: ') + project.name[locale]); }
  cover.className = 'project-card__image';
  let media = cover;
  if (project.video) {
    media = document.createElement('div'); media.className = 'project-card__media';
    media.setAttribute('role', 'group');
    media.setAttribute('aria-label', (locale === 'ru' ? 'Превью ' : 'Preview: ') + project.name[locale]);
    const video = document.createElement('video'); video.className = 'project-card__video';
    video.dataset.src = project.video; video.dataset.project = project.id;
    if (project.videoCompact) video.dataset.srcCompact = project.videoCompact;
    video.poster = project.image; video.width = project.videoWidth; video.height = project.videoHeight;
    video.preload = 'none'; video.autoplay = true; video.loop = true;
    video.muted = true; video.defaultMuted = true; video.playsInline = true;
    video.setAttribute('muted', ''); video.setAttribute('playsinline', ''); video.setAttribute('webkit-playsinline', '');
    video.setAttribute('aria-hidden', 'true');
    cover.style.setProperty('--preview-background', project.videoBackground);
    cover.append(video);
    const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'project-video-toggle';
    toggle.textContent = locale === 'ru' ? 'Воспроизвести' : 'Play';
    media.append(cover, toggle);
  } else {
    const picture = document.createElement('picture');
    if (project.mobileImage) {
      const source = document.createElement('source');
      source.media = '(max-width: 767px)'; source.srcset = project.mobileImage;
      picture.append(source);
    }
    const image = document.createElement('img');
    image.src = project.image; image.alt = project.name[locale]; image.loading = 'lazy';
    picture.append(image); cover.append(picture);
  }
  const meta = document.createElement('div'); meta.className = 'project-card__meta';
  const info = document.createElement('p'); info.className = 'project-card__info';
  const name = document.createElement('span'); name.textContent = project.name[locale];
  const type = document.createElement('span'); type.className = 'project-card__type'; type.textContent = project.type[locale];
  info.append(name, type);
  const title = document.createElement(IS_PROJECTS_PAGE ? 'h2' : 'h3'); title.className = 'project-card__title'; title.textContent = project.title[locale];
  const description = document.createElement('p'); description.className = 'project-card__description'; description.textContent = project.description[locale];
  meta.append(info, title, description);
  if (project.id === 'juicybet') {
    const link = document.createElement('a'); link.className = 'project-card__link';
    link.href = 'https://medium.com/@cryptoblogh2/juicybet-azuro-ecosystem-%D0%BE%D0%B1%D0%B7%D0%BE%D1%80-4-3f84a60ff603';
    link.textContent = locale === 'ru' ? 'Читать на Medium' : 'Read on Medium';
    link.target = '_blank'; link.rel = 'noopener noreferrer'; link.append(figmaIcon('arrow-case')); meta.append(link);
  }
  outer.append(media, meta); return outer;
}
// Video decoding is native; JavaScript only manages visibility and user intent.
// Browsers shrink video without smoothing, so small text breaks up beyond a ~2:1 reduction.
// Use the 960px file while the card covers up to 720 physical pixels.
function previewSource(video) {
  const pixels = video.clientWidth * (window.devicePixelRatio || 1);
  return video.dataset.srcCompact && pixels <= 720 ? video.dataset.srcCompact : video.dataset.src;
}
function setupProjectMedia() {
  const videos = [...$('#project-grid').querySelectorAll('video[data-src]')];
  if (!videos.length) { cleanupProjectMedia = () => {}; return; }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const states = videos.map(video => {
    const id = video.dataset.project;
    const name = ALL_PROJECTS.find(project => project.id === id).name[locale];
    const toggle = video.closest('.project-card__media').querySelector('.project-video-toggle');
    const state = { video, toggle, id, visible: false, manualPlay: false, failed: false };
    function updateControl() {
      const playing = !video.paused && !video.ended;
      toggle.textContent = locale === 'ru' ? (playing ? 'Пауза' : 'Воспроизвести') : (playing ? 'Pause' : 'Play');
      toggle.setAttribute('aria-label', locale === 'ru' ? `${playing ? 'Приостановить' : 'Воспроизвести'} превью ${name}` : `${playing ? 'Pause' : 'Play'} ${name} preview`);
    }
    function sync() {
      if (state.failed) return;
      const play = state.visible && !document.hidden && !pausedPreviews.has(id) && (!reducedMotion.matches || state.manualPlay);
      if (play) {
        if (!video.hasAttribute('src')) video.src = previewSource(video);
        const promise = video.play();
        if (promise) promise.catch(() => updateControl());
      } else video.pause();
      updateControl();
    }
    function togglePlayback(event) {
      event.preventDefault(); event.stopPropagation();
      if (!video.paused) { pausedPreviews.add(id); state.manualPlay = false; }
      else { pausedPreviews.delete(id); state.manualPlay = true; }
      sync();
    }
    function failed() { state.failed = true; toggle.hidden = true; video.pause(); }
    video.addEventListener('play', updateControl); video.addEventListener('pause', updateControl);
    video.addEventListener('error', failed); toggle.addEventListener('click', togglePlayback);
    state.sync = sync;
    state.dispose = () => {
      video.removeEventListener('play', updateControl); video.removeEventListener('pause', updateControl);
      video.removeEventListener('error', failed); toggle.removeEventListener('click', togglePlayback);
      video.pause(); video.removeAttribute('src'); video.load();
    };
    updateControl(); return state;
  });
  const byVideo = new Map(states.map(state => [state.video, state]));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const state = byVideo.get(entry.target);
      state.visible = entry.isIntersecting && entry.intersectionRatio >= .1;
      state.sync();
    });
  }, { threshold: [0, .1] });
  states.forEach(state => observer.observe(state.video));
  const syncAll = () => states.forEach(state => state.sync());
  const motionChanged = () => { states.forEach(state => { state.manualPlay = false; }); syncAll(); };
  document.addEventListener('visibilitychange', syncAll);
  reducedMotion.addEventListener('change', motionChanged);
  cleanupProjectMedia = () => {
    observer.disconnect(); document.removeEventListener('visibilitychange', syncAll);
    reducedMotion.removeEventListener('change', motionChanged); states.forEach(state => state.dispose());
  };
}
function layoutProjectGrid() {
  const grid = $('#project-grid');
  const columns = window.innerWidth >= 1200 ? 3 : window.innerWidth >= 768 ? 2 : 1;
  const heights = Array(columns).fill(0);
  [...grid.children].forEach(item => {
    if (getComputedStyle(item).display === 'none') return;
    const column = columns === 3 && item.dataset.column ? Number(item.dataset.column) - 1 : heights.indexOf(Math.min(...heights));
    item.style.gridColumn = column + 1;
    item.style.gridRowStart = heights[column] + 1;
    const height = Math.ceil(item.getBoundingClientRect().height);
    item.style.gridRowEnd = `span ${height}`;
    heights[column] += height + 32;
  });
}
function renderProjects() {
  if (IS_CASE_PAGE) return;
  cleanupProjectMedia();
  const projects = IS_PROJECTS_PAGE ? ALL_PROJECTS : window.matchMedia('(max-width: 767px)').matches ? MOBILE_PROJECTS : PROJECTS;
  const cards = projects.map(projectCard);
  if (!IS_PROJECTS_PAGE) {
    const card = document.createElement('a');
    card.href = `./projects.html?lang=${locale}`;
    card.className = 'all-projects-card'; card.dataset.column = '3';
    const description = document.createElement('span'); description.className = 'all-projects-card__description';
    description.textContent = locale === 'ru' ? 'Мобильные приложения,\nвеб-сервисы, дизайн-системы\nи эксперименты.' : 'Mobile apps, web platforms,\ndesign systems and experiments.';
    const label = document.createElement('span'); label.className = 'all-projects-card__label';
    label.textContent = locale === 'ru' ? 'Посмотреть все проекты' : 'Explore all projects';
    const count = document.createElement('span'); count.className = 'all-projects-card__count'; count.textContent = ` (${ALL_PROJECTS.length})`; label.append(count);
    const action = document.createElement('span'); action.className = 'all-projects-card__action';
    const arrow = document.createElement('img'); arrow.className = 'all-projects-card__arrow';
    arrow.src = './assets/figma/arrow-all-projects.svg'; arrow.alt = ''; arrow.width = 20; arrow.height = 20;
    action.append(label, arrow); card.append(description, action); cards.push(card);
  }
  $('#project-grid').replaceChildren(...cards);
  setupProjectMedia();
  document.querySelector('[data-i18n=menuProjects]').textContent = `${ALL_PROJECTS.length} ${locale === 'ru' ? 'проектов' : 'projects'}`;
  $('#project-grid').setAttribute('aria-label', IS_PROJECTS_PAGE ? COPY[locale].allProjectsLabel : COPY[locale].projectsLabel);
  requestAnimationFrame(layoutProjectGrid);
}
function renderExperience() {
  const list = $('#experience-list');
  list.replaceChildren();
  COPY[locale].experience.forEach((exp, index) => {
    const item = document.createElement('article');
    item.className = 'experience-item';
    const intro = document.createElement('div');
    const company = document.createElement('h3');
    company.className = 'experience-item__company';
    company.textContent = exp.company;
    const roles = document.createElement('div');
    roles.className = 'experience-item__roles';
    exp.roles.forEach(([role, date]) => {
      const row = document.createElement('div');
      row.className = 'experience-item__role';
      const roleEl = document.createElement('span');
      roleEl.className = 'experience-item__role-name';
      roleEl.textContent = role;
      const dateEl = document.createElement('span');
      dateEl.className = 'experience-item__date';
      dateEl.textContent = date;
      const separator = figmaIcon('dot'); separator.width = 2; separator.height = 2; separator.className = 'experience-item__dot';
      row.append(roleEl,separator,dateEl);
      roles.appendChild(row);
    });
    intro.append(company,roles);
    const detail = document.createElement('div');
    detail.className = 'experience-item__description';
    const full = document.createElement('div');
    full.className='experience-full';full.id='experience-full-'+index;
    exp.paragraphs.forEach(paragraph => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      full.appendChild(p);
    });
    const summary=document.createElement('div');summary.className='experience-summary';
    const short=document.createElement('p');
    const summaries=["Led the design of ICTools, a suite of tools for automating workflows for artists and production teams in the gaming and animation industries.","Worked on an AI-powered platform for cryptocurrency market analysis, monitoring and analyzing users' holdings, and managing assets","Developed visual concepts and advertising materials for international brands, including AT&T, Adorama, and UNICEF. Created graphics for digital advertising"];
    short.textContent=locale==='en'?summaries[index]:exp.paragraphs[0];
    summary.append(short);
    const toggle=document.createElement('button');toggle.type='button';toggle.className='disclosure-toggle';toggle.textContent=COPY[locale].expandText;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',full.id);
    toggle.addEventListener('click',()=>{const open=item.classList.toggle('is-expanded');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?COPY[locale].collapseText:COPY[locale].expandText;});
    detail.append(summary,full,toggle);
    item.append(intro,detail);
    list.appendChild(item);
  });
}
function renderReviews() {
  const list = $('#reviews-list');
  list.replaceChildren();
  COPY[locale].reviews.forEach(review => {
    const item = document.createElement('article');
    item.className = 'review-item';
    const profile = document.createElement('div');
    profile.className = 'review-item__profile';
    const avatar = document.createElement('img');
    avatar.src = review.avatar;
    avatar.alt = '';
    avatar.loading = 'eager';
    avatar.width = 64;
    avatar.height = 64;
    avatar.className = 'review-item__avatar';
    const name = document.createElement('h3');
    name.className = 'review-item__name';
    const nameLink = document.createElement('a');
    nameLink.className = 'review-item__name-link';
    nameLink.href = SETTINGS.reviewLinks[review.id];
    nameLink.target = '_blank'; nameLink.rel = 'noopener noreferrer';
    nameLink.textContent = review.name;
    const nameArrow=figmaIcon('arrow-linkedin');nameArrow.className='review-name-arrow';nameLink.append(nameArrow);
    name.append(nameLink);
    const position = document.createElement('p');
    position.className = 'review-item__position';
    position.textContent = review.position;
    profile.append(avatar,name,position);
    const linkedIn = SETTINGS.reviewLinks[review.id];
    const link = document.createElement(linkedIn ? 'a' : 'span');
    link.textContent = 'LinkedIn';
    link.append(figmaIcon('arrow-linkedin'));
    link.className = 'review-item__linkedin' + (linkedIn ? '' : ' review-item__linkedin--pending');
    if (linkedIn) { link.href = linkedIn; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    profile.appendChild(link);
    const body = document.createElement('div');
    body.className = 'review-item__body';
    const full=document.createElement('div');full.className='review-full';
    review.paragraphs.forEach(paragraph => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      full.appendChild(p);
    });
    const mobile=document.createElement('button');mobile.type='button';mobile.className='review-mobile';mobile.setAttribute('aria-expanded','false');mobile.setAttribute('aria-label',(locale==='en'?'Read full review by ':'Прочитать отзыв: ')+review.name);mobile.textContent=review.paragraphs[0];
    mobile.addEventListener('click',()=>{const open=mobile.getAttribute('aria-expanded')!=='true';mobile.setAttribute('aria-expanded',String(open));mobile.replaceChildren();(open?review.paragraphs:[review.paragraphs[0]]).forEach(t=>{const p=document.createElement('p');p.textContent=t;mobile.append(p);});});
    body.append(full,mobile);
    item.append(profile,body);
    list.appendChild(item);
  });
}
function renderSocialLinks() {
  const desktop=$('#social-links'); desktop.replaceChildren();
  const social=$('#mobile-social-links'); social.replaceChildren();
  const contact=$('#mobile-contact-links'); contact.replaceChildren();
  function entry(label,url,mobile=false){
    const el=document.createElement(url?'a':'span');el.textContent=label;
    if(url){el.href=url;if(!url.startsWith('mailto:')){el.target='_blank';el.rel='noopener noreferrer';}}
    else el.className='nav-link--pending';
    if(mobile){el.classList.add('menu-external');const img=document.createElement('img');img.src='./assets/figma/arrow-menu.svg';img.width=24;img.height=24;img.alt='';el.append(img);}
    return el;
  }
  for(const [label,url] of Object.entries(SETTINGS.socials)){
    desktop.append(entry(label,url));
    (label==='Telegram'?contact:social).append(entry(label,url,true));
  }
  desktop.append(entry(SETTINGS.email,'mailto:'+SETTINGS.email));
  contact.append(entry(SETTINGS.email,'mailto:'+SETTINGS.email,true));
}
function setupCasePage() {
  const links = [...document.querySelectorAll('.case-toc a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const scrollers = document.querySelectorAll('[data-case-scroll]');
  let frame = 0;
  function update() {
    frame = 0;
    const line = Math.min(innerHeight * .4, 400);
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let active = 0;
    sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= line) active = index; });
    if (atEnd) active = sections.length - 1;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', schedule, { passive: true });
  // Wide visuals scroll sideways on narrow screens; make them reachable by keyboard only then.
  const observer = new ResizeObserver(() => {
    scrollers.forEach(element => {
      if (element.scrollWidth > element.clientWidth + 1) { element.tabIndex = 0; element.setAttribute('role', 'region'); }
      else { element.removeAttribute('tabindex'); element.removeAttribute('role'); }
    });
    schedule();
  });
  observer.observe($('#main'));
  scrollers.forEach(element => observer.observe(element));
  update();
}
function applyLanguage(nextLocale) {
  locale = nextLocale;
  const copy = COPY[locale];
  document.documentElement.lang = locale;
  document.querySelectorAll('[data-cv]').forEach(link=>{link.href=locale==='en'?'./assets/CV-EN.pdf':'./assets/CV-RU.pdf';});
  document.title = IS_CASE_PAGE ? `${document.body.dataset.case} — ${locale === 'en' ? 'Maxim Sitov' : 'Максим Ситов'}` : IS_PROJECTS_PAGE ? `${copy.allProjectsTitle.replace(/\n/g, ' ').replace(/\.$/, '')} — ${locale === 'en' ? 'Maxim Sitov' : 'Максим Ситов'}` : (locale === 'en' ? 'Maxim Sitov — Product Designer' : 'Максим Ситов — продуктовый дизайнер');
  document.querySelectorAll('[data-home-section]').forEach(link => { link.href = `./index.html?lang=${locale}#${link.dataset.homeSection}`; });
  if (IS_PROJECTS_PAGE) document.querySelector('meta[name=description]').content = copy.allProjectsDescription.replace(/\n/g, ' ');
  if (IS_CASE_PAGE) document.querySelector('meta[name=description]').content = copy.caseSummary;
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = copy[el.dataset.i18nAlt]; });
  document.querySelectorAll('[data-i18n-label]').forEach(el => { el.setAttribute('aria-label', copy[el.dataset.i18nLabel]); });
  for(const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.dataset.i18n;
    if(key==='experienceTitle' || key==='reviewsTitle') el.innerHTML=copy[key];
    else el.textContent=copy[key];
  }
  if (IS_HOME_PAGE) {
    const ru = locale === 'ru';
    $('#hero-title').textContent=copy.heroTitle;
    $('#hero-subtitle').textContent=copy.heroSubtitle;
    $('#hero-background').innerHTML=copy.heroBackground;
    $('#hero-current').innerHTML=copy.heroCurrent;
    renderHeroPhotos();
    $('#hero-photos').setAttribute('aria-label',ru?'Фотографии Максима. Нажмите, чтобы раскрыть.':'Photos of Max. Press to expand.');
    $('#lightbox-close').setAttribute('aria-label',ru?'Закрыть фото':'Close photo');
    $('#lightbox-prev').setAttribute('aria-label',ru?'Предыдущее фото':'Previous photo');
    $('#lightbox-next').setAttribute('aria-label',ru?'Следующее фото':'Next photo');
  }
  for(const btn of [$('#lang-toggle'),$('#lang-toggle-mobile')]) {
    btn.textContent=locale.toUpperCase();
    btn.setAttribute('aria-label',locale==='en'?'Switch to Russian':'Переключить на английский');
    btn.title=locale==='en'?'Русский':'English';
  }
  const menuOpen=$('#menu-toggle').getAttribute('aria-expanded')==='true';
  $('#menu-toggle').setAttribute('aria-label',locale==='en'?(menuOpen?'Close menu':'Open menu'):(menuOpen?'Закрыть меню':'Открыть меню'));
  renderProjects();
  if (IS_HOME_PAGE) { renderExperience(); renderReviews(); }
  document.dispatchEvent(new Event('languagechange'));
  try { localStorage.setItem('portfolio-lang',locale); } catch(e) {}
  try { const u=new URL(location.href);u.searchParams.set('lang',locale);history.replaceState(null,'',u); } catch(e) {}
}
function setup() {
  $('#year').textContent=String(new Date().getFullYear());
  renderSocialLinks();
  if (IS_HOME_PAGE) setupHeroPhotos();
  $('#lang-toggle').addEventListener('click',()=>applyLanguage(locale==='en'?'ru':'en'));
  $('#lang-toggle-mobile').addEventListener('click',()=>applyLanguage(locale==='en'?'ru':'en'));
  if (!IS_CASE_PAGE) {
    const gridObserver = new ResizeObserver(() => requestAnimationFrame(layoutProjectGrid));
    gridObserver.observe($('#project-grid'));
    document.fonts.ready.then(layoutProjectGrid);
    window.addEventListener('resize', layoutProjectGrid, {passive:true});
  }
  const menu=$('#menu-toggle');
  const mobileNav=$('#mobile-nav');
  let menuScrollY=0;
  function setMenu(open,returnFocus=false){
    if(open){menuScrollY=window.scrollY;}
    const wasOpen=menu.getAttribute('aria-expanded')==='true';
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',locale==='en'?(open?'Close menu':'Open menu'):(open?'Закрыть меню':'Открыть меню'));
    mobileNav.hidden=!open;document.body.classList.toggle('menu-open',open);
    $('#main').inert=open;
    if(!open && wasOpen)window.scrollTo({top:menuScrollY,behavior:'instant'});
    if(returnFocus)menu.focus();
  }
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  mobileNav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false);});
  document.addEventListener('keydown',e=>{
    if(mobileNav.hidden)return;
    if(e.key==='Escape'){setMenu(false,true);return;}
    if(e.key==='Tab'){
      const nodes=[...document.querySelectorAll('.site-header a,.site-header button,#mobile-nav a')].filter(el=>el.getClientRects().length);
      const first=nodes[0],last=nodes[nodes.length-1];
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  window.matchMedia('(min-width:768px)').addEventListener('change',e=>{if(e.matches)setMenu(false);if(IS_HOME_PAGE)renderProjects();});
  applyLanguage(locale);
  if (IS_CASE_PAGE) setupCasePage();
}
if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
else setup();
