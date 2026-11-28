/* ==========================================================================
   CENTRALIZED SCHOOL CONFIGURATION (ALL EDITABLE CONTENT IN ONE PLACE)
   ========================================================================== */
   const SCHOOL_CONFIG = {
    schoolName: "Andijon tumani 39-umumiy o‘rta ta’lim maktabi",
    shortName: "39-MAKTAB",
    heroImage: "", // Haqiqiy maktab rasmi URL manzilini shu yerga qo'ying
  
    aboutImages: {
      building: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ8hiRIq1IE5hQuhH-dCCj-Uy8IsE7mKsq0x9RCk7aBg&s=10", // Maktab binosi rasmi URL manzili
      classroom: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTk3auOEyuxlUaC5Z9dfSt5DojekDsFJoi7cmZe10GKA&s=10" // Sinf xonasi rasmi URL manzili
    },
  
    // 4. STATISTIKA (Namunaviy qiymatlarni o'zgartiring)
    statistics: [
      { icon: "👨‍🎓", value: 850, suffix: "+", label: "O‘quvchilar soni", note: "Namunaviy ko‘rsatkich" },
      { icon: "👩‍🏫", value: 65, suffix: "+", label: "O‘qituvchilar soni", note: "Namunaviy ko‘rsatkich" },
      { icon: "🏫", value: 32, suffix: "", label: "Sinflar soni", note: "Namunaviy ko‘rsatkich" },
      { icon: "⏳", value: 45, suffix: " yil", label: "Maktab tajribasi", note: "Namunaviy ko‘rsatkich" }
    ],
  
    // 6. RAHBARIYAT (Haqiqiy ism-sharif va rasmlarni kiriting)
    leadership: [
      {
        role: "Maktab direktori",
        name: "Azizbek Turgunov Aliyevich",
        bio: "Ta’lim muassasasi strategik rivojlanishi, pedagogik jamoa faoliyati va o‘quv-tarbiya jarayoni sifatiga rahbarlik qiladi.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdQrzeidNHVAN6VE4ZbOVxQFdLFX3U-QFbvBeWnjMZqA&s"
      },
      {
        role: "O‘quv ishlari bo‘yicha direktor o‘rinbosari",
        name: "Xurboyev Boburjon Akramovich",
        bio: "Dars jadvallari, o‘quv dasturlari ijrosi, fan olimpiadalari va ta’lim sifati monitoringini muvofiqlashtiradi.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv7IBZu-NXczuXZ3OAYK-jKspgsAa_LIv7OPgDhxrmhQ&s=10"
      },
      {
        role: "Ma’naviy-ma’rifiy ishlar bo‘yicha mas’ul",
        name: "Aziza Qobilova Umidjonovna",
        bio: "O‘quvchilarning ma’naviy-axloqiy tarbiyasi, madaniy tadbirlar, to‘garaklar va yoshlar tashabbuslarini tashkil etadi.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_hSrY9SIEU_USbfwluZKrUvR8VuE0d8HwYSimfi_LNw&s=10"
      }
    ],
  
    // 7. O'QITUVCHILAR (O'qituvchilar ro'yxatini kiriting)
    teachers: [
      {
        name: "Azizbek Qodirov Kozimovich",
        subject: "Matematika va informatika",
        experience: "[Tajriba yili,  15 yil]",
        desc: "Aniq fanlar bo‘yicha olimpiada ishtirokchilarini tayyorlash va mantiqiy fikrlashni rivojlantirish mutaxassisi.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSigdKzOSXm7eW_KzMUx6ATftFRhqKLySHbUdVfF8I7Fw&s=10"
      },
      {
        name: "Laylo Rayimova Shuhratovna",
        subject: "Ingliz tili fani",
        experience: "[Tajriba yili,  10 yil]",
        desc: "Zamonaviy kommunikativ metodikalar asosida xorijiy tillarni chuqur o‘rgatuvchi pedagog.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm7YvteL5cq4xUQ-MYRnrqxGz8akYcENjgjc5ATxFbiQ&s=10"
      },
      {
        name: "Bekhzodbek Sanjarov Farxodivich",
        subject: "Kimyo va biologiya",
        experience: "[Tajriba yili,  12 yil]",
        desc: "Laboratoriya mashg‘ulotlari va tabiiy fanlar amaliyotini samarali tashkil etuvchi ustoz.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv_XTWwX4ltYJphzxJuHc0gyzkCi9ljBUICwy9iJSDtg&s=10"
      },
      {
        name: "Sanjarbek Odilov Qodirivich",
        subject: "Ona tili va adabiyot",
        experience: "[Tajriba yili, 18 yil]",
        desc: "O‘quvchilarda nutq madaniyati, badiiy tafakkur va kitobxonlik ko‘nikmalarini shakllantiruvchi pedagog.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSohgCG_XMtmeqx-pSq3Xp-ek74qA1gaW9U2f__cwHpcg&s=10"
      }
    ],
  
    // 8. TA'LIM YO'NALISHLARI
    educationTracks: [
      { icon: "🎒", title: "Boshlang‘ich ta’lim", desc: "1–4-sinf o‘quvchilari uchun savodxonlik, mantiqiy fikrlash va o‘qishga qiziqish uyg‘otuvchi poydevor dastur." },
      { icon: "📐", title: "Aniq fanlar", desc: "Matematika, fizika va geometriya fanlarini chuqurlashtirilgan holda o‘rganish hamda olimpiadalarga tayyorgarlik." },
      { icon: "🧬", title: "Tabiiy fanlar", desc: "Kimyo, biologiya va geografiya fanlari bo‘yicha laboratoriya amaliyotlari va ekologik loyihalar." },
      { icon: "📚", title: "Gumanitar fanlar", desc: "Ona tili, adabiyot, tarix va huquqshunoslik orqali tanqidiy fikrlash va nutq madaniyatini rivojlantirish." },
      { icon: "🌍", title: "Chet tillari", desc: "Ingliz tili va boshqa xorijiy tillarni xalqaro standartlar hamda zamonaviy audio-vizual vositalar yordamida o‘qitish." },
      { icon: "💻", title: "Axborot texnologiyalari", desc: "Kompyuter savodxonligi, algoritmlash, dasturlash asoslari va raqamli ko‘nikmalarni shakllantirish." },
      { icon: "⚽", title: "Sport va jismoniy tarbiya", desc: "Sog‘lom turmush tarzi, jamoaviy sport o‘yinlari va tuman-viloyat sport musobaqalariga tayyorlov mashg‘ulotlari." }
    ],
  
    // 9. YANGILIKLAR
    news: [
      {
        id: 1,
        date: "15-Noyabr, 2026",
        title: "Maktabimizda “Bilimlar bellashuvi” fan haftaligi boshlandi",
        excerpt: "Aniq va tabiiy fanlar yo‘nalishida o‘quvchilar o‘rtasida intellektual bellashuv va ochiq darslar tashkil etildi.",
        fullText: "Andijon tumani 39-umumiy o‘rta ta’lim maktabida o‘quvchilarning fanlarga bo‘lgan qiziqishini oshirish maqsadida fan haftaligi o‘tkazilmoqda. Haftalik doirasida viktorinalar, laboratoriya ko‘rgazmalari va eng faol o‘quvchilarni taqdirlash marosimi rejalashtirilgan. (Ushbu matnni haqiqiy yangilik bilan almashtiring).",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwIWpSs95qLyUcOidAwTDBczZ5BOPsWcG5bjdKuODJ9A&s=10"
      },
      {
        id: 2,
        date: "08-Noyabr, 2026",
        title: "O‘quvchilarimiz tuman fan olimpiadasida muvaffaqiyatli qatnashdi",
        excerpt: "Matematika, ingliz tili va tarix fanlaridan maktab jamoasi faxrli o‘rinlarni qo‘lga kiritdi.",
        fullText: "Tuman miqyosida o‘tkazilgan asosiy fan olimpiadasida 39-maktab o‘quvchilari yuqori natijalar ko‘rsatib, viloyat bosqichiga yo‘llanma oldilar. Ustozlar va o‘quvchilarni tabriklaymiz! (Batafsil ma’lumotni SCHOOL_CONFIG.news bo‘limidan tahrirlang).",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBXLQRg0EjAvlu4X2OyOU7DmuuHWOHWXL91vbgho-ZXA&s=10"
      },
      {
        id: 3,
        date: "28-Oktabr, 2026",
        title: "Maktab kutubxonasi yangi badiiy va ilmiy adabiyotlar bilan boyitildi",
        excerpt: "Kitobxonlik madaniyatini oshirish doirasida o‘quvchilar uchun yangi o‘zbek va jahon adabiyoti namunalari keltirildi.",
        fullText: "Maktab axborot-resurs markaziga turli yosh toifasidagi o‘quvchilar uchun mo‘ljallangan ensiklopediyalar, badiiy asarlar va o‘quv qo‘llanmalari topshirildi.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF97LLwRjvA-EsEkuvE4HGYdD-Q6z6tyfxPdb7TPJhxQ&s=10"
      },
      {
        id: 4,
        date: "14-Oktabr, 2026",
        title: "“Sog‘lom avlod” sport musobaqalari o‘tkazildi",
        excerpt: "Yuqori sinf o‘quvchilari o‘rtasida voleybol, shaxmat va yengil atletika bo‘yicha musobaqalar tashkil etildi.",
        fullText: "Jismoniy tarbiya o‘qituvchilari tashabbusi bilan maktab sport zalida o‘quvchilar o‘rtasida sog‘lom raqobat va jamoaviylikni mustahkamlovchi sport festivali bo‘lib o‘tdi.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd1qxyXxxsgRHlqtsIqRZ_hC1eMlHxSCwvqQXharNajQ&s=10"
      }
    ],
  
    // 10. FOTOGALEREYA (O'z rasmlaringiz URL manzilini img maydoniga yozing)
    gallery: [
      { id: 1, category: "Maktab binosi", title: "Maktab asosiy kirish qismi va hovlisi", hint: "Rasm URL: SCHOOL_CONFIG.gallery[0].img", img: "" },
      { id: 2, category: "Dars jarayoni", title: "Axborot texnologiyalari sinfidagi amaliy mashg‘ulot", hint: "Rasm URL: SCHOOL_CONFIG.gallery[1].img", img: "" },
      { id: 3, category: "Tadbirlar", title: "Ma’naviy-ma’rifiy kecha va uchrashuv", hint: "Rasm URL: SCHOOL_CONFIG.gallery[2].img", img: "" },
      { id: 4, category: "Sport musobaqalari", title: "Maktab sport zalidagi jamoaviy musobaqa", hint: "Rasm URL: SCHOOL_CONFIG.gallery[3].img", img: "" },
      { id: 5, category: "O‘quvchilar hayoti", title: "Kutubxonada kitobxon o‘quvchilar davrasi", hint: "Rasm URL: SCHOOL_CONFIG.gallery[4].img", img: "" },
      { id: 6, category: "Bayramlar", title: "“Birinchi qo‘ng‘iroq” va bayram tadbiri", hint: "Rasm URL: SCHOOL_CONFIG.gallery[5].img", img: "" }
    ],
  
    // 11. VIDEO LAVHALAR (YouTube embed URL manzillarini kiriting)
    videos: [
      {
        title: "Andijon tumani 39-maktab rasmiy video taqdimoti",
        duration: "03:45",
        embedUrl: "" // Masalan: "[https://www.youtube.com/embed/VIDEO_ID](https://www.youtube.com/embed/VIDEO_ID)"
      },
      {
        title: "Zamonaviy sinf xonalari va laboratoriya sharhi",
        duration: "02:20",
        embedUrl: ""
      },
      {
        title: "O‘quvchilar ijodiy kechasi va bayram tadbiri",
        duration: "04:10",
        embedUrl: ""
      }
    ],
  
    // 12. YUTUQLAR VA TADBIRLAR
    achievements: [
      { badge: "O‘quvchilar yutuqlari", title: "Oliy ta’lim muassasalariga kirish ko‘rsatkichlari", desc: "Bitiruvchi sinf o‘quvchilarining nufuzli universitet va institutlarga davlat granti hamda shartnoma asosida qabul qilinishi." },
      { badge: "Fan olimpiadalari", title: "Tuman va viloyat fan olimpiadalari sovrindorlari", desc: "Matematika, fizika, kimyo va chet tillari fanlaridan sovrinli o‘rinlarni egallagan iqtidorli o‘quvchilar." },
      { badge: "Sport musobaqalari", title: "“Umid nihollari” va tuman sport turnirlari", desc: "Shaxmat, voleybol, futbol va yengil atletika yo‘nalishlarida maktab terma jamoasining g‘alabalari." },
      { badge: "Tanlovlar va tadbirlar", title: "“Yosh kitobxon” va ijodiy ko‘rik-tanlovlar", desc: "O‘quvchilarning badiiy ijodi, notiqlik san’ati va ma’naviy-ma’rifiy tadbirlardagi faol ishtiroki." }
    ],
  
    // 13. LOKATSIYA (Google Maps Embed URL va tashqi havola)
    mapEmbedUrl: "", // Google Maps -> Share -> Embed a map -> src="..." havolasini shu yerga qo'ying
    mapOpenUrl: "[https://www.google.com/maps/search/?api=1&query=Andijon+tumani+39-maktab+Andijon+viloyati+Uzbekistan](https://www.google.com/maps/search/?api=1&query=Andijon+tumani+39-maktab+Andijon+viloyati+Uzbekistan)",
    mapDirectionsUrl: "[https://www.google.com/maps/dir/?api=1&destination=Andijon+tumani+39-maktab+Andijon+viloyati+Uzbekistan](https://www.google.com/maps/dir/?api=1&destination=Andijon+tumani+39-maktab+Andijon+viloyati+Uzbekistan)",
  
    // 14. IJTIMOIY TARMOQLAR (Haqiqiy havolalarni shu yerga kiriting)
    socialLinks: {
      instagram: "[https://instagram.com](https://instagram.com)", // INSTAGRAM_URL bilan almashtiring
      telegram: "[https://t.me](https://t.me)" // TELEGRAM_URL bilan almashtiring
    },
  
    // 15. ALOQA MA'LUMOTLARI
    contact: {
      phone: "[+998 XX XXX-XX-XX — telefon raqamini kiriting]",
      email: "[maktab39@example.uz — email manzilini kiriting]",
      address: "Andijon tumani, 39-umumiy o‘rta ta’lim maktabi, Andijon viloyati, O‘zbekiston"
    }
  };
  
  /* ==========================================================================
     INITIALIZATION
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    // Preloader hide
    setTimeout(() => {
      document.getElementById("preloader").classList.add("hidden");
    }, 450);
  
    applyConfigAssets();
    initNavbar();
    renderStats();
    renderLeadership();
    initTeacherCarousel();
    renderEducationTracks();
    initNewsCarousel();
    initGallery();
    initVideos();
    renderAchievements();
    initLocationAndSocials();
    initContactForm();
    initScrollReveal();
  });
  
  function applyConfigAssets() {
    if (SCHOOL_CONFIG.heroImage) {
      document.getElementById("heroBgLayer").style.backgroundImage = `url('${SCHOOL_CONFIG.heroImage}')`;
    }
    if (SCHOOL_CONFIG.aboutImages.building) {
      const el = document.getElementById("aboutMainImg");
      el.style.backgroundImage = `url('${SCHOOL_CONFIG.aboutImages.building}')`;
      el.innerHTML = `<div class="ph-badge">Maktab binosi</div>`;
    }
    if (SCHOOL_CONFIG.aboutImages.classroom) {
      const el = document.getElementById("aboutClassImg");
      el.style.backgroundImage = `url('${SCHOOL_CONFIG.aboutImages.classroom}')`;
      el.innerHTML = `<div class="ph-badge">Sinf xonasi</div>`;
    }
  }
  
  /* ==========================================================================
     NAVBAR & ACTIVE SCROLL SPY
     ========================================================================== */
  function initNavbar() {
    const navbar = document.getElementById("navbar");
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");
  
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
  
      let currentId = "";
      sections.forEach(sec => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
          currentId = sec.getAttribute("id");
        }
      });
  
      links.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
          link.classList.add("active");
        }
      });
    });
  
    // Mobile Menu
    const hamburger = document.getElementById("hamburgerBtn");
    const drawer = document.getElementById("mobileDrawer");
    const closeBtn = document.getElementById("closeDrawerBtn");
  
    hamburger.addEventListener("click", () => drawer.classList.add("open"));
    closeBtn.addEventListener("click", () => drawer.classList.remove("open"));
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.classList.remove("open");
    });
    drawer.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => drawer.classList.remove("open"));
    });
  }
  
  /* ==========================================================================
     ANIMATED COUNTERS (STATISTICS)
     ========================================================================== */
  function renderStats() {
    const grid = document.getElementById("statsGrid");
    grid.innerHTML = SCHOOL_CONFIG.statistics.map((s, idx) => `
      <div class="stat-card">
        <div class="stat-icon">${s.icon}</div>
        <div class="stat-number" data-target="${s.value}" data-suffix="${s.suffix}" id="statNum${idx}">0</div>
        <div class="stat-label">${s.label}</div>
        <div class="stat-note">${s.note}</div>
      </div>
    `).join("");
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll(".stat-number").forEach(el => animateCounter(el));
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
  
    observer.observe(grid);
  }
  
  function animateCounter(el) {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
  
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const current = Math.floor(progress * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }
  
  /* ==========================================================================
     RAHBARIYAT
     ========================================================================== */
  function renderLeadership() {
    const grid = document.getElementById("leadershipGrid");
    grid.innerHTML = SCHOOL_CONFIG.leadership.map(l => `
      <article class="leader-card">
        <div class="avatar-placeholder" style="${l.photo ? `background-image:url('${l.photo}')` : ''}">
          ${l.photo ? '' : '<span style="font-size:2.4rem; margin-bottom:6px;">👤</span><span>Rasm o‘rni (SCHOOL_CONFIG.leadership)</span>'}
        </div>
        <div class="leader-body">
          <span class="role-pill">${l.role}</span>
          <h3 class="leader-name">${l.name}</h3>
          <p class="leader-bio">${l.bio}</p>
          <a href="#boglanish" class="btn-outline" style="width:100%;">Bog‘lanish</a>
        </div>
      </article>
    `).join("");
  }
  
  /* ==========================================================================
     GENERIC RESPONSIVE CAROUSEL HELPER (AUTOPLAY + SWIPE + DOTS)
     ========================================================================== */
  function setupCarousel({ viewportId, trackId, prevBtnId, nextBtnId, dotsId, itemCount }) {
    const viewport = document.getElementById(viewportId);
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const dotsContainer = document.getElementById(dotsId);
  
    let currentIndex = 0;
    let isPaused = false;
    let touchStartX = 0;
  
    function getVisibleCount() {
      if (window.innerWidth <= 600) return 1;
      if (window.innerWidth <= 1120) return 2;
      return 3;
    }
  
    function maxIndex() {
      return Math.max(0, itemCount - getVisibleCount());
    }
  
    function renderDots() {
      const count = maxIndex() + 1;
      dotsContainer.innerHTML = Array(count).fill(0).map((_, i) => `
        <button class="c-dot ${i === currentIndex ? 'active' : ''}" data-idx="${i}" aria-label="Slayd ${i + 1}"></button>
      `).join("");
  
      dotsContainer.querySelectorAll(".c-dot").forEach(dot => {
        dot.addEventListener("click", () => {
          currentIndex = Number(dot.dataset.idx);
          updatePosition();
        });
      });
    }
  
    function updatePosition() {
      if (currentIndex > maxIndex()) currentIndex = 0;
      if (currentIndex < 0) currentIndex = maxIndex();
  
      const firstCard = track.children[0];
      if (!firstCard) return;
      const stepPx = firstCard.getBoundingClientRect().width + 22;
      track.style.transform = `translateX(-${currentIndex * stepPx}px)`;
  
      dotsContainer.querySelectorAll(".c-dot").forEach((d, idx) => {
        d.classList.toggle("active", idx === currentIndex);
      });
    }
  
    prevBtn.addEventListener("click", () => {
      currentIndex--;
      updatePosition();
    });
  
    nextBtn.addEventListener("click", () => {
      currentIndex++;
      updatePosition();
    });
  
    // Pause on hover
    viewport.addEventListener("mouseenter", () => { isPaused = true; });
    viewport.addEventListener("mouseleave", () => { isPaused = false; });
  
    // Touch swipe support
    viewport.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
      isPaused = true;
    }, { passive: true });
  
    viewport.addEventListener("touchend", (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        currentIndex += diff > 0 ? 1 : -1;
        updatePosition();
      }
      isPaused = false;
    });
  
    // Autoplay
    setInterval(() => {
      if (!isPaused) {
        currentIndex++;
        updatePosition();
      }
    }, 4500);
  
    window.addEventListener("resize", () => {
      renderDots();
      updatePosition();
    });
  
    renderDots();
    updatePosition();
  }
  
  /* ==========================================================================
     O'QITUVCHILAR CAROUSEL
     ========================================================================== */
  function initTeacherCarousel() {
    const track = document.getElementById("teacherTrack");
    track.innerHTML = SCHOOL_CONFIG.teachers.map(t => `
      <article class="teacher-card">
        <div class="teacher-photo-ph" style="${t.photo ? `background-image:url('${t.photo}')` : ''}">
          ${t.photo ? '' : '<span style="font-size:2.2rem; margin-bottom:4px;">👩‍🏫</span><span>O‘qituvchi rasmi o‘rni</span>'}
        </div>
        <div class="teacher-body">
          <div class="teacher-subject">${t.subject}</div>
          <h3 class="teacher-name">${t.name}</h3>
          <div class="teacher-exp">Tajriba: ${t.experience}</div>
          <p class="teacher-desc">${t.desc}</p>
        </div>
      </article>
    `).join("");
  
    setupCarousel({
      viewportId: "teacherViewport",
      trackId: "teacherTrack",
      prevBtnId: "teacherPrevBtn",
      nextBtnId: "teacherNextBtn",
      dotsId: "teacherDots",
      itemCount: SCHOOL_CONFIG.teachers.length
    });
  }
  
  /* ==========================================================================
     TA'LIM YO'NALISHLARI
     ========================================================================== */
  function renderEducationTracks() {
    const grid = document.getElementById("tracksGrid");
    grid.innerHTML = SCHOOL_CONFIG.educationTracks.map(item => `
      <article class="track-card">
        <div class="track-icon">${item.icon}</div>
        <h3 class="track-title">${item.title}</h3>
        <p class="track-desc">${item.desc}</p>
      </article>
    `).join("");
  }
  
  /* ==========================================================================
     YANGILIKLAR CAROUSEL & MODAL
     ========================================================================== */
  function initNewsCarousel() {
    const track = document.getElementById("newsTrack");
    track.innerHTML = SCHOOL_CONFIG.news.map(n => `
      <article class="news-card">
        <div class="news-img-ph" style="${n.image ? `background-image:url('${n.image}')` : ''}">
          ${n.image ? '' : '<span style="font-size:1.8rem; margin-bottom:6px;">📰</span><span>Yangilik rasmi o‘rni</span>'}
        </div>
        <div class="news-body">
          <div class="news-date">📅 ${n.date}</div>
          <h3 class="news-title">${n.title}</h3>
          <p class="news-excerpt">${n.excerpt}</p>
          <button type="button" class="btn-outline news-detail-btn" data-id="${n.id}">Batafsil →</button>
        </div>
      </article>
    `).join("");
  
    track.querySelectorAll(".news-detail-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = SCHOOL_CONFIG.news.find(x => x.id === Number(btn.dataset.id));
        if (!item) return;
        document.getElementById("newsModalDate").textContent = item.date;
        document.getElementById("newsModalTitle").textContent = item.title;
        document.getElementById("newsModalContent").textContent = item.fullText;
        const imgEl = document.getElementById("newsModalImg");
        if (item.image) {
          imgEl.style.backgroundImage = `url('${item.image}')`;
          imgEl.innerHTML = "";
        } else {
          imgEl.style.backgroundImage = "";
          imgEl.innerHTML = "<span>📰 Yangilik rasmi o‘rni (SCHOOL_CONFIG.news)</span>";
        }
        document.getElementById("newsModal").classList.add("open");
      });
    });
  
    document.getElementById("closeNewsModal").addEventListener("click", () => {
      document.getElementById("newsModal").classList.remove("open");
    });
  
    setupCarousel({
      viewportId: "newsViewport",
      trackId: "newsTrack",
      prevBtnId: "newsPrevBtn",
      nextBtnId: "newsNextBtn",
      dotsId: "newsDots",
      itemCount: SCHOOL_CONFIG.news.length
    });
  }
  
  /* ==========================================================================
     FOTOGALEREYA & LIGHTBOX
     ========================================================================== */
  function initGallery() {
    const filtersContainer = document.getElementById("galleryFilters");
    const grid = document.getElementById("galleryGrid");
    const lightbox = document.getElementById("lightboxModal");
    let activeCat = "Barchasi";
    let filteredItems = [...SCHOOL_CONFIG.gallery];
    let currentLbIndex = 0;
  
    function renderGrid() {
      filteredItems = activeCat === "Barchasi"
        ? [...SCHOOL_CONFIG.gallery]
        : SCHOOL_CONFIG.gallery.filter(g => g.category === activeCat);
  
      grid.innerHTML = filteredItems.map((g, idx) => `
        <div class="gallery-item" data-idx="${idx}">
          <div class="gallery-ph-fill" style="${g.img ? `background-image:url('${g.img}')` : ''}">
            ${g.img ? '' : `<span style="font-size:2rem; margin-bottom:6px;">🖼️</span><strong style="color:var(--navy); font-size:0.9rem;">Rasm o‘rni</strong><span style="font-size:0.74rem; color:var(--text-muted); margin-top:4px;">${g.hint}</span>`}
          </div>
          <div class="gallery-overlay-bar">
            <span style="font-size:0.72rem; color:var(--gold-light); font-weight:700;">${g.category}</span>
            <div style="font-weight:600; font-size:0.9rem;">${g.title}</div>
          </div>
        </div>
      `).join("");
  
      grid.querySelectorAll(".gallery-item").forEach(card => {
        card.addEventListener("click", () => {
          currentLbIndex = Number(card.dataset.idx);
          openLightbox();
        });
      });
    }
  
    function openLightbox() {
      const item = filteredItems[currentLbIndex];
      if (!item) return;
      const media = document.getElementById("lbMediaContainer");
      if (item.img) {
        media.style.backgroundImage = `url('${item.img}')`;
        media.innerHTML = "";
      } else {
        media.style.backgroundImage = "";
        media.innerHTML = `<span style="font-size:3rem; margin-bottom:10px;">📷</span><h4>Rasm o‘rni: ${item.title}</h4><p style="font-size:0.84rem; color:#94A3B8; margin-top:6px;">O‘z suratingizni <code>${item.hint}</code> orqali yuklang</p>`;
      }
      document.getElementById("lbCategory").textContent = item.category;
      document.getElementById("lbTitle").textContent = item.title;
      document.getElementById("lbHint").textContent = item.hint;
      lightbox.classList.add("open");
    }
  
    document.getElementById("lbPrevBtn").addEventListener("click", () => {
      currentLbIndex = (currentLbIndex - 1 + filteredItems.length) % filteredItems.length;
      openLightbox();
    });
  
    document.getElementById("lbNextBtn").addEventListener("click", () => {
      currentLbIndex = (currentLbIndex + 1) % filteredItems.length;
      openLightbox();
    });
  
    document.getElementById("closeLightboxBtn").addEventListener("click", () => {
      lightbox.classList.remove("open");
    });
  
    filtersContainer.querySelectorAll(".filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        filtersContainer.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.cat;
        renderGrid();
      });
    });
  
    renderGrid();
  }
  
  /* ==========================================================================
     VIDEO MODAL SECTION
     ========================================================================== */
  function initVideos() {
    const sideList = document.getElementById("sideVideosList");
    const modal = document.getElementById("videoModal");
    const frame = document.getElementById("videoPlayerFrame");
  
    document.getElementById("mainVideoTitle").textContent = SCHOOL_CONFIG.videos[0].title;
  
    sideList.innerHTML = SCHOOL_CONFIG.videos.map((v, idx) => `
      <div class="side-video-item" data-idx="${idx}">
        <div class="sv-play">▶</div>
        <div>
          <div style="font-weight:700; font-size:0.92rem; color:var(--navy);">${v.title}</div>
          <div style="font-size:0.78rem; color:var(--text-muted);">Davomiyligi: ${v.duration} • Videoni ko‘rish</div>
        </div>
      </div>
    `).join("");
  
    function openVideo(idx) {
      const v = SCHOOL_CONFIG.videos[idx];
      document.getElementById("videoModalTitle").textContent = v.title;
      if (v.embedUrl) {
        frame.innerHTML = `<iframe width="100%" height="100%" src="${v.embedUrl}" title="${v.title}" frameborder="0" allowfullscreen></iframe>`;
      } else {
        frame.innerHTML = `
          <div style="font-size:2.5rem; margin-bottom:10px;">🎬</div>
          <h4 style="color:#fff; margin-bottom:6px;">Video havola o‘rni</h4>
          <p style="font-size:0.86rem; max-width:440px;">
            Maktab videolavhasini ko‘rsatish uchun <code>script.js</code> faylidagi <code>SCHOOL_CONFIG.videos[${idx}].embedUrl</code> maydoniga YouTube embed havolasini kiriting.
          </p>
        `;
      }
      modal.classList.add("open");
    }
  
    document.getElementById("mainVideoTrigger").addEventListener("click", () => openVideo(0));
    sideList.querySelectorAll(".side-video-item").forEach(item => {
      item.addEventListener("click", () => openVideo(Number(item.dataset.idx)));
    });
  
    document.getElementById("closeVideoModal").addEventListener("click", () => {
      modal.classList.remove("open");
      frame.innerHTML = "";
    });
  
    // Close any modal on backdrop click
    document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove("open");
          frame.innerHTML = "";
        }
      });
    });
  }
  
  /* ==========================================================================
     YUTUQLAR VA TADBIRLAR
     ========================================================================== */
  function renderAchievements() {
    const grid = document.getElementById("achievementsGrid");
    grid.innerHTML = SCHOOL_CONFIG.achievements.map(a => `
      <article class="ach-card">
        <div style="font-size:1.8rem;">🏅</div>
        <div>
          <span class="ach-badge">${a.badge}</span>
          <h3 style="font-size:1.05rem; color:var(--navy); margin-bottom:6px;">${a.title}</h3>
          <p style="font-size:0.87rem; color:var(--text-secondary);">${a.desc}</p>
        </div>
      </article>
    `).join("");
  }
  
  /* ==========================================================================
     LOKATSIYA & SOCIAL LINKS
     ========================================================================== */
  function initLocationAndSocials() {
    const mapContainer = document.getElementById("mapContainer");
    if (SCHOOL_CONFIG.mapEmbedUrl) {
      mapContainer.style.padding = "0";
      mapContainer.innerHTML = `<iframe src="${SCHOOL_CONFIG.mapEmbedUrl}" width="100%" height="100%" style="border:0; min-height:320px;" allowfullscreen="" loading="lazy"></iframe>`;
    } else {
      mapContainer.innerHTML = `
        <div>
          <div style="font-size:2.4rem; margin-bottom:8px;">🗺️</div>
          <h4 style="color:var(--navy); margin-bottom:6px;">Google Maps xarita o‘rni</h4>
          <p style="font-size:0.84rem; color:var(--text-secondary); max-width:360px;">
            Andijon tumani 39-maktabning aniq koordinatalari kiritilmagan. <code>SCHOOL_CONFIG.mapEmbedUrl</code> orqali interaktiv xaritani ulang.
          </p>
        </div>
      `;
    }
  
    document.getElementById("openMapsBtn").href = SCHOOL_CONFIG.mapOpenUrl;
    document.getElementById("directionsBtn").href = SCHOOL_CONFIG.mapDirectionsUrl;
  
    document.getElementById("instagramLinkBtn").href = SCHOOL_CONFIG.socialLinks.instagram;
    document.getElementById("telegramLinkBtn").href = SCHOOL_CONFIG.socialLinks.telegram;
    document.getElementById("footerInstaLink").href = SCHOOL_CONFIG.socialLinks.instagram;
    document.getElementById("footerTgLink").href = SCHOOL_CONFIG.socialLinks.telegram;
  
    document.getElementById("contactPhoneDisplay").textContent = SCHOOL_CONFIG.contact.phone;
    document.getElementById("contactEmailDisplay").textContent = SCHOOL_CONFIG.contact.email;
    document.getElementById("contactAddressDisplay").textContent = SCHOOL_CONFIG.contact.address;
  }
  
  /* ==========================================================================
     CONTACT FORM VALIDATION (HONEST CLIENT-SIDE FEEDBACK)
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const nameInput = document.getElementById("senderName");
    const phoneInput = document.getElementById("senderPhone");
    const msgInput = document.getElementById("senderMessage");
    const feedback = document.getElementById("formFeedbackBox");
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
  
      document.getElementById("nameError").textContent = "";
      document.getElementById("phoneError").textContent = "";
      document.getElementById("messageError").textContent = "";
  
      if (nameInput.value.trim().length < 2) {
        document.getElementById("nameError").textContent = "Iltimos, ismingizni to‘liq kiriting.";
        valid = false;
      }
  
      if (phoneInput.value.trim().length < 7) {
        document.getElementById("phoneError").textContent = "Iltimos, to‘g‘ri telefon raqamini kiriting.";
        valid = false;
      }
  
      if (msgInput.value.trim().length < 5) {
        document.getElementById("messageError").textContent = "Xabar matni kamida 5 ta belgidan iborat bo‘lishi kerak.";
        valid = false;
      }
  
      if (!valid) return;
  
      feedback.innerHTML = `
        <strong>✅ Murojaat ma’lumotlari tekshirildi (${nameInput.value.trim()}):</strong><br/>
        Eslatma: Ushbu sayt hozircha server (backend) yoki Telegram botga ulanmagan. Haqiqiy xabar yetkazilishi uchun administrator tomonidan backend API yoki Telegram Bot integratsiyasi ulanishi lozim.
      `;
      feedback.classList.add("show");
      form.reset();
    });
  }
  
  /* ==========================================================================
     SCROLL REVEAL ANIMATION
     ========================================================================== */
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  }
