/**
 * Mohamed Alaa Saleh - Engineering Portfolio Controller (v2.0)
 * Handles: i18n Localization, Resilient Data Fetching with Local Fallback,
 * Category Filtering, Accessible Lightbox, Animated Counters & Navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. State Management
  let currentLang = localStorage.getItem('portfolio_lang') || 'ar';
  let projectsData = [];
  let bimData = [];

  // 2. DOM Elements
  const langToggleBtn = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const projectsContainer = document.getElementById('projects-container');
  const bimContainer = document.getElementById('bim-container');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Lightbox Elements
  const lightbox = document.getElementById('lightbox');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  // Dynamic Year Elements
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     3. EMBEDDED SAFE FALLBACK DATA (Protects against file:// CORS restriction)
     ========================================================================== */
  const fallbackProjects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  const fallbackBim = Array.isArray(window.PORTFOLIO_BIM) ? window.PORTFOLIO_BIM : [];

  /* ==========================================================================
     4. INTERNATIONALIZATION (i18n) & LANGUAGE SWITCHER
     ========================================================================== */
  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    if (typeof translations !== 'undefined' && translations[lang]?.pageTitleHome) {
      document.title = translations[lang].pageTitleHome;
    }

    // Update label on toggle button
    if (langLabel) {
      langLabel.textContent = lang === 'ar' ? 'English' : 'عربي';
    }

    // Translate all static data-i18n elements
    const i18nElements = document.querySelectorAll('[data-i18n]');
    i18nElements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Update arrow icon direction on view all projects button
    const viewAllArrow = document.getElementById('viewAllProjectsArrow');
    if (viewAllArrow) {
      if (lang === 'ar') {
        viewAllArrow.classList.remove('fa-arrow-right');
        viewAllArrow.classList.add('fa-arrow-left');
      } else {
        viewAllArrow.classList.remove('fa-arrow-left');
        viewAllArrow.classList.add('fa-arrow-right');
      }
    }

    // Re-render dynamic elements with current language labels
    renderProjects(projectsData.length > 0 ? projectsData : fallbackProjects);
    renderBimSamples(bimData.length > 0 ? bimData : fallbackBim);
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const targetLang = currentLang === 'en' ? 'ar' : 'en';
      setLanguage(targetLang);
    });
  }

  /* ==========================================================================
     5. MOBILE NAVIGATION DRAWER
     ========================================================================== */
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

  document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  /* ==========================================================================
     6. ACCESSIBLE LIGHTBOX FUNCTIONALITY
     ========================================================================== */
  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Enlarged Preview';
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

  /* ==========================================================================
     7. PROJECTS RENDERING & FILTERING
     ========================================================================== */
  function renderProjects(items) {
    if (!projectsContainer) return;
    projectsContainer.innerHTML = '';

    // Only render top 5 featured showcase projects on home page
    const featuredItems = items.filter(p => p.featured === true);
    const displayItems = (featuredItems.length > 0 ? featuredItems : items).slice(0, 5);

    const roleLabel = (typeof translations !== 'undefined' && translations[currentLang]?.projectRoleLabel) || 'Role';
    const impactLabel = (typeof translations !== 'undefined' && translations[currentLang]?.projectImpactLabel) || 'Scope & Impact';
    const clientLabel = (typeof translations !== 'undefined' && translations[currentLang]?.clientLabel) || (currentLang === 'ar' ? 'الجهة المالكة' : 'Client');

    const showImages = Boolean(window.PORTFOLIO_CONFIG?.showProjectImages);

    displayItems.forEach(project => {
      const card = document.createElement('article');
      card.className = showImages ? 'project-card' : 'project-card project-card--no-thumb';

      // Bilingual extraction with fallback
      const pName = (typeof project.name === 'object') ? (project.name[currentLang] || project.name.en || '') : project.name;
      const pClient = (typeof project.client === 'object') ? (project.client[currentLang] || project.client.en || '') : (project.client || '');
      const pType = (typeof project.type === 'object') ? (project.type[currentLang] || project.type.en || '') : project.type;
      const pRole = (typeof project.role === 'object') ? (project.role[currentLang] || project.role.en || '') : project.role;
      const pImpact = (typeof project.impact === 'object') ? (project.impact[currentLang] || project.impact.en || '') : project.impact;

      // Category matching key (uses sector slug or English type string)
      const rawType = (typeof project.type === 'object') ? (project.type.en || '') : project.type;
      card.setAttribute('data-category', project.sector || rawType);

      // Status badge
      let statusBadge = '';
      if (project.status === 'awarded') {
        statusBadge = `<span class="badge-role" style="background: rgba(16, 185, 129, 0.12); color: #059669;"><i class="fa fa-award" style="margin-inline-end: 4px;"></i>${currentLang === 'ar' ? 'مترسي' : 'Awarded'}</span>`;
      } else if (project.status === 'expected') {
        statusBadge = `<span class="badge-role" style="background: rgba(245, 158, 11, 0.12); color: #d97706;"><i class="fa fa-crosshairs" style="margin-inline-end: 4px;"></i>${currentLang === 'ar' ? 'متوقع الفوز' : 'Expected'}</span>`;
      } else if (project.status === 'completed') {
        statusBadge = `<span class="badge-role" style="background: rgba(59, 130, 246, 0.12); color: #2563eb;"><i class="fa fa-check-circle" style="margin-inline-end: 4px;"></i>${currentLang === 'ar' ? 'منجز' : 'Delivered'}</span>`;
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
            ${statusBadge}
            ${countryBadge}
          </div>
          <h3 class="project-title" style="font-size: 1.18rem; margin-top: 4px;">${pName}</h3>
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

      projectsContainer.appendChild(card);
    });

    // =========================================================================
    // APPEND 6TH CARD: DEDICATED CALL-TO-ACTION CARD
    // =========================================================================
    const ctaCard = document.createElement('article');
    ctaCard.className = 'project-card project-cta-card';
    ctaCard.setAttribute('data-category', 'all');
    ctaCard.style.cssText = `
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 36px 24px;
      background: linear-gradient(145deg, rgba(10, 26, 47, 0.96) 0%, rgba(15, 39, 70, 0.98) 100%);
      border: 1px solid rgba(14, 165, 233, 0.35);
      border-radius: var(--radius-md);
      position: relative;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      min-height: ${showImages ? '420px' : '260px'};
    `;

    const arrowClass = currentLang === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right';
    const extraCount = Math.max(items.length - displayItems.length, 0);
    const ctaBadge = currentLang === 'ar' ? `+${extraCount} مشروعاً مختاراً` : `+${extraCount} More Selected`;
    const ctaTitle = (typeof translations !== 'undefined' && translations[currentLang]?.ctaCardTitle) || 'Explore More Selected Projects';
    const ctaDesc = (typeof translations !== 'undefined' && translations[currentLang]?.ctaCardDesc) || 'Browse an expanded overview of 27 selected awarded contracts in KSA and delivered projects in Egypt (a representative sample, not an exhaustive list).';
    const ctaBtnText = (typeof translations !== 'undefined' && translations[currentLang]?.ctaCardBtn) || 'View More Projects';

    ctaCard.innerHTML = `
      <div style="position: absolute; top: -50px; right: -50px; width: 140px; height: 140px; background: radial-gradient(circle, rgba(14, 165, 233, 0.25) 0%, transparent 70%); border-radius: 50%; pointer-events: none;"></div>
      <div style="margin-bottom: 16px;">
        <span style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--accent-cyan); background: rgba(14, 165, 233, 0.12); padding: 5px 14px; border-radius: 9999px; border: 1px solid rgba(14, 165, 233, 0.25);">
          ${ctaBadge}
        </span>
      </div>
      <div style="width: 70px; height: 70px; border-radius: 50%; background: rgba(14, 165, 233, 0.12); border: 2px solid var(--accent-cyan); display: flex; align-items: center; justify-content: center; margin-bottom: 20px; box-shadow: 0 0 24px rgba(14, 165, 233, 0.35);">
        <i class="fa fa-layer-group" style="font-size: 1.8rem; color: var(--accent-cyan);"></i>
      </div>
      <h3 style="font-size: 1.35rem; font-weight: 800; color: #ffffff; margin-bottom: 12px; line-height: 1.4;">${ctaTitle}</h3>
      <p style="font-size: 0.9rem; color: #94a3b8; line-height: 1.6; margin-bottom: 26px; max-width: 290px;">${ctaDesc}</p>
      <a href="projects.html" class="btn btn-primary" style="display: inline-flex; align-items: center; gap: 10px; padding: 12px 28px; font-size: 0.95rem; font-weight: 700; border-radius: 9999px; text-decoration: none; box-shadow: 0 4px 16px rgba(14, 165, 233, 0.4);">
        <span>${ctaBtnText}</span>
        <i class="fa ${arrowClass}"></i>
      </a>
    `;

    projectsContainer.appendChild(ctaCard);
  }

  function filterProjects(category) {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
      if (card.classList.contains('project-cta-card')) {
        // Always display the 6th card so the visitor can always jump to full archive
        card.style.display = 'flex';
        return;
      }
      const cardCategory = (card.getAttribute('data-category') || '').toLowerCase();
      const target = (category || 'all').toLowerCase();
      
      const isMatch = target === 'all' ||
                      cardCategory === target ||
                      cardCategory.includes(target);

      card.style.display = isMatch ? 'flex' : 'none';
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      filterProjects(filterValue);
    });
  });

  // Fetch Projects Data with Graceful Fallback
  fetch('data/projects.json')
    .then(res => {
      if (!res.ok) throw new Error('Network error');
      return res.json();
    })
    .then(data => {
      projectsData = data;
      renderProjects(projectsData);
    })
    .catch(err => {
      console.warn('Loading safe fallback projects:', err);
      projectsData = fallbackProjects;
      renderProjects(projectsData);
    });

  /* ==========================================================================
     8. BIM SAMPLES SHOWCASE
     ========================================================================== */
  function renderBimSamples(items) {
    if (!bimContainer) return;
    bimContainer.innerHTML = '';

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'bim-card';
      const rawTitle = item.title || item.name || '';
      const rawDesc = item.description || item.impact || '';
      const itemTitle = (typeof rawTitle === 'object') ? (rawTitle[currentLang] || rawTitle.en || '') : rawTitle;
      const itemDesc = (typeof rawDesc === 'object') ? (rawDesc[currentLang] || rawDesc.en || '') : rawDesc;

      card.innerHTML = `
        <div class="bim-media" tabindex="0" role="button" aria-label="View BIM sample: ${itemTitle}">
          <img src="${item.thumb}" alt="${itemTitle}" class="bim-img" loading="lazy" />
          <div class="project-zoom-overlay">
            <i class="fa fa-search-plus" aria-hidden="true"></i>
          </div>
        </div>
        <div class="bim-body">
          <h3>${itemTitle}</h3>
          <p>${itemDesc}</p>
        </div>
      `;

      const media = card.querySelector('.bim-media');
      media.addEventListener('click', () => openLightbox(item.thumb, itemTitle));
      media.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') openLightbox(item.thumb, itemTitle);
      });

      bimContainer.appendChild(card);
    });
  }

  fetch('data/bim.json')
    .then(res => {
      if (!res.ok) throw new Error('Network error');
      return res.json();
    })
    .then(data => {
      bimData = data;
      renderBimSamples(bimData);
    })
    .catch(err => {
      console.warn('Loading safe fallback BIM:', err);
      bimData = fallbackBim;
      renderBimSamples(bimData);
    });

  /* ==========================================================================
     9. ANIMATED STATISTICS COUNTERS
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.counter');
  let counted = false;

  function runCounters() {
    statNumbers.forEach(counter => {
      const target = +counter.getAttribute('data-target') || 0;
      const duration = 1800; // ms
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth easeOutQuad curve
        const ease = 1 - (1 - progress) * (1 - progress);
        const currentVal = Math.floor(ease * target);
        counter.textContent = currentVal;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  const highlightsSection = document.getElementById('highlights');
  if (highlightsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          runCounters();
        }
      });
    }, { threshold: 0.25 });

    observer.observe(highlightsSection);
  } else {
    runCounters();
  }

  /* ==========================================================================
     10. INITIALIZE LANGUAGE & HEADER SCROLL SHADOW
     ========================================================================== */
  setLanguage(currentLang);

  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.scrollY > 40) {
      header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.25)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  /* ==========================================================================
     11. HEADER SCROLL-SPY (ACTIVE SECTION HIGHLIGHTING)
     ========================================================================== */
  const navAnchorLinks = Array.from(
    document.querySelectorAll('.nav a[href^="#"], .mobile-nav-links a[href^="#"]')
  );

  function setActiveNavLink(sectionId) {
    navAnchorLinks.forEach(link => {
      const targetId = link.getAttribute('href').slice(1);
      const isMatch = Boolean(sectionId) && targetId === sectionId;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function getVisibleNavSections() {
    const seen = new Set();
    const sections = [];
    navAnchorLinks.forEach(link => {
      const id = link.getAttribute('href').slice(1);
      if (!id || seen.has(id)) return;
      seen.add(id);
      const sec = document.getElementById(id);
      if (sec && window.getComputedStyle(sec).display !== 'none') {
        sections.push(sec);
      }
    });
    return sections;
  }

  function updateActiveSection() {
    const sections = getVisibleNavSections();
    if (!sections.length) return;

    const headerOffset = (header ? header.offsetHeight : 76) + 40;
    const scrollPos = window.scrollY + headerOffset;

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      setActiveNavLink(sections[sections.length - 1].id);
      return;
    }

    if (scrollPos < sections[0].offsetTop) {
      setActiveNavLink('');
      return;
    }

    let currentId = sections[0].id;
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    setActiveNavLink(currentId);
  }

  let scrollSpyTicking = false;
  function onScrollSpy() {
    if (scrollSpyTicking) return;
    scrollSpyTicking = true;
    requestAnimationFrame(() => {
      updateActiveSection();
      scrollSpyTicking = false;
    });
  }

  navAnchorLinks.forEach(link => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      if (targetId) setActiveNavLink(targetId);
    });
  });

  window.addEventListener('scroll', onScrollSpy, { passive: true });
  window.addEventListener('resize', onScrollSpy);
  updateActiveSection();
});
