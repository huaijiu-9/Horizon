/**
 * Obsidian Gallery Monograph — Homepage Interactions
 * 1. Hero 5-case showcase controller (auto-advance, hover/focus pause, keyboard arrows)
 * 2. Works category filter pills (preserves scroll-reveal visibility)
 * 3. Sticky navigation scroll-spy
 */
(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --------------------------------------------------------------------------
  // 1. Hero Showcase Controller
  // --------------------------------------------------------------------------
  const stage = document.getElementById('heroStage');
  if (stage) {
    const slides = Array.from(stage.querySelectorAll('.stage-slide'));
    const tabs = Array.from(stage.querySelectorAll('.stage-tab'));
    const counterText = document.getElementById('stageCounterText');
    let activeIdx = 0;
    let timerId = null;

    const setSlide = (nextIdx) => {
      if (!slides.length) return;
      activeIdx = ((nextIdx % slides.length) + slides.length) % slides.length;

      slides.forEach((slide, idx) => {
        const isActive = idx === activeIdx;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        slide.tabIndex = isActive ? 0 : -1;
      });

      tabs.forEach((tab, idx) => {
        const isActive = idx === activeIdx;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      const activeTab = tabs[activeIdx];
      if (counterText && activeTab) {
        const num = String(activeIdx + 1).padStart(2, '0');
        const total = String(slides.length).padStart(2, '0');
        const tag = activeTab.getAttribute('data-tag') || '';
        counterText.textContent = `${num} / ${total}${tag ? ` · ${tag}` : ''}`;
      }
    };

    const stopAuto = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      stage.classList.add('is-paused');
    };

    const startAuto = () => {
      if (prefersReduced || slides.length < 2) return;
      stopAuto();
      stage.classList.remove('is-paused');
      timerId = setInterval(() => {
        setSlide(activeIdx + 1);
      }, 5500);
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        setSlide(idx);
        startAuto();
      });
    });

    stage.addEventListener('mouseenter', stopAuto);
    stage.addEventListener('mouseleave', startAuto);
    stage.addEventListener('focusin', stopAuto);
    stage.addEventListener('focusout', (e) => {
      if (!stage.contains(e.relatedTarget)) {
        startAuto();
      }
    });

    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSlide(activeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlide(activeIdx - 1);
      }
    });

    setSlide(0);
    startAuto();
  }

  // --------------------------------------------------------------------------
  // 2. Selected Works Category Filter
  // --------------------------------------------------------------------------
  const filterButtons = Array.from(document.querySelectorAll('.filter-pill[data-filter]'));
  const workCards = Array.from(document.querySelectorAll('.work-card[data-category]'));

  if (filterButtons.length && workCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        workCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const matches = filter === 'all' || category === filter;
          card.classList.toggle('is-hidden', !matches);
          if (matches) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. Sticky Nav Active Section Scroll-Spy
  // --------------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll('.site-nav__links a[href^="#"]'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      return target ? { link, target, id } : null;
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          sections.forEach(({ link, id }) => {
            link.classList.toggle('is-active', id === activeId);
          });
        });
      },
      { rootMargin: '-32% 0px -54% 0px', threshold: 0.01 }
    );

    sections.forEach(({ target }) => spyObserver.observe(target));
  }
})();
