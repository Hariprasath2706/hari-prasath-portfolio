/**
 * Hari Prasath S — Personal Portfolio Interactions
 * Pure Vanilla JavaScript (zero dependencies)
 * All project data matches the uploaded resume verbatim.
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Project Case Study Data
     (Verified against uploaded resume + actual GitHub repositories)
     ------------------------------------------------------------------------ */
  const PROJECT_DATA = {
    ipl: {
      title: 'IPL Complete Data Analytics',
      category: 'Cricket Analytics',
      scope: '19 Seasons Compiled · Power BI & Excel',
      githubUrl: 'https://github.com/Hariprasath2706/IPL-Data-Analytics',
      image: 'assets/project-ipl.jpg',
      imageAlt: 'IPL Complete Data Analytics project thumbnail',
      isActualScreenshot: false,
      previewNote:
        '<strong>Project Thumbnail:</strong> No dashboard screenshot is uploaded in the GitHub repository yet. View or download <code>IPL Performance.pbix</code> and <code>Top IPL performance.xlsx</code> on GitHub.',
      objective:
        'Compile 19 seasons of IPL awards and achievements into a structured Excel workbook and analyse winners across award categories, players, and teams using Excel PivotTables and Power BI.',
      highlights: [
        'Built an Excel workbook compiling 19 seasons of IPL awards and achievements (Orange Cap, Purple Cap, MVP, Emerging Player, champions, runners-up and more).',
        'Used a PivotTable to summarise winners by award category, player and team.',
        'Published the Power BI file (IPL Performance.pbix) and Excel workbook (Top IPL performance.xlsx) on GitHub.'
      ],
      repoFiles: ['IPL Performance.pbix', 'Top IPL performance.xlsx'],
      metrics: [
        'Orange Cap',
        'Purple Cap',
        'MVP',
        'Emerging Player',
        'Champions',
        'Runners-Up',
        'Winner Summaries'
      ],
      tools: ['Power BI', 'Excel', 'PivotTables']
    },
    netflix: {
      title: 'Netflix Data Analytics Dashboard',
      category: 'Data Analytics',
      scope: 'Interactive Power BI Dashboard',
      githubUrl: 'https://github.com/Hariprasath2706/Netflix-Data-Analytics-Dashboard',
      image: 'assets/project-netflix.jpg',
      imageAlt: 'Netflix Data Analytics Dashboard project thumbnail',
      isActualScreenshot: false,
      previewNote:
        '<strong>Project Thumbnail:</strong> No dashboard screenshot is uploaded in the GitHub repository yet. Open the repository on GitHub to access <code>Netflix1.pbix</code> and <code>netflix_titles.csv</code>.',
      objective:
        'Explore the Netflix titles dataset interactively in Power BI to understand catalog distribution across content types, countries, release years, ratings, and genres.',
      highlights: [
        'Built an interactive Power BI dashboard on the Netflix titles dataset, analysing content by type (movies vs TV shows), country, release year, rating and genre.',
        'Used a map, donut chart, area chart, bar charts and KPI cards.',
        'Published the Power BI report (Netflix1.pbix) and source dataset (netflix_titles.csv) on GitHub.'
      ],
      repoFiles: ['Netflix1.pbix', 'netflix_titles.csv'],
      metrics: [
        'Movies vs TV Shows',
        'Country',
        'Release Year',
        'Rating',
        'Genre'
      ],
      tools: ['Power BI', 'Map Visual', 'Donut Chart', 'Area Chart', 'Bar Charts', 'KPI Cards']
    },
    brewbean: {
      title: 'BrewBean Coffee Shop Sales Analytics',
      category: 'Data Analytics',
      scope: 'Excel Analytics · 800 Sales Transactions & 10 Outlets',
      githubUrl: 'https://github.com/Hariprasath2706/BrewBean-Coffee-Shop-Sales-Analytics',
      image: 'assets/dashboards/brewbean-inventory-dashboard.jpg',
      imageAlt: 'Actual BrewBean Inventory Dashboard built in Excel by Hari Prasath S',
      isActualScreenshot: true,
      previewNote:
        '<strong>Actual Dashboard Screenshot:</strong> Showing the companion <em>BrewBean Inventory Dashboard (Excel)</em> by Hari Prasath S (500 stock lines &middot; 10 outlets &middot; 50 products) stored alongside the sales workbook on GitHub.',
      objective:
        'Analyse cleaned multi-outlet coffee sales transactions in Excel to identify revenue drivers, cancellation losses, and outlet performance, presented in an interactive KPI dashboard.',
      highlights: [
        'Analysed 800 cleaned sales transactions across 10 coffee outlets using PivotTables, SUMIFS, COUNTIFS and RANK to find revenue drivers, cancellation losses and outlet performance.',
        'Presented the results in an interactive KPI dashboard and accompanied the repository with BrewBean Inventory Dashboard.xlsx and a presentation deck.'
      ],
      repoFiles: [
        'BrewBean_Inventory_Dashboard.xlsx',
        'BrewBean-Coffee-Shop-Sales-Analytics.zip',
        'BrewBean_Inventory_Analysis_Hari_Prasath_Presentation.pptx',
        'analysis_summary.docx',
        'README.md'
      ],
      metrics: [
        '800 Transactions',
        '10 Outlets',
        'Revenue Drivers',
        'Cancellation Losses',
        'Outlet Performance'
      ],
      tools: ['Excel', 'PivotTables', 'SUMIFS', 'COUNTIFS', 'RANK', 'KPI Dashboard']
    },
    t20: {
      title: 'T20 World Cup 2022 Analytics',
      category: 'Cricket Analytics',
      scope: '14-Page Interactive Power BI Dashboard',
      githubUrl: 'https://github.com/Hariprasath2706/T20-world-cup-2022-analytics',
      image: 'assets/project-t20.jpg',
      imageAlt: 'T20 World Cup 2022 Analytics project thumbnail',
      isActualScreenshot: false,
      previewNote:
        '<strong>Project Thumbnail:</strong> No dashboard screenshot is uploaded in the GitHub repository yet. Open the repository on GitHub to access <code>T20_cricket_approach.pbix</code> and the match CSV datasets.',
      objective:
        'Analyse batters, bowlers and all-rounders from the 2022 T20I World Cup by role and match stage, compare players quantitatively, and use the insights to select a final playing team.',
      highlights: [
        'Built a 14-page interactive Power BI dashboard analysing batters, bowlers and all-rounders from the 2022 T20I World Cup by role and match stage.',
        'Wrote DAX measures for batting average, strike rate, boundary %, economy and dot ball %.',
        'Used KPI cards, scatter plots, slicers and drill-through pages to compare players, and used the insights to select a final playing team.'
      ],
      repoFiles: [
        'T20_cricket_approach.pbix',
        'battingsummary.csv',
        'bowlingsummary.csv',
        'matchdetails.csv',
        'matchlist.csv',
        'playerdetails.csv',
        'teamlogos.csv'
      ],
      metrics: [
        'Batting Average',
        'Strike Rate',
        'Boundary %',
        'Economy',
        'Dot Ball %',
        'Player Role',
        'Match Stage'
      ],
      tools: ['Power BI', 'DAX', 'KPI Cards', 'Scatter Plots', 'Slicers', 'Drill-Through Pages']
    }
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navAnchors = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('current-year');

  const filterButtons = document.querySelectorAll('#projects .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalMediaWrap = document.getElementById('modal-media-wrap');
  const modalImage = document.getElementById('modal-image');
  const modalFullscreenBtn = document.getElementById('modal-fullscreen-btn');
  const modalOpenFullsizeBtn = document.getElementById('modal-open-fullsize-btn');
  const modalPreviewNote = document.getElementById('modal-preview-note');
  const modalGithubLink = document.getElementById('modal-github-link');
  const modalCategory = document.getElementById('modal-category');
  const modalScope = document.getElementById('modal-scope');
  const modalTitle = document.getElementById('modal-title');
  const modalObjective = document.getElementById('modal-objective');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalRepoFiles = document.getElementById('modal-repo-files');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalTools = document.getElementById('modal-tools');

  let activeProjectData = null;

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  let lastFocusedElement = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------------ */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Sticky Header & Back-to-Top Visibility
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 32);
    if (backToTop) backToTop.classList.toggle('visible', y > 520);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function closeMenu() {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ------------------------------------------------------------------------
     Active Nav Link Highlighting (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const observedSections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Subtle Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Project Category Filter
     ------------------------------------------------------------------------ */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Dashboard & Case Study Modal
     ------------------------------------------------------------------------ */
  function openModal(projectId) {
    const data = PROJECT_DATA[projectId];
    if (!data || !modal) return;

    activeProjectData = data;
    lastFocusedElement = document.activeElement;

    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    if (modalMediaWrap) {
      modalMediaWrap.classList.toggle('is-screenshot', Boolean(data.isActualScreenshot));
    }
    if (modalPreviewNote) {
      modalPreviewNote.innerHTML = data.previewNote || '';
      modalPreviewNote.hidden = !data.previewNote;
    }
    if (modalGithubLink) {
      modalGithubLink.href = data.githubUrl;
    }
    modalCategory.textContent = data.category;
    modalCategory.classList.toggle('badge-neutral', data.category !== 'Cricket Analytics');
    modalScope.textContent = data.scope;
    modalTitle.textContent = data.title;
    modalObjective.textContent = data.objective;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    if (modalRepoFiles) {
      modalRepoFiles.innerHTML = '';
      (data.repoFiles || []).forEach((file) => {
        const span = document.createElement('span');
        span.className = 'chip';
        span.textContent = file;
        modalRepoFiles.appendChild(span);
      });
    }

    modalMetrics.innerHTML = '';
    data.metrics.forEach((metric) => {
      const span = document.createElement('span');
      span.className = 'chip';
      span.textContent = metric;
      modalMetrics.appendChild(span);
    });

    modalTools.innerHTML = '';
    data.tools.forEach((tool) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tool;
      modalTools.appendChild(span);
    });

    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function openProjectFullsizePreview(triggerEl) {
    if (!activeProjectData) return;
    const previewItem = {
      title: activeProjectData.title,
      issuer: activeProjectData.isActualScreenshot
        ? 'Actual Excel Dashboard Screenshot · Hari Prasath S'
        : 'Project Preview Thumbnail (no dashboard screenshot uploaded on GitHub yet)',
      codeLabel: 'Tools',
      code: activeProjectData.tools.slice(0, 3).join(', '),
      badge: activeProjectData.isActualScreenshot ? 'Dashboard Preview' : 'Thumbnail',
      details: [activeProjectData.scope, 'Repository linked on GitHub'],
      file: activeProjectData.image,
      downloadName: activeProjectData.image.split('/').pop(),
      type: 'image'
    };
    openViewerFromList([previewItem], 0, triggerEl);
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (modalFullscreenBtn) {
    modalFullscreenBtn.addEventListener('click', () => openProjectFullsizePreview(modalFullscreenBtn));
  }
  if (modalOpenFullsizeBtn) {
    modalOpenFullsizeBtn.addEventListener('click', () => openProjectFullsizePreview(modalOpenFullsizeBtn));
  }
  if (modalImage) {
    modalImage.addEventListener('click', () => openProjectFullsizePreview(modalImage));
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(btn.dataset.openModal);
    });
  });

  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button, a')) return;
      openModal(card.dataset.projectId);
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('button, a')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.projectId);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (certModal && !certModal.hidden) {
        closeCertModal();
      } else {
        closeModal();
        closeMenu();
      }
    } else if (certModal && !certModal.hidden) {
      if (e.key === 'ArrowLeft') stepCertificate(-1);
      if (e.key === 'ArrowRight') stepCertificate(1);
    }
  });

  /* ------------------------------------------------------------------------
     Interactive Certifications Registry & Dual-Mode Viewer (PDF + Image)
     ------------------------------------------------------------------------
     HOW TO ADD A NEW CERTIFICATE LATER:
     1. Place the PDF or image file inside: assets/certificates/
     2. Add one new object to the CERTIFICATES array below.
        - type: 'pdf'   -> opens in embedded PDF viewer + Open Tab + Download
        - type: 'image' -> opens in large lightbox preview + Open Tab + Download
        - providerKey   -> groups into filter tabs automatically
     No HTML or CSS edits are required.
     ------------------------------------------------------------------------ */
  const CERTIFICATES = [
    {
      id: 'nasscom-digital-engineering',
      title: 'Digital Engineering',
      issuer: 'FutureSkills Prime (NASSCOM)',
      issuerDetail: 'MeitY, Government of India · IT-ITeS SSC',
      providerKey: 'nasscom',
      providerLabel: 'NASSCOM',
      completedDate: '16 Apr 2026',
      codeLabel: 'Cert ID',
      code: 'FSP/2026/4/10284837',
      badge: 'Gold · 79%',
      details: ['Score: 79/100 (79%)', 'Gold Category', 'NSQF Level 5'],
      file: 'assets/certificates/nasscom-digital-engineering-gold.pdf',
      downloadName: 'Hari_Prasath_S_NASSCOM_Digital_Engineering_Gold.pdf',
      type: 'pdf',
      highlight: true,
      icon: 'award'
    },
    {
      id: 'nptel-hci-2026',
      title: 'Design & Implementation of Human-Computer Interfaces',
      issuer: 'NPTEL · IIT Guwahati (SWAYAM)',
      issuerDetail: '12-Week Online Certification Course',
      providerKey: 'nptel',
      providerLabel: 'NPTEL',
      completedDate: 'Jul–Oct 2026',
      codeLabel: 'Roll No',
      code: 'NPTEL26CS177S772300558',
      badge: 'Elite · 65%',
      details: ['Assignments: 24.69/25', 'Proctored Exam: 39.75/75', 'Credits: 4'],
      file: 'assets/certificates/nptel-hci-iit-guwahati.pdf',
      downloadName: 'Hari_Prasath_S_NPTEL_HCI_IIT_Guwahati.pdf',
      type: 'pdf',
      highlight: false,
      icon: 'academic'
    },
    {
      id: 'nptel-iiot-2025',
      title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
      issuer: 'NPTEL · IIT Kharagpur (SWAYAM)',
      issuerDetail: '12-Week Online Certification Course',
      providerKey: 'nptel',
      providerLabel: 'NPTEL',
      completedDate: 'Jul–Oct 2025',
      codeLabel: 'Roll No',
      code: 'NPTEL25CS146S1056000365',
      badge: 'Elite · 60%',
      details: ['Assignments: 24.35/25', 'Proctored Exam: 35.51/75', 'Credits: 3 or 4'],
      file: 'assets/certificates/nptel-industry-4-0-iiot-iit-kharagpur.pdf',
      downloadName: 'Hari_Prasath_S_NPTEL_Industry_4_0_IIoT.pdf',
      type: 'pdf',
      highlight: false,
      icon: 'academic'
    },
    {
      id: 'simplilearn-ml-beginners',
      title: 'Machine Learning for Beginners',
      issuer: 'Simplilearn | SkillUP',
      issuerDetail: 'Verified Certificate of Completion',
      providerKey: 'simplilearn',
      providerLabel: 'Simplilearn',
      completedDate: '13 Mar 2026',
      codeLabel: 'Code',
      code: '9958080',
      badge: null,
      details: ['Completed: 13 March 2026', 'Certificate Code: 9958080'],
      file: 'assets/certificates/simplilearn-machine-learning-for-beginners.pdf',
      downloadName: 'Hari_Prasath_S_Simplilearn_Machine_Learning.pdf',
      type: 'pdf',
      highlight: false,
      icon: 'doc'
    },
    {
      id: 'simplilearn-sql',
      title: 'Introduction to SQL',
      issuer: 'Simplilearn | SkillUP',
      issuerDetail: 'Verified Certificate of Completion',
      providerKey: 'simplilearn',
      providerLabel: 'Simplilearn',
      completedDate: '5 Dec 2025',
      codeLabel: 'Code',
      code: '9535704',
      badge: null,
      details: ['Completed: 5 December 2025', 'Certificate Code: 9535704'],
      file: 'assets/certificates/simplilearn-introduction-to-sql.pdf',
      downloadName: 'Hari_Prasath_S_Simplilearn_Introduction_to_SQL.pdf',
      type: 'pdf',
      highlight: false,
      icon: 'code'
    },
    {
      id: 'simplilearn-business-analytics-excel',
      title: 'Business Analytics with Excel',
      issuer: 'Simplilearn | SkillUP (Powered by Microsoft)',
      issuerDetail: 'Declaration of Completion',
      providerKey: 'simplilearn',
      providerLabel: 'Simplilearn',
      completedDate: '20 Oct 2025',
      codeLabel: 'Code',
      code: '9170153',
      badge: null,
      details: ['Completed: 20 October 2025', 'Certificate Code: 9170153'],
      file: 'assets/certificates/simplilearn-business-analytics-with-excel.pdf',
      downloadName: 'Hari_Prasath_S_Simplilearn_Business_Analytics_Excel.pdf',
      type: 'pdf',
      highlight: false,
      icon: 'chart'
    },
    {
      id: 'simplilearn-python-data-analysis',
      title: 'Python for Data Analysis',
      issuer: 'Simplilearn | SkillUP',
      issuerDetail: 'Verified Certificate of Completion',
      providerKey: 'simplilearn',
      providerLabel: 'Simplilearn',
      completedDate: '23 Sep 2025',
      codeLabel: 'Code',
      code: '9036260',
      badge: null,
      details: ['Completed: 23 September 2025', 'Certificate Code: 9036260'],
      file: 'assets/certificates/simplilearn-python-for-data-analysis.pdf',
      downloadName: 'Hari_Prasath_S_Simplilearn_Python_for_Data_Analysis.pdf',
      type: 'pdf',
      highlight: false,
      icon: 'code'
    },
    {
      id: 'simplilearn-ms-excel',
      title: 'Introduction to MS Excel',
      issuer: 'Simplilearn | SkillUP (Powered by Microsoft)',
      issuerDetail: 'Declaration of Completion',
      providerKey: 'simplilearn',
      providerLabel: 'Simplilearn',
      completedDate: '15 Sep 2025',
      codeLabel: 'Code',
      code: '8986298',
      badge: null,
      details: ['Completed: 15 September 2025', 'Certificate Code: 8986298'],
      file: 'assets/certificates/simplilearn-introduction-to-ms-excel.pdf',
      downloadName: 'Hari_Prasath_S_Simplilearn_Introduction_to_MS_Excel.pdf',
      type: 'pdf',
      highlight: false,
      icon: 'chart'
    }
  ];

  const CERT_ICONS = {
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    academic:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    chart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    doc:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="13" x2="14" y2="13"/></svg>'
  };

  const certFilterBar = document.getElementById('cert-filter-bar');
  const certGrid = document.getElementById('cert-grid');
  const certTotalCount = document.getElementById('cert-total-count');

  const certModal = document.getElementById('certificate-modal');
  const certModalClose = document.getElementById('cert-modal-close');
  const certModalBadge = document.getElementById('cert-modal-badge');
  const certModalType = document.getElementById('cert-modal-type');
  const certModalCode = document.getElementById('cert-modal-code');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalIssuer = document.getElementById('cert-modal-issuer');
  const certModalDetails = document.getElementById('cert-modal-details');
  const certOpenTab = document.getElementById('cert-modal-open-tab');
  const certDownload = document.getElementById('cert-modal-download');
  const certPdfFrame = document.getElementById('cert-pdf-frame');
  const certImageWrap = document.getElementById('cert-image-wrap');
  const certImagePreview = document.getElementById('cert-image-preview');
  const certViewerFallback = document.getElementById('cert-viewer-fallback');
  const certPrevBtn = document.getElementById('cert-prev-btn');
  const certNextBtn = document.getElementById('cert-next-btn');
  const certNavCounter = document.getElementById('cert-nav-counter');

  let activeCertFilter = 'all';
  let visibleCertIds = CERTIFICATES.map((c) => c.id);
  let activeCertIndex = 0;
  let lastCertTrigger = null;

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function renderCertFilters() {
    if (!certFilterBar) return;

    const groups = [{ key: 'all', label: 'All Certificates', count: CERTIFICATES.length }];
    const counts = new Map();
    const labels = new Map();

    CERTIFICATES.forEach((cert) => {
      counts.set(cert.providerKey, (counts.get(cert.providerKey) || 0) + 1);
      labels.set(cert.providerKey, cert.providerLabel);
    });

    counts.forEach((count, key) => {
      groups.push({ key, label: labels.get(key) || key, count });
    });

    certFilterBar.innerHTML = groups
      .map(
        (g) => `
        <button
          class="filter-btn${g.key === activeCertFilter ? ' active' : ''}"
          type="button"
          role="tab"
          aria-selected="${g.key === activeCertFilter}"
          data-cert-filter="${escapeHtml(g.key)}"
        >
          ${escapeHtml(g.label)} <span class="filter-count">${g.count}</span>
        </button>`
      )
      .join('');

    certFilterBar.querySelectorAll('[data-cert-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCertFilter = btn.dataset.certFilter;
        certFilterBar.querySelectorAll('[data-cert-filter]').forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        applyCertFilter();
      });
    });
  }

  function applyCertFilter() {
    if (!certGrid) return;
    const cards = certGrid.querySelectorAll('.cert-card');
    visibleCertIds = [];

    cards.forEach((card) => {
      const match = activeCertFilter === 'all' || card.dataset.provider === activeCertFilter;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        visibleCertIds.push(card.dataset.certId);
        card.classList.add('is-visible');
      }
    });
  }

  function renderCertCards() {
    if (!certGrid) return;
    if (certTotalCount) {
      certTotalCount.textContent = String(CERTIFICATES.length);
    }

    certGrid.innerHTML = CERTIFICATES.map((cert) => {
      const isImage = cert.type === 'image';
      const formatLabel = isImage ? 'Image' : 'PDF';
      const downloadAttr = cert.downloadName ? escapeHtml(cert.downloadName) : '';
      const iconSvg = CERT_ICONS[cert.icon] || CERT_ICONS.doc;

      const metaParts = [];
      if (cert.completedDate) {
        metaParts.push(
          `<span class="cert-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            ${escapeHtml(cert.completedDate)}
          </span>`
        );
      }
      if (cert.code) {
        metaParts.push(
          `<span class="cert-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>
            </svg>
            ${escapeHtml(cert.codeLabel || 'ID')}: ${escapeHtml(cert.code)}
          </span>`
        );
      }

      return `
        <article
          class="cert-card${cert.highlight ? ' cert-highlight' : ''} reveal is-visible"
          role="button"
          tabindex="0"
          data-cert-id="${escapeHtml(cert.id)}"
          data-provider="${escapeHtml(cert.providerKey)}"
          aria-label="View certificate: ${escapeHtml(cert.title)} from ${escapeHtml(cert.issuer)}"
        >
          <div class="cert-head">
            <div class="cert-icon" aria-hidden="true">${iconSvg}</div>
            <div class="cert-badges">
              ${cert.badge ? `<span class="cert-badge">${escapeHtml(cert.badge)}</span>` : ''}
              <span class="cert-format-pill">${formatLabel}</span>
            </div>
          </div>

          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>

          <div class="cert-meta-list">${metaParts.join('')}</div>

          <div class="cert-actions">
            <span class="cert-view-cta">
              ${isImage ? 'Preview Certificate' : 'View Certificate'}
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </span>

            <a
              href="${escapeHtml(cert.file)}"
              download="${downloadAttr}"
              class="cert-download-link"
              data-cert-download
              aria-label="Download ${escapeHtml(cert.title)} certificate"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download
            </a>
          </div>
        </article>`;
    }).join('');

    certGrid.querySelectorAll('.cert-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-cert-download]')) return;
        lastCertTrigger = card;
        openCertModal(card.dataset.certId);
      });

      card.addEventListener('keydown', (e) => {
        if (e.target.closest('[data-cert-download]')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          lastCertTrigger = card;
          openCertModal(card.dataset.certId);
        }
      });
    });

    certGrid.querySelectorAll('[data-cert-download]').forEach((link) => {
      link.addEventListener('click', (e) => e.stopPropagation());
    });
  }

  function renderCertInModal(cert) {
    if (!cert || !certModal) return;

    if (cert.badge) {
      certModalBadge.textContent = cert.badge;
      certModalBadge.hidden = false;
    } else {
      certModalBadge.hidden = true;
    }

    certModalType.textContent = cert.type === 'image' ? 'Image Certificate' : 'PDF Certificate';

    if (cert.code) {
      certModalCode.textContent = `${cert.codeLabel || 'ID'}: ${cert.code}`;
      certModalCode.hidden = false;
    } else {
      certModalCode.hidden = true;
    }

    certModalTitle.textContent = cert.title;
    certModalIssuer.textContent = cert.issuerDetail
      ? `${cert.issuer} · ${cert.issuerDetail}`
      : cert.issuer;

    certModalDetails.innerHTML = '';
    const pills = Array.isArray(cert.details) ? cert.details : [];
    pills.forEach((detail) => {
      const span = document.createElement('span');
      span.className = 'chip';
      span.textContent = detail;
      certModalDetails.appendChild(span);
    });

    certOpenTab.href = cert.file;
    certDownload.href = cert.file;
    certDownload.setAttribute('download', cert.downloadName || '');

    if (cert.type === 'image') {
      certPdfFrame.hidden = true;
      certPdfFrame.src = '';
      certViewerFallback.hidden = true;

      certImagePreview.src = cert.file;
      certImagePreview.alt = `${cert.title} certificate issued by ${cert.issuer}`;
      certImageWrap.hidden = false;
    } else {
      certImageWrap.hidden = true;
      certImagePreview.src = '';

      certPdfFrame.title = `${cert.title} PDF certificate`;
      certPdfFrame.src = `${cert.file}#toolbar=1&navpanes=0&view=FitH`;
      certPdfFrame.hidden = false;
      certViewerFallback.hidden = false;
    }

    if (certNavCounter) {
      certNavCounter.textContent = `${activeViewerIndex + 1} / ${activeViewerList.length}`;
    }
    const multiple = activeViewerList.length > 1;
    if (certPrevBtn) certPrevBtn.hidden = !multiple;
    if (certNextBtn) certNextBtn.hidden = !multiple;
    if (certNavCounter) certNavCounter.hidden = !multiple;
  }

  let activeViewerList = CERTIFICATES;
  let activeViewerIndex = 0;

  function openViewerFromList(list, index, triggerEl) {
    if (!certModal || !Array.isArray(list) || !list.length) return;
    activeViewerList = list;
    activeViewerIndex = Math.max(0, Math.min(index, list.length - 1));
    lastCertTrigger = triggerEl || document.activeElement;

    const item = activeViewerList[activeViewerIndex];
    if (!item) return;

    renderCertInModal(item);
    certModal.hidden = false;
    document.body.classList.add('modal-open');
    if (certModalClose) certModalClose.focus();
  }

  function openCertModal(certId) {
    if (!visibleCertIds.includes(certId)) {
      visibleCertIds = CERTIFICATES.map((c) => c.id);
    }
    const queue = visibleCertIds
      .map((id) => CERTIFICATES.find((c) => c.id === id))
      .filter(Boolean);
    const idx = Math.max(0, queue.findIndex((c) => c.id === certId));
    openViewerFromList(queue, idx, lastCertTrigger);
  }

  function closeCertModal() {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    if (!modal || modal.hidden) {
      document.body.classList.remove('modal-open');
    }
    if (certPdfFrame) certPdfFrame.src = '';
    if (certImagePreview) certImagePreview.src = '';
    if (lastCertTrigger && typeof lastCertTrigger.focus === 'function') {
      lastCertTrigger.focus();
    }
  }

  function stepCertificate(delta) {
    if (activeViewerList.length <= 1) return;
    activeViewerIndex =
      (activeViewerIndex + delta + activeViewerList.length) % activeViewerList.length;
    const item = activeViewerList[activeViewerIndex];
    if (item) renderCertInModal(item);
  }

  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certPrevBtn) certPrevBtn.addEventListener('click', () => stepCertificate(-1));
  if (certNextBtn) certNextBtn.addEventListener('click', () => stepCertificate(1));
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }

  renderCertFilters();
  renderCertCards();
  applyCertFilter();

  /* ------------------------------------------------------------------------
     Interactive Internships & Experience Registry (PDF + Image Viewer)
     ------------------------------------------------------------------------
     HOW TO ADD A NEW INTERNSHIP LATER:
     1. Place the completion certificate (PDF or image) in: assets/internships/
     2. Add one new object to the INTERNSHIPS array below.
        - type: 'pdf'   -> opens in embedded PDF viewer + Open Tab + Download
        - type: 'image' -> opens in large lightbox preview + Open Tab + Download
     No HTML or CSS edits are required.
     ------------------------------------------------------------------------ */
  const INTERNSHIPS = [
    {
      id: 'inzovate-data-analytics-2026',
      typeLabel: 'Internship',
      role: 'Data Analytics Intern',
      program: 'Data Analytics Internship Program',
      company: 'Inzovate Technologies Pvt. Ltd.',
      duration: '21 Sep 2026 – 21 Dec 2026',
      issueDate: 'Issued: 21/12/2026',
      gradeBadge: null,
      codeLabel: 'CIN',
      code: 'U62011TZ2025PTC036329',
      highlights: [
        'Gained practical exposure to data collection and cleaning, exploratory data analysis, statistical analysis, data visualization, dashboard development, and business reporting using Excel, SQL, Python (Pandas and NumPy), and Power BI.',
        'Actively participated in assigned data analytics projects and technical activities to clean datasets, derive meaningful insights, and build visual dashboards and reports supporting data-driven decision making.'
      ],
      tags: ['MS Excel', 'SQL', 'Python (Pandas & NumPy)', 'Power BI', 'EDA', 'Data Cleaning', 'Business Reporting'],
      certificate: {
        title: 'Data Analytics Internship — Certificate of Completion',
        issuer: 'Inzovate Technologies Pvt. Ltd.',
        issuerDetail: 'Internship Program · Issued 21/12/2026',
        codeLabel: 'CIN',
        code: 'U62011TZ2025PTC036329',
        badge: 'Completed',
        details: ['21 Sep 2026 – 21 Dec 2026', 'Role: Data Analytics Intern', 'Issued: 21/12/2026'],
        file: 'assets/internships/inzovate-data-analytics-internship.pdf',
        downloadName: 'Hari_Prasath_S_Inzovate_Internship_Certificate.pdf',
        type: 'pdf'
      }
    },
    {
      id: 'eduskills-power-bi-2026',
      typeLabel: 'Virtual Internship · 10 Weeks',
      role: 'Virtual Intern — Data Analytics with Python & Power BI',
      program: 'AICTE – EduSkills Virtual Internship',
      company: 'EduSkills Foundation',
      duration: 'January – March 2026',
      issueDate: '10-Week Program',
      gradeBadge: 'Grade O · Outstanding',
      codeLabel: 'Cert ID',
      code: '47aeb19a562f582b10bb',
      studentId: '1-2494827',
      highlights: [],
      tags: ['Python', 'Power BI', 'Data Analytics'],
      certificate: {
        title: 'Data Analytics with Python & Power BI Virtual Internship',
        issuer: 'AICTE – EduSkills Foundation',
        issuerDetail: 'Supported by EduSkills Academy · Ministry of Education',
        codeLabel: 'Cert ID',
        code: '47aeb19a562f582b10bb',
        badge: 'Grade O · Outstanding',
        details: ['January – March 2026', 'Duration: 10 Weeks', 'Student ID: 1-2494827', 'Grade: O (90–100)'],
        file: 'assets/internships/eduskills-python-power-bi-virtual-internship.pdf',
        downloadName: 'Hari_Prasath_S_EduSkills_Virtual_Internship_Certificate.pdf',
        type: 'pdf'
      }
    }
  ];

  const internshipTimeline = document.getElementById('internship-timeline');
  const internshipCertQueue = INTERNSHIPS
    .filter((item) => item.certificate && item.certificate.file)
    .map((item) => item.certificate);

  function renderInternships() {
    if (!internshipTimeline) return;

    internshipTimeline.innerHTML = INTERNSHIPS.map((intern) => {
      const cert = intern.certificate;
      const certQueueIdx = cert ? internshipCertQueue.indexOf(cert) : -1;
      const formatLabel = cert && cert.type === 'image' ? 'Image' : 'PDF';

      const metaItems = [];
      if (intern.issueDate) {
        metaItems.push(
          `<span class="cert-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            ${escapeHtml(intern.issueDate)}
          </span>`
        );
      }
      if (intern.code) {
        metaItems.push(
          `<span class="cert-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>
            </svg>
            ${escapeHtml(intern.codeLabel || 'ID')}: ${escapeHtml(intern.code)}
          </span>`
        );
      }
      if (intern.studentId) {
        metaItems.push(
          `<span class="cert-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Student ID: ${escapeHtml(intern.studentId)}
          </span>`
        );
      }

      const highlightsHtml =
        Array.isArray(intern.highlights) && intern.highlights.length
          ? `<ul class="timeline-points">${intern.highlights
              .map((line) => `<li>${escapeHtml(line)}</li>`)
              .join('')}</ul>`
          : '';

      const tagsHtml =
        Array.isArray(intern.tags) && intern.tags.length
          ? `<div class="tag-row">${intern.tags
              .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
              .join('')}</div>`
          : '';

      const certActionsHtml = cert
        ? `
          <div class="timeline-actions">
            <button
              type="button"
              class="timeline-cert-btn"
              data-open-internship-cert="${certQueueIdx}"
              aria-label="View internship certificate for ${escapeHtml(intern.role)} at ${escapeHtml(intern.company)}"
            >
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              View Internship Certificate
            </button>

            <div class="timeline-actions-right">
              <span class="cert-format-pill">${formatLabel}</span>
              <a
                href="${escapeHtml(cert.file)}"
                download="${escapeHtml(cert.downloadName || '')}"
                class="cert-download-link"
                aria-label="Download ${escapeHtml(intern.company)} internship certificate"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Download
              </a>
            </div>
          </div>`
        : '';

      return `
        <article class="timeline-item reveal is-visible">
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <div class="timeline-head">
              <div>
                <span class="timeline-type">${escapeHtml(intern.typeLabel)}</span>
                <h3 class="timeline-role">${escapeHtml(intern.role)}</h3>
                ${intern.program ? `<p class="timeline-program">${escapeHtml(intern.program)}</p>` : ''}
                <p class="timeline-org">${escapeHtml(intern.company)}</p>
              </div>
              <div class="timeline-head-right">
                ${intern.duration ? `<span class="timeline-date">${escapeHtml(intern.duration)}</span>` : ''}
                ${intern.gradeBadge ? `<span class="timeline-grade">${escapeHtml(intern.gradeBadge)}</span>` : ''}
              </div>
            </div>

            ${metaItems.length ? `<div class="timeline-meta-row">${metaItems.join('')}</div>` : ''}
            ${highlightsHtml}
            ${tagsHtml}
            ${certActionsHtml}
          </div>
        </article>`;
    }).join('');

    internshipTimeline.querySelectorAll('[data-open-internship-cert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.openInternshipCert);
        openViewerFromList(internshipCertQueue, idx, btn);
      });
    });
  }

  renderInternships();

  /* ------------------------------------------------------------------------
     Copy Email to Clipboard
     ------------------------------------------------------------------------ */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'hariprasaths270606@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: ' + email);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        showToast('Email copied: ' + email);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Mailto Dispatch
     ------------------------------------------------------------------------ */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !subject || !message) {
        formFeedback.textContent = 'Please complete all fields before composing your email.';
        formFeedback.classList.add('error');
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('error');
        return;
      }

      formFeedback.classList.remove('error');
      formFeedback.textContent = 'Opening your default email app with your pre-filled message...';

      const bodyLines = [
        `Name: ${name}`,
        `Email: ${email}`,
        '',
        message
      ].join('\n');

      const mailtoUrl =
        `mailto:hariprasaths270606@gmail.com?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(bodyLines)}`;

      window.location.href = mailtoUrl;
      showToast('Ready to send in your email client.');
    });
  }
})();
