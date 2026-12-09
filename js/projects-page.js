/**
 * Mohamed Alaa Saleh - Projects Archive Portal Controller (projects-page.js)
 * Handles: Live Dual Filtering (Status + Sector), Real-time Search,
 * Dynamic i18n Localization, Responsive Lightbox, and Resilient Data Fetching.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. State Management
  let currentLang = localStorage.getItem('portfolio_lang') || 'ar';
  let allProjects = [];
  let activeType = 'all';
  let searchQuery = '';

  // 2. DOM Elements
  const container = document.getElementById('all-projects-container');
  const searchInput = document.getElementById('projectSearchInput');
  const sectorBtns = document.querySelectorAll('#sectorFilterGroup .filter-btn');
  const visibleCountEl = document.getElementById('visibleProjectsCount');
  const totalCountEl = document.getElementById('totalProjectsCount');
  const noResultsNotice = document.getElementById('noResultsNotice');
  const resetBtn = document.getElementById('resetFiltersBtn');
  const langToggleBtn = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const backHomeArrow = document.getElementById('backHomeArrow');

  // Lightbox Elements
  const lightbox = document.getElementById('lightbox');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  // Dynamic Year
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) currentYearSpan.textContent = new Date().getFullYear();

  // 3. Fallback Data Loader (Protects offline/file:// usage)
  function getSafeFallback() {
    return Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  }

  // 4. Internationalization (i18n)
  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    if (typeof translations !== 'undefined' && translations[lang]?.pageTitleProjects) {
      document.title = translations[lang].pageTitleProjects;
    }

    if (langLabel) {
      langLabel.textContent = lang === 'ar' ? 'English' : 'عربي';
    }

    if (backHomeArrow) {
      backHomeArrow.className = lang === 'ar' ? 'fa fa-arrow-right' : 'fa fa-arrow-left';
    }

    // Static text translations
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Input placeholder translations
    document.querySelectorAll('[data-i18n-placeholder]').forEach(input => {
      const key = input.getAttribute('data-i18n-placeholder');
      if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
        input.setAttribute('placeholder', translations[lang][key]);
      }
    });

    // Re-render projects with translated labels
    applyFilters();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const targetLang = currentLang === 'en' ? 'ar' : 'en';
      setLanguage(targetLang);
    });
  }

  // 5. Mobile Navigation
  function openMobileNav() {
    if (!mobileNav || !mobileNavBackdrop) return;
    mobileNav.classList.add('active');
    mobileNavBackdrop.classList.add('active');
    mobileNav.setAttribute('aria-hidden', 'false');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    if (!mobileNav || !mobileNavBackdrop) return;
    mobileNav.classList.remove('active');
    mobileNavBackdrop.classList.remove('active');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMobileNav);

  // 6. Accessible Lightbox
  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Preview';
    if (lightboxCaption) lightboxCaption.textContent = title || '';
    lightbox.style.display = 'flex';
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.style.display === 'flex') closeLightbox();
      if (mobileNav && mobileNav.classList.contains('active')) closeMobileNav();
    }
  });

  // 7. Filtering & Search Engine
  function applyFilters() {
    if (!container) return;

    const roleLabel = (typeof translations !== 'undefined' && translations[currentLang]?.projectRoleLabel) || 'Role';
    const impactLabel = (typeof translations !== 'undefined' && translations[currentLang]?.projectImpactLabel) || 'Scope & Impact';
    const clientLabel = (typeof translations !== 'undefined' && translations[currentLang]?.clientLabel) || (currentLang === 'ar' ? 'الجهة المالكة' : 'Client');

    const q = searchQuery.toLowerCase().trim();

    const filtered = allProjects.filter(project => {
      // 1. Sector/Category Filter
      const pSector = (project.sector || '').toLowerCase();
      const rawType = (typeof project.type === 'object') ? (project.type.en || '').toLowerCase() : (project.type || '').toLowerCase();
      const matchType = (activeType === 'all') || (pSector === activeType) || rawType.includes(activeType);

      // 2. Search Query Filter (checks both languages)
      let matchSearch = true;
      if (q) {
        const arName = (typeof project.name === 'object') ? (project.name.ar || '') : '';
        const enName = (typeof project.name === 'object') ? (project.name.en || '') : (project.name || '');
        const arClient = (typeof project.client === 'object') ? (project.client.ar || '') : '';
        const enClient = (typeof project.client === 'object') ? (project.client.en || '') : '';
        const arImpact = (typeof project.impact === 'object') ? (project.impact.ar || '') : '';
        const enImpact = (typeof project.impact === 'object') ? (project.impact.en || '') : (project.impact || '');
        const fullText = `${arName} ${enName} ${arClient} ${enClient} ${arImpact} ${enImpact}`.toLowerCase();
        matchSearch = fullText.includes(q);
      }

      return matchType && matchSearch;
    });

    // Update Counters
    if (visibleCountEl) visibleCountEl.textContent = filtered.length;
    if (totalCountEl) totalCountEl.textContent = allProjects.length;

    // Show/Hide Reset Button
    if (resetBtn) {
      const isFiltered = (activeType !== 'all') || (q.length > 0);
      resetBtn.style.display = isFiltered ? 'inline-flex' : 'none';
    }

    // Render Grid
    container.innerHTML = '';
    if (filtered.length === 0) {
      if (noResultsNotice) noResultsNotice.style.display = 'block';
    } else {
      if (noResultsNotice) noResultsNotice.style.display = 'none';

      const showImages = Boolean(window.PORTFOLIO_CONFIG?.showProjectImages);

      filtered.forEach(project => {
        const card = document.createElement('article');
        card.className = showImages ? 'project-card' : 'project-card project-card--no-thumb';

        // Extract bilingual strings
        const pName = (typeof project.name === 'object') ? (project.name[currentLang] || project.name.en || '') : project.name;
        const pClient = (typeof project.client === 'object') ? (project.client[currentLang] || project.client.en || '') : (project.client || '');
        const pType = (typeof project.type === 'object') ? (project.type[currentLang] || project.type.en || '') : project.type;
        const pRole = (typeof project.role === 'object') ? (project.role[currentLang] || project.role.en || '') : project.role;
        const pImpact = (typeof project.impact === 'object') ? (project.impact[currentLang] || project.impact.en || '') : project.impact;

        const rawType = (typeof project.type === 'object') ? (project.type.en || '') : project.type;
        card.setAttribute('data-category', rawType);

        // Status badge color & text
        let statusTag = '';
        if (project.status === 'awarded') {
          statusTag = `<span class="badge-role" style="background: rgba(16, 185, 129, 0.12); color: #059669;"><i class="fa fa-award" style="margin-inline-end: 4px;"></i>${currentLang === 'ar' ? 'مترسي' : 'Awarded'}</span>`;
        } else if (project.status === 'expected') {
          statusTag = `<span class="badge-role" style="background: rgba(245, 158, 11, 0.12); color: #d97706;"><i class="fa fa-crosshairs" style="margin-inline-end: 4px;"></i>${currentLang === 'ar' ? 'متوقع الفوز' : 'Expected Win'}</span>`;
        } else if (project.status === 'completed') {
          statusTag = `<span class="badge-role" style="background: rgba(59, 130, 246, 0.12); color: #2563eb;"><i class="fa fa-check-circle" style="margin-inline-end: 4px;"></i>${currentLang === 'ar' ? 'منجز' : 'Delivered'}</span>`;
        }

        const clientHtml = pClient ? `
          <p class="project-role-text" style="color: var(--accent-cyan); font-weight: 600; margin-bottom: 6px; font-size: 0.85rem;">
            <i class="fa fa-building" style="margin-inline-end: 4px;"></i>
            <span>${clientLabel}:</span> ${pClient}
          </p>
        ` : '';

        const thumbHtml = showImages ? `
          <div class="project-thumb-box" tabindex="0" role="button" aria-label="View enlarged image for ${pName}">
            <img src="${project.thumb}" alt="${pName}" class="project-thumb" loading="lazy" />
            <div class="project-zoom-overlay">
              <i class="fa fa-search-plus" aria-hidden="true"></i>
            </div>
          </div>
        ` : '';

        const countryCode = project.country || (String(project.id || '').startsWith('sa-') ? 'ksa' : 'egypt');
        const isKsa = countryCode === 'ksa';
        const countryBadge = `<span class="badge-country ${isKsa ? 'badge-country--ksa' : 'badge-country--egypt'}"><i class="fa fa-location-dot" aria-hidden="true"></i>${isKsa ? (currentLang === 'ar' ? 'السعودية' : 'KSA') : (currentLang === 'ar' ? 'مصر' : 'Egypt')}</span>`;

        card.innerHTML = `
          ${thumbHtml}
          <div class="project-body">
            <div class="project-tags">
              <span class="badge-type">${pType}</span>
              ${statusTag}
              ${countryBadge}
            </div>
            <h3 class="project-title" style="font-size: 1.15rem; margin-top: 4px;">${pName}</h3>
            ${clientHtml}
            <p class="project-role-text"><strong>${roleLabel}:</strong> ${pRole}</p>
            <p class="project-impact"><strong>${impactLabel}:</strong> ${pImpact}</p>
          </div>
        `;

        if (showImages) {
          const thumbBox = card.querySelector('.project-thumb-box');
          if (thumbBox) {
            thumbBox.addEventListener('click', () => openLightbox(project.thumb, pName));
            thumbBox.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') openLightbox(project.thumb, pName);
            });
          }
        }

        container.appendChild(card);
      });
    }
  }

  // 8. Filter Button Event Listeners
  sectorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sectorBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.getAttribute('data-filter-type') || 'all';
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeType = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      sectorBtns.forEach((b, i) => b.classList.toggle('active', i === 0));
      applyFilters();
    });
  }

  // 9. Fetch Data
  fetch('data/projects.json')
    .then(res => {
      if (!res.ok) throw new Error('Network error');
      return res.json();
    })
    .then(data => {
      allProjects = data;
      setLanguage(currentLang);
    })
    .catch(err => {
      console.warn('Loading fallback projects:', err);
      allProjects = getSafeFallback();
      setLanguage(currentLang);
    });
});
