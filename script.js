/* =========================================================
   SRI ASRI NAPITUPULU — SKRIP INTERAKTIF PORTOFOLIO
   JavaScript Vanilla (ES6+) yang bersih dan modular.
   Ubah data CERTIFICATES atau PROJECTS di bawah ini melalui Visual Studio Code.
   ========================================================= */

(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* =======================================================
     1. DATA SERTIFIKAT (9 Sertifikat Resmi)
     ======================================================= */
  const CERTIFICATES = [
    {
      id: 'cert-dicoding-frontend',
      title: 'Belajar Membuat Front-End Web untuk Pemula',
      issuer: 'Dicoding Indonesia',
      date: '16 September 2026',
      category: 'technical',
      categoryLabel: 'Sertifikasi Teknis',
      recognitionType: 'Sertifikat Kompetensi',
      image: 'assets/certificates/dicoding-frontend-pemula-2026.png',
      alt: 'Sertifikat Kompetensi Belajar Membuat Front-End Web untuk Pemula dari Dicoding Indonesia'
    },
    {
      id: 'cert-dicoding-web',
      title: 'Belajar Dasar Pemrograman Web',
      issuer: 'Dicoding Indonesia',
      date: '16 September 2026',
      category: 'technical',
      categoryLabel: 'Sertifikasi Teknis',
      recognitionType: 'Sertifikat Kompetensi',
      image: 'assets/certificates/dicoding-dasar-pemrograman-web-2026.png',
      alt: 'Sertifikat Kompetensi Belajar Dasar Pemrograman Web dari Dicoding Indonesia'
    },
    {
      id: 'cert-dicoding-js',
      title: 'Belajar Dasar Pemrograman JavaScript',
      issuer: 'Dicoding Indonesia',
      date: '14 September 2026',
      category: 'technical',
      categoryLabel: 'Sertifikasi Teknis',
      recognitionType: 'Sertifikat Kompetensi',
      image: 'assets/certificates/dicoding-dasar-javascript-2026.png',
      alt: 'Sertifikat Kompetensi Belajar Dasar Pemrograman JavaScript dari Dicoding Indonesia'
    },
    {
      id: 'cert-agentic-ai',
      title: 'Agentic AI Hackathon 2026 – Online Workshop',
      issuer: 'Sokrates & AWS',
      date: '11 September 2026',
      category: 'conference',
      categoryLabel: 'Konferensi & Lokakarya',
      recognitionType: 'Sertifikat Partisipasi',
      image: 'assets/certificates/agentic-ai-hackathon-2026.jpg',
      alt: 'Sertifikat Partisipasi Agentic AI Hackathon 2026 Online Workshop dari Sokrates dan AWS'
    },
    {
      id: 'cert-upsi-conference',
      title: 'The 1st UPSI-Indonesia International Joint Conference 2026',
      issuer: 'Persatuan Alumni UPSI Indonesia & UIN SMH Banten',
      date: '21–22 November 2026',
      category: 'conference',
      categoryLabel: 'Konferensi & Lokakarya',
      recognitionType: 'Sertifikat Apresiasi (Peserta)',
      image: 'assets/certificates/upsi-joint-conference-2026.jpg',
      alt: 'Sertifikat Apresiasi The 1st UPSI-Indonesia International Joint Conference 2026'
    },
    {
      id: 'cert-kepenulisan-ilmiah',
      title: 'Seminar Materi Kepenulisan Ilmiah – Forum Studi Kasus Ilmiah',
      issuer: 'DEMA Fakultas Sains UIN SMH Banten',
      date: '26 April 2025',
      category: 'conference',
      categoryLabel: 'Konferensi & Lokakarya',
      recognitionType: 'Sertifikat Peserta',
      image: 'assets/certificates/seminar-kepenulisan-ilmiah-2025.jpg',
      alt: 'Sertifikat Peserta Seminar Materi Kepenulisan Ilmiah Forum Studi Kasus Ilmiah'
    },
    {
      id: 'cert-kiycc',
      title: 'Korea-Indonesia Young Creatives Competition (KIYCC) – Opening Ceremony',
      issuer: 'Korea-Indonesia Connection FISIP UI & MiriCanvas',
      date: '10 Juni 2025',
      category: 'conference',
      categoryLabel: 'Konferensi & Lokakarya',
      recognitionType: 'Sertifikat Apresiasi',
      image: 'assets/certificates/kiycc-opening-ceremony-2025.jpg',
      alt: 'Sertifikat Apresiasi Korea-Indonesia Young Creatives Competition Opening Ceremony'
    },
    {
      id: 'cert-scdt',
      title: 'Scitech Character Development Training (SCDT)',
      issuer: 'DEMA Fakultas Sains UIN SMH Banten',
      date: '14 September 2024',
      category: 'academic',
      categoryLabel: 'Kegiatan Akademik',
      recognitionType: 'Sertifikat Peserta',
      image: 'assets/certificates/scdt-2024.jpg',
      alt: 'Sertifikat Peserta Scitech Character Development Training 2024'
    },
    {
      id: 'cert-ki-ptkin',
      title: 'Kompetisi Ilmiah Perguruan Tinggi Keagamaan Islam Negeri (KI-PTKIN) 2025',
      issuer: 'Fakultas Sains dan Teknologi UIN Raden Fatah Palembang & FORDEK PTKIN',
      date: '10–22 Juli 2025',
      category: 'academic',
      categoryLabel: 'Kegiatan Akademik',
      recognitionType: 'Sertifikat Peserta',
      image: 'assets/certificates/ki-ptkin-2025.png',
      alt: 'Sertifikat Peserta Kompetisi Ilmiah Perguruan Tinggi Keagamaan Islam Negeri 2025'
    }
  ];

  /* =======================================================
     2. DATA PROYEK (Seluruh 4 Proyek Individu)
     ======================================================= */
  const PROJECTS = [
    {
      id: 'studyflow',
      number: '01',
      title: 'StudyFlow — Aplikasi Produktivitas Akademik Mahasiswa',
      category: 'Desain UI/UX Aplikasi Mobile',
      projectType: 'Proyek Individu',
      role: 'UI/UX Designer',
      tools: ['Figma'],
      platform: 'Prototipe Aplikasi Mobile (Figma)',
      description:
        'StudyFlow adalah aplikasi produktivitas akademik mahasiswa yang dirancang untuk membantu mahasiswa mengelola aktivitas perkuliahan secara lebih terstruktur.',
      features: [
        'Masuk dan pendaftaran akun',
        'Dasbor mahasiswa',
        'Jadwal kuliah',
        'Manajemen tugas',
        'Catatan kuliah',
        'Progres belajar',
        'Profil mahasiswa'
      ],
      ctaLabel: 'Jelajahi Prototipe',
      ctaUrl: 'https://www.figma.com/proto/N9YGSn6neDCDZWauQLUaEX/StudyFlow?t=zhTGoTipqyqwP9iq-1',
      images: [
        {
          src: 'assets/projects/studyflow/authentication-dashboard.png',
          caption: 'Papan Desain UI StudyFlow: Tampilan layar pembuka, Masuk & Daftar, serta Beranda/Dasbor.'
        },
        {
          src: 'assets/projects/studyflow/tasks-calendar-progress.png',
          caption: 'Papan Desain UI StudyFlow: Jadwal kuliah, daftar tugas, tambah tugas, catatan, progres mingguan, dan profil.'
        }
      ]
    },
    {
      id: 'kliin-laundry',
      number: '02',
      title: 'Kliin Laundry — Aplikasi Layanan Laundry',
      category: 'Desain UI/UX Aplikasi Mobile',
      projectType: 'Proyek Individu',
      role: 'UI/UX Designer',
      tools: ['Figma'],
      platform: 'Prototipe Aplikasi Mobile (Figma)',
      description:
        'Kliin Laundry merupakan proyek perancangan konsep UI/UX aplikasi layanan laundry yang bertujuan memudahkan pengguna dalam mengakses informasi layanan, melihat daftar harga, melakukan pemesanan, serta memantau status laundry. Proyek ini berfokus pada perancangan tampilan dan pengalaman pengguna agar aplikasi mudah dipahami dan digunakan.',
      features: [
        'Layar pembuka',
        'Masuk dan pendaftaran akun',
        'Informasi layanan laundry',
        'Daftar harga layanan',
        'Pemesanan laundry',
        'Penjadwalan penjemputan',
        'Pelacakan status pesanan',
        'Pembayaran',
        'Profil pengguna'
      ],
      ctaLabel: 'Jelajahi Prototipe',
      ctaUrl: 'https://www.figma.com/proto/xPENsCUwCE8pCtBNoIy1uJ/Loundry?node-id=55-87&t=zhTGoTipqyqwP9iq-1',
      images: [
        {
          src: 'assets/projects/kliin-laundry/home-booking-tracking.png',
          caption: 'Prototipe Figma Kliin Laundry: Tampilan layanan utama, alur pemesanan, pelacakan pesanan aktif, dan profil.'
        },
        {
          src: 'assets/projects/kliin-laundry/splash-login-register.png',
          caption: 'Gambar pengganti sementara untuk tampilan Splash, Masuk & Daftar — silakan ganti dengan hasil ekspor layar dari Figma.'
        },
        {
          src: 'assets/projects/kliin-laundry/payment-profile.png',
          caption: 'Gambar pengganti sementara untuk tampilan Pembayaran & Profil — silakan ganti dengan hasil ekspor layar dari Figma.'
        }
      ]
    },
    {
      id: 'falaq-terpadu',
      number: '03',
      title: 'Falaq Terpadu — Media Pembelajaran Digital',
      category: 'Konsep Desain UI/UX',
      projectType: 'Proyek Individu',
      role: 'UI/UX Designer',
      tools: ['Figma'],
      platform: 'Desain Mockup Figma (Konsep Desain)',
      description:
        'Falaq Terpadu merupakan proyek pengembangan konsep media pembelajaran digital di bidang ilmu falak, khususnya mengenai pemahaman dan perhitungan arah kiblat. Proyek ini bertujuan membantu pengguna memahami materi ilmu falak melalui penyajian informasi pembelajaran dan visualisasi yang interaktif.',
      features: [
        'Akses lokasi',
        'Jadwal waktu shalat',
        'Arah kiblat',
        'Kalender Islam',
        'Analisis hilal',
        'Transparansi perhitungan hisab'
      ],
      ctaLabel: 'Lihat Desain Figma',
      ctaUrl: 'https://www.figma.com/design/kMNKFsE1T7X5y6v70cV36q/Mockup_Falak_Terpadu?node-id=0-1&t=zhTGoTipqyqwP9iq-1',
      images: [
        {
          src: 'assets/projects/falaq-terpadu/app-screens.png',
          caption: 'Desain Mockup Figma Falaq Terpadu: Layar pembuka, akses lokasi GPS, waktu shalat, kompas arah kiblat, kalender Islam, dan analisis hilal.'
        }
      ]
    },
    {
      id: 'cookiesku',
      number: '04',
      title: 'CookiesU — Website Toko Kue',
      category: 'Frontend Development',
      projectType: 'Proyek Individu',
      role: 'Perancang Website & Frontend Developer',
      tools: ['Visual Studio Code', 'HTML5', 'CSS3', 'JavaScript'],
      platform: 'Website Statis · Dihosting di GitHub Pages',
      description:
        'CookiesU merupakan proyek perancangan dan pengembangan website untuk toko cookies yang bertujuan memperkenalkan produk dan memudahkan pelanggan memperoleh informasi mengenai toko. Website ini dirancang dengan beberapa halaman, yaitu Home, About, Menu, Gallery, Testimonials, dan Contact. Website juga menyediakan informasi produk serta akses pemesanan melalui fitur Order Now.',
      features: [
        'Halaman Beranda (Home)',
        'Bagian Tentang Kami (About)',
        'Daftar Menu Produk',
        'Galeri Produk',
        'Testimoni Pelanggan',
        'Halaman Kontak',
        'Akses Pemesanan (Order Now)'
      ],
      ctaLabel: 'Kunjungi Website',
      ctaUrl: 'https://asri245.github.io/cookiesu/',
      images: [
        {
          src: 'assets/projects/cookiesku/website-homepage.png',
          caption: 'Tampilan beranda website CookiesU yang dirancang dan dibangun secara individu menggunakan HTML5, CSS3, dan JavaScript di Visual Studio Code.'
        }
      ]
    }
  ];

  /* =======================================================
     3. REFERENSI ELEMEN DOM
     ======================================================= */
  const siteHeader = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const backToTop = document.getElementById('backToTop');

  const certGrid = document.getElementById('certGrid');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

  const certLightbox = document.getElementById('certLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxType = document.getElementById('lightboxType');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const projectsGrid = document.getElementById('projectsGrid');
  const projectModal = document.getElementById('projectModal');
  const projectModalClose = document.getElementById('projectModalClose');
  const modalMainImg = document.getElementById('modalMainImg');
  const modalImgCaption = document.getElementById('modalImgCaption');
  const modalThumbs = document.getElementById('modalThumbs');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const modalBadges = document.getElementById('modalBadges');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalCta = document.getElementById('modalCta');
  const modalCtaLabel = document.getElementById('modalCtaLabel');

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  const copyFeedback = document.getElementById('copyFeedback');

  /* =======================================================
     4. STATUS INTERAKSI
     ======================================================= */
  let activeFilter = 'all';
  let filteredCertificates = [...CERTIFICATES];
  let currentCertIndex = 0;

  let currentProject = null;
  let currentProjectImgIndex = 0;
  let lastFocusedElement = null;

  /* =======================================================
     5. NAVIGASI & PERILAKU GULIR (SCROLL)
     ======================================================= */
  function setMobileMenu(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.classList.toggle('open', isOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!currentlyOpen);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.classList.contains('open')) return;
      if (!siteHeader.contains(event.target)) {
        setMobileMenu(false);
      }
    });
  }

  function handleScrollUI() {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 12);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 420);
    }
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 130;
    let activeId = sections[0]?.id || 'home';

    for (const section of sections) {
      if (section.offsetTop <= scrollPosition) {
        activeId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', targetId === activeId);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      handleScrollUI();
      updateActiveNavLink();
    },
    { passive: true }
  );

  handleScrollUI();
  updateActiveNavLink();

  /* =======================================================
     6. ANIMASI MUNCUL SAAT DIGULIR (SCROLL REVEAL)
     ======================================================= */
  function checkAndRevealInView() {
    const triggerBottom = window.innerHeight + 60;
    document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add('is-visible');
      }
    });
  }

  const revealObserver =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
        )
      : null;

  function observeReveals(root = document) {
    const targets = root.querySelectorAll('.reveal:not(.is-visible)');
    targets.forEach((el) => {
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });
    checkAndRevealInView();
  }

  window.addEventListener('scroll', checkAndRevealInView, { passive: true });
  observeReveals();

  /* =======================================================
     7. RENDER SERTIFIKAT, FILTER & LIGHTBOX
     ======================================================= */
  function createElement(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderCertificates(filterKey) {
    if (!certGrid) return;
    activeFilter = filterKey;
    filteredCertificates =
      filterKey === 'all'
        ? [...CERTIFICATES]
        : CERTIFICATES.filter((cert) => cert.category === filterKey);

    certGrid.innerHTML = '';

    filteredCertificates.forEach((cert, index) => {
      const card = createElement('article', 'cert-card reveal is-visible');

      const thumbBtn = createElement('button', 'cert-thumb-btn');
      thumbBtn.type = 'button';
      thumbBtn.setAttribute('aria-label', `Pratinjau sertifikat: ${cert.title}`);
      thumbBtn.addEventListener('click', () => openLightbox(index));

      const img = createElement('img', 'cert-thumb-img');
      img.src = cert.image;
      img.alt = cert.alt;
      img.decoding = 'async';

      const zoomPill = createElement('span', 'cert-zoom-pill');
      zoomPill.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7"/>
          <path stroke-linecap="round" stroke-linejoin="round" d="m20 20-3.5-3.5M11 8v6m-3-3h6"/>
        </svg>
        <span>Pratinjau</span>
      `;

      thumbBtn.append(img, zoomPill);

      const body = createElement('div', 'cert-body');
      const metaTop = createElement('div', 'cert-meta-top');
      metaTop.append(
        createElement('span', 'cert-type-badge', cert.recognitionType),
        createElement('span', 'cert-date', cert.date)
      );

      const title = createElement('h3', 'cert-title', cert.title);
      const issuer = createElement('p', 'cert-issuer', `${cert.issuer} · ${cert.categoryLabel}`);

      const previewBtn = createElement('button', 'cert-preview-link', 'Lihat Sertifikat Lengkap →');
      previewBtn.type = 'button';
      previewBtn.addEventListener('click', () => openLightbox(index));

      body.append(metaTop, title, issuer, previewBtn);
      card.append(thumbBtn, body);
      certGrid.appendChild(card);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';
      filterButtons.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle('active', isCurrent);
        item.setAttribute('aria-selected', String(isCurrent));
      });
      renderCertificates(selected);
    });
  });

  function updateLightboxView() {
    const cert = filteredCertificates[currentCertIndex];
    if (!cert) return;

    lightboxImg.src = cert.image;
    lightboxImg.alt = cert.alt;
    lightboxTitle.textContent = cert.title;
    lightboxMeta.textContent = `${cert.issuer} · ${cert.date} · ${cert.categoryLabel}`;
    lightboxType.textContent = cert.recognitionType;
    lightboxCounter.textContent = `${currentCertIndex + 1} / ${filteredCertificates.length}`;

    const multiple = filteredCertificates.length > 1;
    lightboxPrev.hidden = !multiple;
    lightboxNext.hidden = !multiple;
  }

  function openLightbox(index) {
    lastFocusedElement = document.activeElement;
    currentCertIndex = index;
    updateLightboxView();
    certLightbox.hidden = false;
    document.body.classList.add('modal-open');
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (certLightbox.hidden) return;
    certLightbox.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  }

  function stepLightbox(delta) {
    if (!filteredCertificates.length) return;
    currentCertIndex =
      (currentCertIndex + delta + filteredCertificates.length) % filteredCertificates.length;
    updateLightboxView();
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => stepLightbox(-1));
  lightboxNext?.addEventListener('click', () => stepLightbox(1));

  certLightbox?.addEventListener('click', (event) => {
    if (event.target === certLightbox) closeLightbox();
  });

  renderCertificates('all');

  /* =======================================================
     8. RENDER PROYEK & MODAL DETAIL
     ======================================================= */
  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = '';

    PROJECTS.forEach((project) => {
      const card = createElement('article', 'project-card reveal');

      const thumbWrap = createElement('div', 'project-thumb-wrap');
      const thumbImg = createElement('img', 'project-thumb-img');
      thumbImg.src = project.images[0].src;
      thumbImg.alt = `Pratinjau ${project.title}`;
      thumbImg.decoding = 'async';

      thumbWrap.append(thumbImg);

      const body = createElement('div', 'project-body');

      const overlayTags = createElement('div', 'project-card-tags');
      overlayTags.append(
        createElement('span', 'project-badge project-badge-individual', 'Jenis Proyek: Proyek Individu'),
        createElement('span', 'project-badge', `Proyek ${project.number}`)
      );

      const categoryLine = createElement('div', 'project-category-line');
      categoryLine.append(
        createElement('span', '', project.category),
        createElement('span', '', `${project.images.length} ${project.images.length > 1 ? 'Layar' : 'Papan Desain'}`)
      );

      const title = createElement('h3', 'project-title', project.title);
      const desc = createElement('p', 'project-desc', project.description);

      const metaGrid = createElement('div', 'project-meta-grid');

      const roleCell = createElement('div', 'project-meta-cell');
      roleCell.append(createElement('span', '', 'Peran'), createElement('strong', '', project.role));

      const ownershipCell = createElement('div', 'project-meta-cell');
      ownershipCell.append(
        createElement('span', '', 'Kepemilikan'),
        createElement('strong', '', project.projectType)
      );

      metaGrid.append(roleCell, ownershipCell);

      const toolsRow = createElement('div', 'project-tools');
      project.tools.forEach((tool) => {
        toolsRow.appendChild(createElement('span', 'tool-chip', tool));
      });

      const actions = createElement('div', 'project-actions');

      const detailsBtn = createElement('button', 'btn btn-secondary btn-sm', 'Lihat Detail Proyek');
      detailsBtn.type = 'button';
      detailsBtn.addEventListener('click', () => openProjectModal(project));

      const ctaLink = createElement('a', 'btn btn-primary btn-sm');
      ctaLink.href = project.ctaUrl;
      ctaLink.target = '_blank';
      ctaLink.rel = 'noopener noreferrer';
      ctaLink.innerHTML = `
        <span>${project.ctaLabel}</span>
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 5h5v5m0-5-9 9M19 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>
        </svg>
      `;

      actions.append(detailsBtn, ctaLink);
      body.append(overlayTags, categoryLine, title, desc, metaGrid, toolsRow, actions);
      card.append(thumbWrap, body);
      projectsGrid.appendChild(card);
    });

    observeReveals(projectsGrid);
  }

  function updateProjectGallery() {
    if (!currentProject) return;
    const slides = currentProject.images;
    const activeSlide = slides[currentProjectImgIndex];

    modalMainImg.src = activeSlide.src;
    modalMainImg.alt = `${currentProject.title} — ${activeSlide.caption}`;
    modalImgCaption.textContent = activeSlide.caption;

    const hasMultiple = slides.length > 1;
    galleryPrev.hidden = !hasMultiple;
    galleryNext.hidden = !hasMultiple;

    modalThumbs.innerHTML = '';
    if (hasMultiple) {
      slides.forEach((slide, idx) => {
        const thumbBtn = createElement(
          'button',
          `gallery-thumb-btn${idx === currentProjectImgIndex ? ' active' : ''}`
        );
        thumbBtn.type = 'button';
        thumbBtn.setAttribute('aria-label', `Lihat tangkapan layar ${idx + 1} dari ${slides.length}`);
        thumbBtn.addEventListener('click', () => {
          currentProjectImgIndex = idx;
          updateProjectGallery();
        });

        const img = createElement('img');
        img.src = slide.src;
        img.alt = slide.caption;
        thumbBtn.appendChild(img);
        modalThumbs.appendChild(thumbBtn);
      });
    }
  }

  function openProjectModal(project) {
    lastFocusedElement = document.activeElement;
    currentProject = project;
    currentProjectImgIndex = 0;

    modalBadges.innerHTML = '';
    modalBadges.append(
      createElement('span', 'project-badge project-badge-individual', 'Jenis Proyek: Proyek Individu'),
      createElement('span', 'project-badge', project.category)
    );

    projectModalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalSpecs.innerHTML = `
      <div><dt>Peran</dt><dd>${project.role}</dd></div>
      <div><dt>Perangkat</dt><dd>${project.tools.join(', ')}</dd></div>
      <div><dt>Jenis Proyek</dt><dd>${project.projectType}</dd></div>
      <div><dt>Media</dt><dd>${project.platform}</dd></div>
    `;

    modalFeatures.innerHTML = '';
    project.features.forEach((feature) => {
      modalFeatures.appendChild(createElement('li', '', feature));
    });

    modalCta.href = project.ctaUrl;
    modalCtaLabel.textContent = project.ctaLabel;

    updateProjectGallery();

    projectModal.hidden = false;
    document.body.classList.add('modal-open');
    projectModalClose.focus();
  }

  function closeProjectModal() {
    if (projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  }

  function stepProjectGallery(delta) {
    if (!currentProject) return;
    const len = currentProject.images.length;
    currentProjectImgIndex = (currentProjectImgIndex + delta + len) % len;
    updateProjectGallery();
  }

  projectModalClose?.addEventListener('click', closeProjectModal);
  galleryPrev?.addEventListener('click', () => stepProjectGallery(-1));
  galleryNext?.addEventListener('click', () => stepProjectGallery(1));

  projectModal?.addEventListener('click', (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  renderProjects();

  /* =======================================================
     9. AKSESIBILITAS KEYBOARD UNTUK MODAL & NAVIGASI
     ======================================================= */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!certLightbox.hidden) closeLightbox();
      if (!projectModal.hidden) closeProjectModal();
      if (navMenu?.classList.contains('open')) setMobileMenu(false);
    }

    if (!certLightbox.hidden) {
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    }

    if (!projectModal.hidden && currentProject && currentProject.images.length > 1) {
      if (event.key === 'ArrowLeft') stepProjectGallery(-1);
      if (event.key === 'ArrowRight') stepProjectGallery(1);
    }
  });

  /* =======================================================
     10. SALIN ALAMAT EMAIL KE PAPAN KLIP
     ======================================================= */
  let copyTimer = null;

  async function copyEmailToClipboard(email) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        return true;
      } catch {
        // Gunakan cadangan execCommand jika izin Clipboard API tidak tersedia
      }
    }

    const tempInput = document.createElement('input');
    tempInput.value = email;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(tempInput);
    return ok;
  }

  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'sriasrinapitupulu@gmail.com';
    try {
      await copyEmailToClipboard(email);
      copyEmailLabel.textContent = 'Tersalin!';
      copyFeedback.textContent = `Alamat email berhasil disalin ke papan klip: ${email}`;
    } catch {
      copyFeedback.textContent = `Silakan salin email secara manual: ${email}`;
    }

    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyEmailLabel.textContent = 'Salin Email';
      copyFeedback.textContent = '';
    }, 2800);
  });
})();
