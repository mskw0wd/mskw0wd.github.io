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
const PROJECTS = [
  {
    "id": "coinask",
    "name": {
      "en": "Coinask",
      "ru": "Coinask"
    },
    "type": {
      "en": "Crypto Analytics",
      "ru": "Криптоаналитика"
    },
    "href": "",
    "image": "assets/projects/Coinask.png",
    "ratio": "422/557"
  },
  {
    "id": "reachgoals",
    "name": {
      "en": "ReachGoals",
      "ru": "ReachGoals"
    },
    "type": {
      "en": "Habit Tracker",
      "ru": "Трекер привычек"
    },
    "href": "",
    "image": "assets/projects/ReachGoals.png",
    "ratio": "422/248"
  },
  {
    "id": "juicybet",
    "name": {
      "en": "JuicyBet",
      "ru": "JuicyBet"
    },
    "type": {
      "en": "Web3 Betting",
      "ru": "Web3-ставки"
    },
    "href": "",
    "image": "assets/projects/JuicyBet.png",
    "ratio": "422/248"
  },
  {
    "id": "quivar",
    "name": {
      "en": "QuivAR",
      "ru": "QuivAR"
    },
    "type": {
      "en": "Archery App",
      "ru": "Приложение для лучников"
    },
    "href": "",
    "image": "assets/projects/QuivAR.png",
    "ratio": "422/557"
  },
  {
    "id": "ictools",
    "name": {
      "en": "IC Tools",
      "ru": "IC Tools"
    },
    "type": {
      "en": "Production Tools",
      "ru": "Инструменты продакшена"
    },
    "href": "",
    "image": "assets/projects/ICTools.png",
    "ratio": "422/488"
  },
  {
    "id": "vprognoze-web",
    "name": {
      "en": "Vprognoze — Web",
      "ru": "ВПрогнозе — Веб"
    },
    "type": {
      "en": "Sports Platform",
      "ru": "Спортивная платформа"
    },
    "href": "",
    "image": "assets/projects/VPROGNOZE - Web.png",
    "ratio": "735/557"
  },
  {
    "id": "vprognoze-mobile",
    "name": {
      "en": "Vprognoze — Mobile",
      "ru": "ВПрогнозе — Мобайл"
    },
    "type": {
      "en": "Mobile App",
      "ru": "Мобильное приложение"
    },
    "href": "",
    "image": "assets/projects/VP - Mobile.png",
    "ratio": "555/479"
  },
  {
    "id": "element360",
    "name": {
      "en": "Element360",
      "ru": "Element360"
    },
    "type": {
      "en": "Real Estate",
      "ru": "Недвижимость"
    },
    "href": "",
    "image": "assets/projects/Element360.png",
    "ratio": "422/626"
  }
];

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
    menuProjects:'8 projects', menuYears:'10+ years', menuAboutHint:'A little more', menuAbout:'About me', letsTalk:"Let's talk.", expandText:'Show more', collapseText:'Show less',
    navCv: 'CV', navWork: 'Selected Work', navExperience: 'Experience', navAbout: 'About',
    heroTitle: "Hey there, I'm Max",
    heroSubtitle: "I've spent the last 10+ years designing digital products,\nfrom mobile apps and AI tools to complex enterprise platforms.\nYou can explore some of my favourite projects below.",
    heroBackground: 'Along the way, I\'ve worked on projects for Disney and UNICEF, designed products across entertainment, technology and enterprise software at <a href="https://icvr.io/" target="_blank" rel="noopener noreferrer">ICVR</a>, and explored AI and fintech at <a href="https://coinask.ai/" target="_blank" rel="noopener noreferrer">Coinask</a>.',
    heroCurrent: 'I\'m currently designing a secure, collaborative<br class="desktop-break"> note-taking app at <a href="https://fixnote.space/" target="_blank" rel="noopener noreferrer">FixNote</a>. I care as much about how things<br class="desktop-break"> work as how they look.',
    heroTelegram: "Let's talk on Telegram", heroEmail: 'or email me', heroAvailability: 'Open to full-time roles and select freelance work',
    footerCredit: 'Designed and built by me', footerUpdated: 'Last updated 1 Dec 2026',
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
    carouselLabel: 'Swipe horizontally through selected projects',
    prevProject: 'Previous project', nextProject: 'Next project',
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
    menuProjects:'8 проектов', menuYears:'10+ лет', menuAboutHint:'Чуть больше', menuAbout:'Обо мне', letsTalk:'Давай обсудим.', expandText:'Подробнее', collapseText:'Свернуть',
    navCv: 'Резюме', navWork: 'Проекты', navExperience: 'Опыт', navAbout: 'Обо мне',
    heroTitle: 'Привет, я Макс',
    heroSubtitle: 'Больше 10 лет я проектирую цифровые продукты: от мобильных приложений и AI-инструментов до сложных корпоративных платформ. Ниже — несколько моих любимых проектов.',
    heroBackground: 'За это время я работал над проектами для Disney и UNICEF, проектировал продукты для индустрии развлечений, технологий и корпоративного ПО в <a href="https://icvr.io/" target="_blank" rel="noopener noreferrer">ICVR</a> и исследовал AI и финтех в <a href="https://coinask.ai/" target="_blank" rel="noopener noreferrer">Coinask</a>.',
    heroCurrent: 'Сейчас я проектирую безопасное приложение для совместной работы с заметками в <a href="https://fixnote.space/" target="_blank" rel="noopener noreferrer">FixNote</a>. Для меня одинаково важно, как продукт работает и как он выглядит.',
    heroTelegram: 'Написать в Telegram', heroEmail: 'или на почту', heroAvailability: 'Открыт к работе в команде и отдельным фриланс-проектам',
    footerCredit: 'Дизайн и разработка — мои', footerUpdated: 'Обновлено 1 дек. 2026',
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
    carouselLabel: 'Листайте проекты горизонтальным свайпом',
    prevProject: 'Предыдущий проект', nextProject: 'Следующий проект',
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
let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('portfolio-lang') || 'en'; } catch(e) {}
let locale = (new URLSearchParams(location.search).get('lang') || savedLanguage) === 'ru' ? 'ru' : 'en';
let showAll = false;
let activeIndex = 1;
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
  outer.style.setProperty("--cover-ratio", project.ratio);
  const cover = document.createElement(project.href ? 'a' : 'div');
  if (project.href) { cover.href = project.href; cover.setAttribute('aria-label', project.name[locale]); }
  cover.className = 'project-card__image';
  if (project.image) {
    const picture = document.createElement('picture');
    if (project.id !== 'quivar') {
      const mobile = document.createElement('source');
      mobile.media = '(max-width: 767px)';
      mobile.srcset = project.image.replace('assets/projects/', 'assets/projects/mobile/');
      picture.appendChild(mobile);
    }
    const image = document.createElement('img');
    image.src = project.image;
    image.alt = project.name[locale];
    image.loading = 'lazy';
    picture.appendChild(image);
    cover.appendChild(picture);
  }
  const meta = document.createElement('div');
  meta.className = 'project-card__meta';
  const name = document.createElement('span');
  name.className = 'project-card__name';
  name.textContent = project.name[locale];
  const type = document.createElement('span');
  type.className = 'project-card__type';
  type.textContent = project.type[locale];
  const info = document.createElement('div');
  info.className = 'project-card__info';
  info.append(name, type);
  meta.append(info);
  if (project.href || project.id === 'juicybet') {
    const article = document.createElement('a');
    article.className = 'project-card__link';
    article.href = project.href || 'https://medium.com/@cryptoblogh2/juicybet-azuro-ecosystem-%D0%BE%D0%B1%D0%B7%D0%BE%D1%80-4-3f84a60ff603';
    article.textContent = project.href ? (locale === 'en' ? 'Read Case Study' : 'Читать кейс') : (locale === 'en' ? 'Read on Medium' : 'Читать на Medium');
    if (/^https?:/.test(article.href)) { article.target = '_blank'; article.rel = 'noopener noreferrer'; }
    article.append(figmaIcon('arrow-case'));
    meta.append(article);
  }
  outer.append(cover,meta);
  return outer;
}
function renderProjects() {
  const initialSlide=activeIndex;
  $('#work-carousel').replaceChildren(...PROJECTS.map(projectCard));
  requestAnimationFrame(()=>goToSlide(initialSlide, false));
  $('#mobile-all-projects').replaceChildren(...PROJECTS.map(projectCard));
  $('#work-carousel').setAttribute('aria-label', COPY[locale].carouselLabel);
  $('.view-all__count').textContent = PROJECTS.length;
  updateCarousel();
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
function updateViewAll() {
  const copy = COPY[locale];
  const all = $('#mobile-all-projects');
  const region = $('.work__gallery');
  all.hidden = !showAll;
  region.classList.toggle('is-expanded', showAll);
  $('#work-carousel').hidden = showAll;
  $('.carousel-bottom-row').hidden = false;
  $('#view-all').setAttribute('aria-expanded', String(showAll));
  $('#view-all-label').textContent = showAll ? copy.showLess : copy.viewAll;
  $('.view-all__count').hidden = showAll;
}
function updateCarousel() {
  const carousel = $('#work-carousel');
  const slides = [...carousel.children];
  if (!slides.length) return;
  const left = carousel.scrollLeft;
  let nearest = 0;
  let minDistance = Infinity;
  slides.forEach((slide,index) => {
    const distance = Math.abs((slide.offsetLeft - slides[0].offsetLeft) - left);
    if (distance < minDistance) { minDistance = distance; nearest = index; }
  });
  activeIndex = nearest;
  $('#carousel-counter').textContent = String(nearest+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  $('#carousel-prev').disabled = nearest === 0;
  $('#carousel-next').disabled = nearest === slides.length-1;
}
function goToSlide(index, smooth = true) {
  const carousel = $('#work-carousel');
  const slides = [...carousel.children];
  index = Math.max(0,Math.min(slides.length-1,index));
  if (!slides[index]) return;
  carousel.scrollTo({left:slides[index].offsetLeft-slides[0].offsetLeft, behavior:!smooth || window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  activeIndex=index;
  $('#carousel-counter').textContent = String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  $('#carousel-prev').disabled=index===0;
  $('#carousel-next').disabled=index===slides.length-1;
}
function applyLanguage(nextLocale) {
  locale = nextLocale;
  const copy = COPY[locale];
  document.documentElement.lang = locale;
  document.querySelectorAll('[data-cv]').forEach(link=>{link.href=locale==='en'?'./assets/CV-EN.pdf':'./assets/CV-RU.pdf';});
  document.title = locale==='en' ? 'Maxim Sitov — Product Designer' : 'Максим Ситов — продуктовый дизайнер';
  for(const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.dataset.i18n;
    if(key==='experienceTitle' || key==='reviewsTitle') el.innerHTML=copy[key];
    else el.textContent=copy[key];
  }
  $('#hero-title').textContent=copy.heroTitle;
  $('#hero-subtitle').textContent=copy.heroSubtitle;
  $('#hero-background').innerHTML=copy.heroBackground;
  $('#hero-current').innerHTML=copy.heroCurrent;
  renderHeroPhotos();
  const ru=locale==='ru';
  $('#hero-photos').setAttribute('aria-label',ru?'Фотографии Максима. Нажмите, чтобы раскрыть.':'Photos of Max. Press to expand.');
  $('#lightbox-close').setAttribute('aria-label',ru?'Закрыть фото':'Close photo');
  $('#lightbox-prev').setAttribute('aria-label',ru?'Предыдущее фото':'Previous photo');
  $('#lightbox-next').setAttribute('aria-label',ru?'Следующее фото':'Next photo');
  for(const btn of [$('#lang-toggle'),$('#lang-toggle-mobile')]) {
    btn.textContent=locale.toUpperCase();
    btn.setAttribute('aria-label',locale==='en'?'Switch to Russian':'Переключить на английский');
    btn.title=locale==='en'?'Русский':'English';
  }
  const menuOpen=$('#menu-toggle').getAttribute('aria-expanded')==='true';
  $('#menu-toggle').setAttribute('aria-label',locale==='en'?(menuOpen?'Close menu':'Open menu'):(menuOpen?'Закрыть меню':'Открыть меню'));
  $('#carousel-prev').setAttribute('aria-label',copy.prevProject);
  $('#carousel-next').setAttribute('aria-label',copy.nextProject);
  renderProjects();renderExperience();renderReviews();updateViewAll();
  document.dispatchEvent(new Event('languagechange'));
  try { localStorage.setItem('portfolio-lang',locale); } catch(e) {}
  try { const u=new URL(location.href);u.searchParams.set('lang',locale);history.replaceState(null,'',u); } catch(e) {}
}
function setup() {
  $('#year').textContent=String(new Date().getFullYear());
  renderSocialLinks();
  setupHeroPhotos();
  $('#lang-toggle').addEventListener('click',()=>applyLanguage(locale==='en'?'ru':'en'));
  $('#lang-toggle-mobile').addEventListener('click',()=>applyLanguage(locale==='en'?'ru':'en'));
  $('#view-all').addEventListener('click',()=>{showAll=!showAll;updateViewAll();});
  $('#carousel-prev').addEventListener('click',()=>goToSlide(activeIndex-1));
  $('#carousel-next').addEventListener('click',()=>goToSlide(activeIndex+1));
  let raf=false;
  $('#work-carousel').addEventListener('scroll',()=>{if(!raf){raf=true;requestAnimationFrame(()=>{updateCarousel();raf=false;});}},{passive:true});
  $('#work-carousel').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();goToSlide(activeIndex+1);}else if(e.key==='ArrowLeft'){e.preventDefault();goToSlide(activeIndex-1);}});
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
  window.matchMedia('(min-width:768px)').addEventListener('change',e=>{if(e.matches)setMenu(false);});
  applyLanguage(locale);
  let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>goToSlide(activeIndex,false),100);},{passive:true});
}
if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
else setup();
