(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  const applyTheme = (theme, persist) => {
    root.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
    if (persist) {
      try {
        localStorage.setItem('kakdiko-theme', theme);
      } catch (_) {}
    }
  };

  const initialTheme = root.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme, false);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  // Mobile menu drawer with Escape close and focus restoration
  const menuBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (menuBtn && drawer) {
    const closeMenu = (restoreFocus) => {
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = 'Menu';
      if (restoreFocus) menuBtn.focus();
    };

    menuBtn.addEventListener('click', () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      menuBtn.setAttribute('aria-expanded', String(opening));
      menuBtn.textContent = opening ? 'Close' : 'Menu';
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeMenu(true);
      }
    });
  }

  // Category filter tabs + keyword search with explicit empty state
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const searchInput = document.getElementById('archive-search');
  const workCards = Array.from(document.querySelectorAll('.work-card'));
  const emptyState = document.getElementById('archive-empty');
  const resetBtn = document.getElementById('archive-reset');
  const filterStatus = document.getElementById('archive-count-status');
  let activeCat = 'all';

  const applyArchiveFilter = () => {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    workCards.forEach((card) => {
      const cats = (card.dataset.category || '').split(' ');
      const haystack = (card.dataset.keywords || '') + ' ' + (card.textContent || '');
      const catMatch = activeCat === 'all' || cats.includes(activeCat);
      const textMatch = !q || haystack.toLowerCase().includes(q);
      const show = catMatch && textMatch;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    // Hide empty wrapper rows so layout gaps stay tight
    document.querySelectorAll('.work-row-asymmetric').forEach((row) => {
      const hasVisible = Array.from(row.querySelectorAll('.work-card')).some((c) => !c.hidden);
      row.hidden = !hasVisible;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
    if (filterStatus) {
      filterStatus.textContent = visibleCount === 1
        ? 'Showing 1 production track.'
        : `Showing ${visibleCount} production tracks.`;
    }
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCat = tab.dataset.filter || 'all';
      filterTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      applyArchiveFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyArchiveFilter);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCat = 'all';
      if (searchInput) searchInput.value = '';
      filterTabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.filter === 'all')));
      applyArchiveFilter();
      if (searchInput) searchInput.focus();
    });
  }

  // User-controlled video previews (explicit play/pause control per R-39)
  document.querySelectorAll('.video-toggle').forEach((btn) => {
    const targetId = btn.dataset.videoTarget;
    const video = targetId ? document.getElementById(targetId) : null;
    if (!video) return;

    const syncLabel = () => {
      const playing = !video.paused && !video.ended;
      btn.setAttribute('aria-pressed', String(playing));
      btn.textContent = playing ? 'Pause Preview' : 'Play Preview';
    };

    btn.addEventListener('click', async () => {
      if (video.paused || video.ended) {
        try {
          await video.play();
        } catch (_) {}
      } else {
        video.pause();
      }
      syncLabel();
    });

    video.addEventListener('play', syncLabel);
    video.addEventListener('pause', syncLabel);
    video.addEventListener('ended', syncLabel);
  });

  // Interactive Before / After Studio Comparison Slider (Track 05)
  const compareStage = document.getElementById('compare-stage');
  const compareRange = document.getElementById('compare-range');
  const comparePct = document.getElementById('compare-pct');
  const compareBeforeImg = document.getElementById('compare-before-img');
  const compareAfterImg = document.getElementById('compare-after-img');
  const compareCaption = document.getElementById('compare-caption');
  const compareBtns = Array.from(document.querySelectorAll('.compare-case-btn'));

  const compareCases = {
    matcha: {
      before: 'assets/img/track05-matcha-before.webp',
      after: 'assets/img/track05-matcha-after.webp',
      beforeAlt: 'Kanso Matcha tin photographed on an everyday kitchen counter before studio processing',
      afterAlt: 'Kanso Matcha tin rendered on warm oak wood with ceramic bowl and bamboo whisk via ListingForge US',
      caption: 'Kanso Matcha: raw kitchen counter shot transformed into a 2K ceremonial studio frame.'
    },
    solis: {
      before: 'assets/img/track05-solis-before.webp',
      after: 'assets/img/track05-solis-after.webp',
      beforeAlt: 'Solis Botanicals serum dropper bottle photographed on a casual bathroom counter before processing',
      afterAlt: 'Solis Botanicals amber dropper bottle styled on travertine stone in warm directional sunlight via ListingForge US',
      caption: 'Solis Botanicals: raw handheld reference turned into a sunlit travertine editorial packshot.'
    }
  };

  if (compareStage && compareRange) {
    const updatePos = (val) => {
      compareStage.style.setProperty('--pos', `${val}%`);
      if (comparePct) comparePct.textContent = `${val}% raw / ${100 - val}% studio`;
    };
    updatePos(Number(compareRange.value));
    compareRange.addEventListener('input', () => updatePos(Number(compareRange.value)));
  }

  compareBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.case;
      const item = key ? compareCases[key] : null;
      if (!item || !compareBeforeImg || !compareAfterImg) return;
      compareBeforeImg.src = item.before;
      compareBeforeImg.alt = item.beforeAlt;
      compareAfterImg.src = item.after;
      compareAfterImg.alt = item.afterAlt;
      if (compareCaption) compareCaption.textContent = item.caption;
      compareBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    });
  });

  // Specimen Lightbox Modal (<dialog> with Escape close and focus return)
  const lightbox = document.getElementById('specimen-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastLightboxTrigger = null;

  if (lightbox && lightboxImg && lightboxTitle) {
    document.querySelectorAll('.specimen-btn').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const img = trigger.querySelector('img');
        if (!img) return;
        lastLightboxTrigger = trigger;
        lightboxImg.src = trigger.dataset.fullSrc || img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = trigger.dataset.caption || img.alt;
        lightbox.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => lightbox.close());
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener('close', () => {
      if (lastLightboxTrigger) {
        lastLightboxTrigger.focus();
        lastLightboxTrigger = null;
      }
    });
  }

  // Copy studio email button
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyEmailBtn && copyStatus) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'hello@kakdiko.web.id';
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = 'Copied hello@kakdiko.web.id to clipboard.';
      } catch (_) {
        copyStatus.textContent = 'Email address: hello@kakdiko.web.id (select to copy).';
      }
    });
  }

  // Project Brief Composer with accessible validation and mailto/copy actions
  const form = document.getElementById('brief-form');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    const fields = {
      name: { input: document.getElementById('brief-name'), err: document.getElementById('err-name') },
      email: { input: document.getElementById('brief-email'), err: document.getElementById('err-email') },
      scope: { input: document.getElementById('brief-scope'), err: document.getElementById('err-scope') },
      details: { input: document.getElementById('brief-details'), err: document.getElementById('err-details') }
    };

    const validate = () => {
      let valid = true;
      let firstInvalid = null;

      const setErr = (key, msg) => {
        const f = fields[key];
        if (!f || !f.input || !f.err) return;
        f.err.textContent = msg;
        f.err.hidden = !msg;
        f.input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (msg && !firstInvalid) firstInvalid = f.input;
        if (msg) valid = false;
      };

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const scopeVal = fields.scope.input.value.trim();
      const detailsVal = fields.details.input.value.trim();

      setErr('name', nameVal.length < 2 ? 'Enter your name (at least 2 characters).' : '');
      setErr('email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal) ? 'Enter a valid email address so I can reply.' : '');
      setErr('scope', !scopeVal ? 'Select a project scope.' : '');
      setErr('details', detailsVal.length < 10 ? 'Add a brief description of your project or role (at least 10 characters).' : '');

      if (firstInvalid) firstInvalid.focus();
      return valid ? { nameVal, emailVal, scopeVal, detailsVal } : null;
    };

    const buildBody = ({ nameVal, emailVal, scopeVal, detailsVal }) => [
      `Name: ${nameVal}`,
      `Reply Email: ${emailVal}`,
      `Scope: ${scopeVal}`,
      '',
      'Project Notes:',
      detailsVal
    ].join('\n');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validate();
      if (!data) {
        feedback.hidden = false;
        feedback.textContent = 'Fix the highlighted fields above before opening your email client.';
        return;
      }
      const subject = `[KakDiko Inquiry] ${data.scopeVal} (${data.nameVal})`;
      const body = buildBody(data);
      const mailto = `mailto:hello@kakdiko.web.id?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      feedback.hidden = false;
      feedback.textContent = `Prepared inquiry for hello@kakdiko.web.id (${data.scopeVal}). If your email app did not open, use Copy Brief Text below.`;
      window.location.href = mailto;
    });

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener('click', async () => {
        const data = validate();
        if (!data) {
          feedback.hidden = false;
          feedback.textContent = 'Fill in the required fields first to copy your formatted brief.';
          return;
        }
        const text = `To: hello@kakdiko.web.id\nSubject: [KakDiko Inquiry] ${data.scopeVal}\n\n${buildBody(data)}`;
        try {
          await navigator.clipboard.writeText(text);
          feedback.hidden = false;
          feedback.textContent = 'Formatted project brief copied. Paste it directly into any email to hello@kakdiko.web.id.';
        } catch (_) {
          feedback.hidden = false;
          feedback.textContent = 'Clipboard permission unavailable. Send directly to hello@kakdiko.web.id.';
        }
      });
    }
  }
})();
