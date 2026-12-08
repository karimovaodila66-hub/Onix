/* ==========================================================================
   CHEVROLET ONIX — INTERACTIVE APPLICATION LOGIC (VANILLA JS)
   ========================================================================== */

/**
 * 1. NARXLAR VA MODELLAR MA'LUMOTLAR BAZASI (Oson tahrirlash uchun)
 * Narxlar demo maqsadida O'zbekiston so'mida keltirilgan.
 * Narxni o'zgartirish uchun `price` qiymatini tahrirlash kifoya.
 */
const ONIX_MODELS = [
  {
    id: 'ls-mt',
    name: 'Onix LS MT',
    trim: 'Boshlang‘ich komplektatsiya',
    price: 164750000,
    isDemoPrice: true,
    engineType: 'Atmosferali CSS Prime',
    displacement: '1.2 L (1199 sm³)',
    horsepower: '90 ot kuchi',
    transmission: '5 pog‘onali Mexanik (MT)',
    fuel: 'Benzin (AI-92)',
    categories: ['MT'],
    badge: 'Optimal tanlov',
    isRedline: false,
    image: 'images/uzavtocdn-onix.png',
    description:
      'Kundalik shahar harakati uchun ishonchli, tejamkor va zamonaviy xavfsizlik tizimlariga ega bazaviy sedan.',
    features: [
      '2 ta xavfsizlik yostiqchasi va ABS + ESC',
      'Konditsioner va elektr oynalar',
      'Markaziy qulflash va immobilayzer',
      'Kunlik LED yurish chiroqlari',
      '15" po‘lat disklar va dekorativ qopqoqlar',
      'Audio tizim (Bluetooth / USB)'
    ]
  },
  {
    id: '3lt-mt',
    name: 'Onix 3LT MT',
    trim: 'O‘rta-yuqori komplektatsiya',
    price: 179900000,
    isDemoPrice: true,
    engineType: 'Atmosferali CSS Prime',
    displacement: '1.2 L (1199 sm³)',
    horsepower: '90 ot kuchi',
    transmission: '5 pog‘onali Mexanik (MT)',
    fuel: 'Benzin (AI-92)',
    categories: ['MT'],
    badge: 'Ommabop',
    isRedline: false,
    image: 'images/color-5.png',
    description:
      'Kengaytirilgan qulaylik opsiyalari, yengil qotishmali disklar va multimedia tizimi bilan jihozlangan muvozanatli versiya.',
    features: [
      '8" Chevrolet MyLink sensorli ekran',
      'Apple CarPlay va Android Auto',
      '15" yengil qotishmali disklar',
      'Orqa parktronik datchiklari',
      'Isitiladigan yon oynalar',
      'Multi-rul va kruiz-kontrol'
    ]
  },
  {
    id: 'ltz-turbo-at',
    name: 'Onix LTZ Turbo AT',
    trim: 'Turbo + Avtomat komplektatsiya',
    price: 199500000,
    isDemoPrice: true,
    engineType: 'Turbolangan (Turbo)',
    displacement: '1.2 L Turbo (1199 sm³)',
    horsepower: '132 ot kuchi',
    transmission: '6 pog‘onali Avtomat (AT)',
    fuel: 'Benzin (AI-92 / AI-95)',
    categories: ['AT', 'Turbo'],
    badge: 'Turbo Dinamika',
    isRedline: false,
    image: 'images/color-4.png',
    description:
      '132 ot kuchiga ega Turbo dvigatel va silliq 6 pog‘onali avtomat uzatma uyg‘unligi bilan tezkor va qulay boshqaruv.',
    features: [
      '1.2L Turbo dvigatel (190 N·m moment)',
      '6 pog‘onali avtomat uzatmalar qutisi',
      'Kalitsiz kirish va Start/Stop tugmasi',
      'Orqa ko‘rinish kamerasi va parktronik',
      '16" ikki rangli quyma disklar',
      '6 ta xavfsizlik yostiqchasi'
    ]
  },
  {
    id: 'premier-2-plus',
    name: 'Onix Premier 2 Plus',
    trim: 'Flagman lyuks komplektatsiya',
    price: 218900000,
    isDemoPrice: true,
    engineType: 'Turbolangan (Turbo)',
    displacement: '1.2 L Turbo (1199 sm³)',
    horsepower: '132 ot kuchi',
    transmission: '6 pog‘onali Avtomat (AT)',
    fuel: 'Benzin (AI-95 tavsiya etiladi)',
    categories: ['AT', 'Turbo'],
    badge: 'Flagman Lyuks',
    isRedline: false,
    image: 'images/color-2.png',
    description:
      'Maksimal komfort: lyuk, simsiz quvvatlash, ko‘rinmas zona nazorati va premium eco-charm salon.',
    features: [
      'Elektr lyuk va projektorli LED faralar',
      'Avtomatik iqlim nazorati (Klimat-kontrol)',
      'Simsiz smartfon quvvatlash paneli',
      'Ko‘rinmas zona nazorati (Blind Spot Alert)',
      'Old va orqa o‘rindiqlarni isitish',
      'Yarim avtomatik parkovka yordamchisi'
    ]
  },
  {
    id: 'redline',
    name: 'Onix Redline',
    trim: 'Eksklyuziv sport uslubi',
    price: 229900000,
    isDemoPrice: true,
    engineType: 'Turbolangan (Turbo)',
    displacement: '1.2 L Turbo (1199 sm³)',
    horsepower: '132 ot kuchi',
    transmission: '6 pog‘onali Avtomat (AT)',
    fuel: 'Benzin (AI-95 tavsiya etiladi)',
    categories: ['AT', 'Turbo'],
    badge: 'Redline Sport',
    isRedline: true,
    image: 'images/pos-4.png',
    description:
      'Qora va qizil sport aksentlari, qoraytirilgan 16" Redline disklari va to‘liq lyuks jihozlanishga ega maxsus seriya.',
    features: [
      'Qora radiator panjarasi va qizil Redline chizig‘i',
      '16" qora sport disklari qizil aksent bilan',
      'Qizil chiziqli qora yon oynalar va qora emblema',
      'Qizil chokli premium qora salon',
      'Elektr lyuk, klimat-kontrol va simsiz quvvatlash',
      '6 ta Airbag, ESC va Blind Spot Monitoring'
    ]
  }
];

/**
 * 2. KARUSEL RASMLARI (10 ta yuqori sifatli Onix surati)
 */
const CAROUSEL_SLIDES = [
  {
    image: 'images/ext-12.jpg',
    tag: 'Dinamik harakat',
    title: 'Onix Redline — Yo‘lda mutlaq ustunlik',
    desc: 'Aerodinamik kuzov, qoraytirilgan sport disklari va 1.2L Turbo quvvati bilan shahar ko‘chalarini zabt eting.'
  },
  {
    image: 'images/ext-09.jpg',
    tag: 'Old ko‘rinish',
    title: 'Ifodali radiator panjarasi va LED optika',
    desc: 'Chevrolet’ning ikki qismli imzo panjarasi va kunlik LED chiroqlari avtomobilga jiddiy xarakter beradi.'
  },
  {
    image: 'images/ext-07.jpg',
    tag: 'Yon profil',
    title: 'Muvozanatli fastbek-sedan silueti',
    desc: '16 dyuymli ikki rangli quyma disklar va nafis xrom hoshiyalar premium ko‘rinishni ta’minlaydi.'
  },
  {
    image: 'images/ext-11.jpg',
    tag: 'Orqa rakurs',
    title: 'LED orqa chiroqlar va sport difuzor',
    desc: 'Kechki vaqtda ham uzoqdan taniladigan LED stop-chiroqlar va keng 469 litrli yukxona eshigi.'
  },
  {
    image: 'images/onix-dashboard.jpg',
    tag: 'Haydovchi kokpiti',
    title: '8 dyuymli MyLink displey va zamonaviy panel',
    desc: 'Apple CarPlay, Android Auto va qulay joylashtirilgan boshqaruv elementlari haydovchiga yo‘naltirilgan.'
  },
  {
    image: 'images/ext-02.jpg',
    tag: 'Ranglar jozibasi',
    title: 'Crimson Red — Yorqin va e’tiborni tortuvchi',
    desc: 'Shahar va sayohatlar uchun yaratilgan chuqur qizil metallik rangdagi Chevrolet Onix.'
  },
  {
    image: 'images/ext-03.jpg',
    tag: 'Shahar dinamikasi',
    title: '6 pog‘onali avtomat uzatma ravonligi',
    desc: 'Shahar tirbandliklarida ham, trassada ham yumshoq uzatma almashinuvi va tejamkor yoqilg‘i sarfi.'
  },
  {
    image: 'images/int-06.jpg',
    tag: 'Keng salon',
    title: '5 o‘rinli ergonomik eco-charm o‘rindiqlar',
    desc: 'Orqa yo‘lovchilar uchun keng oyoq masofasi va uzoq safarlarda charchatmaydigan o‘rindiqlar.'
  },
  {
    image: 'images/ext-04.jpg',
    tag: 'Yoritish texnologiyasi',
    title: 'Projektorli LED faralar aniqligi',
    desc: 'Tungi yo‘llarda keng va ravshan ko‘rish maydonini ta’minlovchi yuqori aniqlikdagi old optika.'
  },
  {
    image: 'images/ext-05.jpg',
    tag: 'Turbo nishoni',
    title: '132 ot kuchiga ega Turbo samaradorlik',
    desc: 'Kichik hajmdan maksimal moment — har bir tezlanishda ishonchli dinamika.'
  }
];

/**
 * 3. KUZOV RANGLARI PALITRASI
 */
const ONIX_COLORS = [
  {
    name: 'Summit White',
    hex: '#f2f4f7',
    image: 'images/color-6.png',
    desc: 'Summit White — sof, zamonaviy va har doim dolzarb marvarid oq rang.'
  },
  {
    name: 'Switchblade Silver',
    hex: '#b5bac2',
    image: 'images/color-1.png',
    desc: 'Switchblade Silver — kuzov chiziqlarini bo‘rttirib ko‘rsatuvchi kumush metallik.'
  },
  {
    name: 'Satin Steel Grey',
    hex: '#6d7785',
    image: 'images/color-5.png',
    desc: 'Satin Steel Grey — jiddiy va biznes uslubidagi kulrang metallik tus.'
  },
  {
    name: 'Deep Ocean Blue',
    hex: '#194a63',
    image: 'images/color-4.png',
    desc: 'Deep Ocean Blue — quyosh nurida tovlanuvchi chuqur ko‘k metallik.'
  },
  {
    name: 'Crimson Red',
    hex: '#9e1924',
    image: 'images/color-3.png',
    desc: 'Crimson Red — sport xarakterini namoyon etuvchi yorqin qizil tus.'
  },
  {
    name: 'Obsidian Black',
    hex: '#1b1d22',
    image: 'images/color-2.png',
    desc: 'Obsidian Black — hashamat va kuch timsoli bo‘lgan chuqur qora rang.'
  }
];

/**
 * 4. TEXNIK XUSUSIYATLAR MA'LUMOTLARI (11 ta asosiy ko'rsatkich)
 */
const ONIX_SPECS = [
  {
    label: 'Dvigatel',
    value: '1.2L CSS Prime / 1.2L Turbo',
    note: '3 silindrli yuqori samarali benzin dvigatel',
    icon: '<path d="M14 7h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2m2-12h6v14H8z"/>'
  },
  {
    label: 'Motor hajmi',
    value: '1 199 sm³ (1.2 L)',
    note: 'Minimal yoqilg‘i sarfi va yuqori FIK',
    icon: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'
  },
  {
    label: 'Turbo mavjudligi',
    value: 'Mavjud (LTZ, Premier, Redline)',
    note: 'Interkulerli zamonaviy turbo puflash tizimi',
    icon: '<path d="M12 2a10 10 0 1 0 10 10M12 12l6-6M16 4h4v4"/>'
  },
  {
    label: 'Maksimal quvvati',
    value: '90 o.k. (MT) / 132 o.k. (Turbo)',
    note: '190 N·m maksimal aylanish momenti (Turbo)',
    icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'
  },
  {
    label: 'Transmissiya',
    value: '5 MT / 6 AT (Avtomat)',
    note: 'Tiptronik rejimli 6 pog‘onali avtomat quti',
    icon: '<circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 8v8M12 8v8M18 8v4H6"/>'
  },
  {
    label: 'Yoqilg‘i turi',
    value: 'Benzin (AI-92 / AI-95)',
    note: 'Aralash siklda 5.9 – 6.4 L / 100 km sarf',
    icon: '<path d="M3 22V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 22h11M14 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/>'
  },
  {
    label: 'Kuzov turi',
    value: 'Sedan (4 eshikli)',
    note: 'GM GEM global platformasi (4474×1730×1471 mm)',
    icon: '<path d="M3 14l2-5h11l4 5v4H3v-4z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'
  },
  {
    label: 'O‘rindiqlar soni',
    value: '5 ta keng o‘rindiq',
    note: 'Isitish funksiyali ergonomik salon',
    icon: '<path d="M6 19v-7a2 2 0 0 1 2-2h6l2 5v4M6 15h10M8 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>'
  },
  {
    label: 'Bagaj hajmi',
    value: '469 litr',
    note: 'Orqa o‘rindiqlar yig‘ilganda yanada kengayadi',
    icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'
  },
  {
    label: 'Maksimal tezlik',
    value: '175 – 195 km/soat',
    note: '0–100 km/soat tezlanish: 10.1 s (Turbo)',
    icon: '<path d="M12 13l4-4M4.9 19.1a10 10 0 1 1 14.2 0"/>'
  },
  {
    label: 'Xavfsizlik tizimlari',
    value: 'ABS, ESC, 6 Airbag, Blind Spot, TPMS, Parktronik',
    note: 'Yuqori mustahkamlikdagi po‘lat karkas va Latin NCAP 5★ xavfsizlik standarti',
    wide: true,
    icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>'
  }
];

/**
 * 5. GALEREYA (10 ta turli rakurs)
 */
const GALLERY_ITEMS = [
  {
    id: 1,
    image: 'images/ext-09.jpg',
    category: 'exterior',
    categoryLabel: 'Old ko‘rinish',
    title: 'Quyosh botishida Onix old rakursi',
    wide: true
  },
  {
    id: 2,
    image: 'images/ext-07.jpg',
    category: 'exterior',
    categoryLabel: 'Yon ko‘rinish',
    title: 'Aerodinamik yon profil va 16" disklar',
    wide: false
  },
  {
    id: 3,
    image: 'images/ext-11.jpg',
    category: 'exterior',
    categoryLabel: 'Orqa ko‘rinish',
    title: 'LED orqa chiroqlar va dinamik orqa qism',
    wide: false
  },
  {
    id: 4,
    image: 'images/int-06.jpg',
    category: 'interior',
    categoryLabel: 'Salon',
    title: 'Perforatsiyali eco-charm qulay o‘rindiqlar',
    wide: false
  },
  {
    id: 5,
    image: 'images/int-03.jpg',
    category: 'interior',
    categoryLabel: 'Dashboard',
    title: 'Markaziy konsol, rul va 8" MyLink ekran',
    wide: false
  },
  {
    id: 6,
    image: 'images/ext-12.jpg',
    category: 'details',
    categoryLabel: 'G‘ildiraklar va Redline',
    title: 'Qora 16" sport disklari harakat vaqtida',
    wide: true
  },
  {
    id: 7,
    image: 'images/ext-04.jpg',
    category: 'details',
    categoryLabel: 'Tashqi dizayn',
    title: 'Projektorli LED fara va xrom detallar',
    wide: false
  },
  {
    id: 8,
    image: 'images/ext-02.jpg',
    category: 'details',
    categoryLabel: 'Ranglar',
    title: 'Crimson Red metallik rang jilosi',
    wide: false
  },
  {
    id: 9,
    image: 'images/int-05.jpg',
    category: 'interior',
    categoryLabel: 'Iqlim nazorati',
    title: 'Raqamli avtomatik klimat-kontrol bloki',
    wide: false
  },
  {
    id: 10,
    image: 'images/ext-06.jpg',
    category: 'details',
    categoryLabel: 'Yukxona',
    title: '469 litrli keng va qulay bagaj bo‘limi',
    wide: false
  }
];

/* ==========================================================================
   Yordamchi funksiyalar
   ========================================================================== */
function formatPriceUZS(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
}

function getNavbarHeight() {
  const nav = document.getElementById('navbar');
  return nav ? nav.offsetHeight : 76;
}

/* ==========================================================================
   DOMContentLoaded — Ilovani ishga tushirish
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initCarousel();
  renderModels('all');
  initModelFilters();
  initColorShowcase();
  renderSpecs();
  renderGallery('all');
  initGalleryFilters();
  populateModelSelects();
  initModals();
  initForms();
  initScrollReveal();
  initBackToTop();
  initFooterModelLinks();
});

/* --------------------------------------------------------------------------
   1. Preloader
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const hide = () => preloader.classList.add('hidden');
  window.addEventListener('load', () => setTimeout(hide, 350));
  setTimeout(hide, 1400);
}

/* --------------------------------------------------------------------------
   2. Navbar, Sticky & Mobile Hamburger + Smooth Scroll
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const closeMenu = () => {
    navMenu.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
  };

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburgerBtn.classList.toggle('active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('modal-open', isOpen);
  });

  // Smooth scroll barcha ichki anchor havolalar uchun
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      closeMenu();
      const top = targetEl.getBoundingClientRect().top + window.scrollY - getNavbarHeight() + 4;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // Active nav link scroll kuzatuvchisi
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Tashqaridan bosilganda mobil menyuni yopish
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !hamburgerBtn.contains(e.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Avtomatik Karusel (10 ta rasm, Touch Swipe, Hover Pause, Toggle)
   -------------------------------------------------------------------------- */
function initCarousel() {
  const carouselEl = document.getElementById('onixCarousel');
  const track = document.getElementById('carouselTrack');
  const viewport = document.getElementById('carouselViewport');
  const dotsWrap = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const counterEl = document.getElementById('carouselCounter');
  const toggleBtn = document.getElementById('carouselToggleBtn');
  const toggleText = document.getElementById('carouselToggleText');
  const toggleIcon = document.getElementById('carouselToggleIcon');
  const progressBar = document.getElementById('carouselProgressBar');

  if (!track || !CAROUSEL_SLIDES.length) return;

  let currentIndex = 0;
  let isManuallyPaused = false;
  let isHoverPaused = false;
  const INTERVAL_MS = 4500;
  let elapsedMs = 0;
  let lastTick = performance.now();
  let rafId = null;

  // Slaydlar va nuqtali indikatorlarni yaratish
  track.innerHTML = CAROUSEL_SLIDES.map(
    (slide, idx) => `
      <div class="carousel-slide ${idx === 0 ? 'active' : ''}">
        <img src="${slide.image}" alt="${slide.title}" loading="${idx < 2 ? 'eager' : 'lazy'}" />
        <div class="carousel-slide-overlay">
          <div class="carousel-caption">
            <span class="carousel-caption-tag">${slide.tag}</span>
            <h3>${slide.title}</h3>
            <p>${slide.desc}</p>
          </div>
        </div>
      </div>
    `
  ).join('');

  dotsWrap.innerHTML = CAROUSEL_SLIDES.map(
    (_, idx) =>
      `<button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" data-slide="${idx}" aria-label="${idx + 1}-slaydga o‘tish"></button>`
  ).join('');

  const slides = track.querySelectorAll('.carousel-slide');
  const dots = dotsWrap.querySelectorAll('.carousel-dot');

  function updateUI() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    const numStr = String(currentIndex + 1).padStart(2, '0');
    const totalStr = String(CAROUSEL_SLIDES.length).padStart(2, '0');
    counterEl.textContent = `${numStr} / ${totalStr}`;
  }

  function goToSlide(index) {
    const total = CAROUSEL_SLIDES.length;
    currentIndex = ((index % total) + total) % total;
    elapsedMs = 0;
    progressBar.style.width = '0%';
    updateUI();
  }

  function updateToggleButton() {
    toggleBtn.setAttribute('aria-pressed', String(isManuallyPaused));
    if (isManuallyPaused) {
      toggleText.textContent = 'Davom ettirish';
      toggleIcon.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><polygon points="6 4 20 12 6 20"/></svg>';
    } else {
      toggleText.textContent = 'To‘xtatish';
      toggleIcon.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    }
  }

  function tick(now) {
    const delta = now - lastTick;
    lastTick = now;

    if (!isManuallyPaused && !isHoverPaused) {
      elapsedMs += delta;
      const pct = Math.min((elapsedMs / INTERVAL_MS) * 100, 100);
      progressBar.style.width = `${pct}%`;

      if (elapsedMs >= INTERVAL_MS) {
        goToSlide(currentIndex + 1);
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.slide));
    });
  });

  toggleBtn.addEventListener('click', () => {
    isManuallyPaused = !isManuallyPaused;
    updateToggleButton();
  });

  // Hover qilinganda vaqtincha to'xtatish
  carouselEl.addEventListener('mouseenter', () => {
    isHoverPaused = true;
  });
  carouselEl.addEventListener('mouseleave', () => {
    isHoverPaused = false;
  });

  // Klaviatura bilan boshqarish
  carouselEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
  });

  // Touch Swipe va Sichqoncha bilan surish
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  const onDragStart = (clientX) => {
    startX = clientX;
    currentX = clientX;
    isDragging = true;
    isHoverPaused = true;
  };

  const onDragMove = (clientX) => {
    if (!isDragging) return;
    currentX = clientX;
  };

  const onDragEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    isHoverPaused = false;
    const diff = startX - currentX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
    }
  };

  viewport.addEventListener(
    'touchstart',
    (e) => onDragStart(e.touches[0].clientX),
    { passive: true }
  );
  viewport.addEventListener(
    'touchmove',
    (e) => onDragMove(e.touches[0].clientX),
    { passive: true }
  );
  viewport.addEventListener('touchend', onDragEnd);

  viewport.addEventListener('mousedown', (e) => {
    e.preventDefault();
    onDragStart(e.clientX);
  });
  window.addEventListener('mousemove', (e) => onDragMove(e.clientX));
  window.addEventListener('mouseup', onDragEnd);

  updateUI();
  updateToggleButton();
  rafId = requestAnimationFrame(tick);

  window.addEventListener('beforeunload', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
}

/* --------------------------------------------------------------------------
   4. Modellar Kartalari va Filtrlash
   -------------------------------------------------------------------------- */
function renderModels(filter) {
  const grid = document.getElementById('modelsGrid');
  if (!grid) return;

  const filtered =
    filter === 'all'
      ? ONIX_MODELS
      : ONIX_MODELS.filter((m) => m.categories.includes(filter));

  grid.innerHTML = filtered
    .map(
      (model) => `
      <article class="model-card ${model.isRedline ? 'featured' : ''}" data-model-id="${model.id}">
        <div class="model-media">
          <span class="model-badge ${model.isRedline ? 'redline' : ''}">${model.badge}</span>
          ${model.isDemoPrice ? '<span class="demo-tag">Demo narx</span>' : ''}
          <img src="${model.image}" alt="${model.name}" loading="lazy" />
        </div>
        <div class="model-body">
          <div class="model-title-row">
            <h3 class="model-name">${model.name}</h3>
            <span class="model-trim">${model.trim}</span>
          </div>
          <div class="model-price">
            ${formatPriceUZS(model.price)} <span>dan</span>
          </div>
          <p class="model-desc">${model.description}</p>
          <div class="model-specs-mini">
            <div class="mini-spec">
              <span>Motor turi</span>
              <strong>${model.engineType}</strong>
            </div>
            <div class="mini-spec">
              <span>Motor hajmi</span>
              <strong>${model.displacement}</strong>
            </div>
            <div class="mini-spec">
              <span>Ot kuchi</span>
              <strong>${model.horsepower}</strong>
            </div>
            <div class="mini-spec">
              <span>Transmissiya</span>
              <strong>${model.transmission}</strong>
            </div>
            <div class="mini-spec">
              <span>Yoqilg‘i turi</span>
              <strong>${model.fuel}</strong>
            </div>
            <div class="mini-spec">
              <span>Komplektatsiya</span>
              <strong>${model.badge}</strong>
            </div>
          </div>
          <div class="model-actions">
            <button type="button" class="btn btn-outline btn-details" data-id="${model.id}">Batafsil</button>
            <button type="button" class="btn btn-primary btn-buy" data-name="${model.name}">Sotib olish</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  // Tugmalar hodisalari
  grid.querySelectorAll('.btn-details').forEach((btn) => {
    btn.addEventListener('click', () => openDetailsModal(btn.dataset.id));
  });

  grid.querySelectorAll('.btn-buy').forEach((btn) => {
    btn.addEventListener('click', () => openRegistrationModal(btn.dataset.name));
  });
}

function initModelFilters() {
  const buttons = document.querySelectorAll('.models-toolbar .filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderModels(btn.dataset.filter);
    });
  });
}

/* --------------------------------------------------------------------------
   5. Interaktiv Kuzov Ranglari Palitrasi
   -------------------------------------------------------------------------- */
function initColorShowcase() {
  const swatchesWrap = document.getElementById('colorSwatches');
  const previewImg = document.getElementById('colorPreviewImg');
  const badgeEl = document.getElementById('colorNameBadge');
  const descEl = document.getElementById('selectedColorDesc');
  if (!swatchesWrap || !previewImg) return;

  swatchesWrap.innerHTML = ONIX_COLORS.map(
    (c, idx) => `
      <button
        type="button"
        class="color-swatch ${idx === 0 ? 'active' : ''}"
        style="background-color: ${c.hex}"
        data-index="${idx}"
        aria-label="${c.name}"
        title="${c.name}">
      </button>
    `
  ).join('');

  const swatches = swatchesWrap.querySelectorAll('.color-swatch');
  swatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      const color = ONIX_COLORS[Number(sw.dataset.index)];
      swatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');

      previewImg.style.opacity = '0';
      setTimeout(() => {
        previewImg.src = color.image;
        previewImg.alt = `Chevrolet Onix — ${color.name}`;
        previewImg.style.opacity = '1';
      }, 180);

      badgeEl.textContent = color.name;
      descEl.textContent = color.desc;
    });
  });
}

/* --------------------------------------------------------------------------
   6. Texnik Xususiyatlar
   -------------------------------------------------------------------------- */
function renderSpecs() {
  const grid = document.getElementById('specsGrid');
  if (!grid) return;

  grid.innerHTML = ONIX_SPECS.map(
    (spec) => `
      <div class="spec-card ${spec.wide ? 'wide' : ''} reveal visible">
        <div class="spec-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            ${spec.icon}
          </svg>
        </div>
        <span class="spec-label">${spec.label}</span>
        <strong class="spec-value">${spec.value}</strong>
        <p class="spec-note">${spec.note}</p>
      </div>
    `
  ).join('');
}

/* --------------------------------------------------------------------------
   7. Avtomobil Galereyasi (10 ta rasm) va Lightbox Modal
   -------------------------------------------------------------------------- */
let activeGalleryList = [...GALLERY_ITEMS];
let currentLightboxIndex = 0;

function renderGallery(filter) {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  activeGalleryList =
    filter === 'all'
      ? [...GALLERY_ITEMS]
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  grid.innerHTML = activeGalleryList
    .map(
      (item, idx) => `
      <div class="gallery-item ${filter === 'all' && item.wide ? 'featured-wide' : ''}" data-index="${idx}" tabindex="0" role="button" aria-label="${item.title} rasmini kattalashtirish">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="gallery-zoom-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
            <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/>
          </svg>
        </div>
        <div class="gallery-overlay">
          <span class="gallery-cat">${item.categoryLabel}</span>
          <h3 class="gallery-title">${item.title}</h3>
        </div>
      </div>
    `
    )
    .join('');

  grid.querySelectorAll('.gallery-item').forEach((el) => {
    const open = () => openGalleryModal(Number(el.dataset.index));
    el.addEventListener('click', open);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function initGalleryFilters() {
  const buttons = document.querySelectorAll('[data-gallery-filter]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.galleryFilter);
    });
  });
}

function openGalleryModal(index) {
  const modal = document.getElementById('galleryModal');
  if (!modal || !activeGalleryList.length) return;

  currentLightboxIndex = index;
  updateLightboxView();
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function updateLightboxView() {
  const total = activeGalleryList.length;
  currentLightboxIndex = ((currentLightboxIndex % total) + total) % total;
  const item = activeGalleryList[currentLightboxIndex];

  document.getElementById('lightboxImg').src = item.image;
  document.getElementById('lightboxImg').alt = item.title;
  document.getElementById('lightboxTag').textContent = item.categoryLabel;
  document.getElementById('lightboxCaption').textContent = item.title;
  document.getElementById('lightboxCounter').textContent = `${currentLightboxIndex + 1} / ${total}`;
}

/* --------------------------------------------------------------------------
   8. Modallar (Ro'yxatdan o'tish, Batafsil, Galereya Lightbox)
   -------------------------------------------------------------------------- */
function populateModelSelects() {
  const regSelect = document.getElementById('regModel');
  const tdSelect = document.getElementById('tdModel');
  const optionsHtml = ONIX_MODELS.map(
    (m) => `<option value="${m.name}">${m.name} — ${formatPriceUZS(m.price)}</option>`
  ).join('');

  if (regSelect) regSelect.insertAdjacentHTML('beforeend', optionsHtml);
  if (tdSelect) tdSelect.insertAdjacentHTML('beforeend', optionsHtml);
}

function openRegistrationModal(preselectedModel = '') {
  const modal = document.getElementById('regModal');
  const select = document.getElementById('regModel');
  const successBox = document.getElementById('regSuccess');
  if (!modal) return;

  if (successBox) successBox.hidden = true;
  if (select && preselectedModel) {
    select.value = preselectedModel;
    clearFieldError(select);
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  setTimeout(() => {
    const firstInput = document.getElementById('regFirstName');
    if (firstInput) firstInput.focus();
  }, 150);
}

function openDetailsModal(modelId) {
  const model = ONIX_MODELS.find((m) => m.id === modelId);
  const modal = document.getElementById('detailsModal');
  const body = document.getElementById('detailsBody');
  if (!model || !modal || !body) return;

  body.innerHTML = `
    <div class="details-top">
      <div class="details-stage">
        <img src="${model.image}" alt="${model.name}" />
      </div>
      <div>
        <span class="section-tag">${model.badge}</span>
        <h2 id="detailsTitle">${model.name}</h2>
        <p style="color: var(--text-secondary); margin: 0.5rem 0 0.85rem;">${model.description}</p>
        <div class="model-price" style="margin-bottom: 0;">
          ${formatPriceUZS(model.price)} <span>(Demo narx)</span>
        </div>
      </div>
    </div>

    <div class="details-specs-list">
      <div class="details-spec-box"><span>Dvigatel turi</span><strong>${model.engineType}</strong></div>
      <div class="details-spec-box"><span>Motor hajmi</span><strong>${model.displacement}</strong></div>
      <div class="details-spec-box"><span>Quvvati</span><strong>${model.horsepower}</strong></div>
      <div class="details-spec-box"><span>Transmissiya</span><strong>${model.transmission}</strong></div>
      <div class="details-spec-box"><span>Yoqilg‘i</span><strong>${model.fuel}</strong></div>
      <div class="details-spec-box"><span>Komplektatsiya</span><strong>${model.trim}</strong></div>
    </div>

    <h4 style="font-family: var(--font-display); margin-bottom: 0.75rem;">Asosiy jihozlar:</h4>
    <ul class="details-features">
      ${model.features.map((f) => `<li>${f}</li>`).join('')}
    </ul>

    <div class="details-actions">
      <button type="button" class="btn btn-primary" id="detailsBuyBtn">Sotib olish / Ariza qoldirish</button>
      <button type="button" class="btn btn-glass" id="detailsTestDriveBtn">Test Drive’ga yozilish</button>
    </div>
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  document.getElementById('detailsBuyBtn').addEventListener('click', () => {
    closeAllModals();
    openRegistrationModal(model.name);
  });

  document.getElementById('detailsTestDriveBtn').addEventListener('click', () => {
    closeAllModals();
    const tdModelSelect = document.getElementById('tdModel');
    if (tdModelSelect) tdModelSelect.value = model.name;
    const tdSection = document.getElementById('test-drive');
    if (tdSection) {
      const top = tdSection.getBoundingClientRect().top + window.scrollY - getNavbarHeight() + 4;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop.open').forEach((m) => {
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  });
  document.body.classList.remove('modal-open');
}

function initModals() {
  const openNavBtn = document.getElementById('openRegModalNav');
  const openAboutBtn = document.getElementById('openRegFromAbout');
  const openContactBtn = document.getElementById('openRegModalContact');

  if (openNavBtn) openNavBtn.addEventListener('click', () => openRegistrationModal());
  if (openAboutBtn) openAboutBtn.addEventListener('click', () => openRegistrationModal());
  if (openContactBtn) openContactBtn.addEventListener('click', () => openRegistrationModal());

  document.getElementById('closeRegModal')?.addEventListener('click', closeAllModals);
  document.getElementById('closeDetailsModal')?.addEventListener('click', closeAllModals);
  document.getElementById('closeGalleryModal')?.addEventListener('click', closeAllModals);

  document.getElementById('galleryPrev')?.addEventListener('click', () => {
    currentLightboxIndex -= 1;
    updateLightboxView();
  });
  document.getElementById('galleryNext')?.addEventListener('click', () => {
    currentLightboxIndex += 1;
    updateLightboxView();
  });

  // Orqa fon bosilganda modalni yopish
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeAllModals();
      }
    });
  });

  // Klaviatura (Escape va Lightbox o'qlari)
  document.addEventListener('keydown', (e) => {
    const galleryModal = document.getElementById('galleryModal');
    if (e.key === 'Escape') {
      closeAllModals();
    } else if (galleryModal && galleryModal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        currentLightboxIndex -= 1;
        updateLightboxView();
      } else if (e.key === 'ArrowRight') {
        currentLightboxIndex += 1;
        updateLightboxView();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   9. Formalar Validatsiyasi (Ro'yxatdan o'tish va Test Drive)
   -------------------------------------------------------------------------- */
function setFieldError(input, message) {
  input.classList.add('invalid');
  const errEl = document.querySelector(`[data-error-for="${input.id}"]`);
  if (errEl) errEl.textContent = message;
}

function clearFieldError(input) {
  input.classList.remove('invalid');
  const errEl = document.querySelector(`[data-error-for="${input.id}"]`);
  if (errEl) errEl.textContent = '';
}

function isValidPhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function initForms() {
  // Test drive sana minimum bugungi kun
  const tdDate = document.getElementById('tdDate');
  const todayStr = new Date().toISOString().split('T')[0];
  if (tdDate) tdDate.min = todayStr;

  // Ro'yxatdan o'tish formasi
  const regForm = document.getElementById('registrationForm');
  if (regForm) {
    regForm.querySelectorAll('input, select').forEach((field) => {
      field.addEventListener('input', () => clearFieldError(field));
      field.addEventListener('change', () => clearFieldError(field));
    });

    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstName = document.getElementById('regFirstName');
      const lastName = document.getElementById('regLastName');
      const phone = document.getElementById('regPhone');
      const email = document.getElementById('regEmail');
      const model = document.getElementById('regModel');
      const region = document.getElementById('regRegion');
      const successBox = document.getElementById('regSuccess');
      const successText = document.getElementById('regSuccessText');

      let valid = true;

      if (!firstName.value.trim()) {
        setFieldError(firstName, 'Iltimos, ismingizni kiriting.');
        valid = false;
      }
      if (!lastName.value.trim()) {
        setFieldError(lastName, 'Iltimos, familiyangizni kiriting.');
        valid = false;
      }
      if (!phone.value.trim()) {
        setFieldError(phone, 'Telefon raqamingizni kiriting.');
        valid = false;
      } else if (!isValidPhone(phone.value)) {
        setFieldError(phone, 'To‘g‘ri telefon raqam kiriting (masalan: +998 90 123 45 67).');
        valid = false;
      }
      if (!email.value.trim()) {
        setFieldError(email, 'Elektron pochta manzilini kiriting.');
        valid = false;
      } else if (!isValidEmail(email.value)) {
        setFieldError(email, 'Elektron pochta formati noto‘g‘ri.');
        valid = false;
      }
      if (!model.value) {
        setFieldError(model, 'Iltimos, Onix modelini tanlang.');
        valid = false;
      }
      if (!region.value) {
        setFieldError(region, 'Hududni tanlang.');
        valid = false;
      }

      if (!valid) return;

      successText.textContent = `Hurmatli ${firstName.value.trim()} ${lastName.value.trim()}, sizning "${model.value}" modeli bo‘yicha (${region.value}) arizangiz qabul qilindi. Tez orada ${phone.value.trim()} raqamiga bog‘lanamiz.`;
      successBox.hidden = false;
      regForm.reset();
    });
  }

  // Test Drive formasi
  const tdForm = document.getElementById('testDriveForm');
  if (tdForm) {
    tdForm.querySelectorAll('input, select').forEach((field) => {
      field.addEventListener('input', () => clearFieldError(field));
      field.addEventListener('change', () => clearFieldError(field));
    });

    tdForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('tdName');
      const phone = document.getElementById('tdPhone');
      const model = document.getElementById('tdModel');
      const date = document.getElementById('tdDate');
      const region = document.getElementById('tdRegion');
      const successBox = document.getElementById('testDriveSuccess');
      const successText = document.getElementById('testDriveSuccessText');

      let valid = true;

      if (!name.value.trim()) {
        setFieldError(name, 'Iltimos, ismingizni kiriting.');
        valid = false;
      }
      if (!phone.value.trim()) {
        setFieldError(phone, 'Telefon raqamingizni kiriting.');
        valid = false;
      } else if (!isValidPhone(phone.value)) {
        setFieldError(phone, 'To‘g‘ri telefon raqam kiriting (+998 90 123 45 67).');
        valid = false;
      }
      if (!model.value) {
        setFieldError(model, 'Test drive uchun modelni tanlang.');
        valid = false;
      }
      if (!date.value) {
        setFieldError(date, 'Qulay sanani tanlang.');
        valid = false;
      } else if (date.value < todayStr) {
        setFieldError(date, 'O‘tgan sanani tanlab bo‘lmaydi.');
        valid = false;
      }
      if (!region.value) {
        setFieldError(region, 'Hududni tanlang.');
        valid = false;
      }

      if (!valid) return;

      successText.textContent = `${name.value.trim()}, ${date.value} sanasida ${region.value} hududida "${model.value}" uchun Test Drive band qilindi. Tasdiqlash uchun ${phone.value.trim()} raqamingizga qo‘ng‘iroq qilamiz.`;
      successBox.hidden = false;
      tdForm.reset();
      if (tdDate) tdDate.min = todayStr;
    });
  }
}

/* --------------------------------------------------------------------------
   10. Scroll Reveal & Back To Top & Footer Model Links
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener(
    'scroll',
    () => {
      btn.classList.toggle('visible', window.scrollY > 420);
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initFooterModelLinks() {
  document.querySelectorAll('[data-select-model]').forEach((link) => {
    link.addEventListener('click', () => {
      const modelName = link.dataset.selectModel;
      const model = ONIX_MODELS.find((m) => m.name === modelName);
      if (model) {
        setTimeout(() => openDetailsModal(model.id), 450);
      }
    });
  });
}
