/**
 * Case Study 04 · Other Explorations
 * - Sticky nav anchor sync
 * - Exclusive single-audio video playback guard
 * - Cinema Theater Mode Modal
 */
(function () {
  // 1. Sticky Nav Scroll Sync
  const navLinks = Array.from(document.querySelectorAll('.exp-nav__links a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function syncNav() {
    const offset = window.scrollY + 180;
    let activeId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) activeId = `#${sec.id}`;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  // 2. Exclusive Playback Guard (prevents overlapping audio across the 4 films)
  const allVideos = Array.from(document.querySelectorAll('video'));
  allVideos.forEach((vid) => {
    vid.addEventListener('play', () => {
      allVideos.forEach((other) => {
        if (other !== vid && !other.paused) {
          other.pause();
        }
      });
    });
  });

  // 3. Cinema Theater Mode Modal
  const modal = document.getElementById('cinemaModal');
  const cinemaVideo = document.getElementById('cinemaVideo');
  const cinemaTitle = document.getElementById('cinemaTitle');
  const cinemaMeta = document.getElementById('cinemaMeta');
  const closeBtn = document.getElementById('cinemaCloseBtn');

  function closeTheater() {
    if (!modal || !cinemaVideo) return;
    cinemaVideo.pause();
    cinemaVideo.removeAttribute('src');
    cinemaVideo.load();
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-theater]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modal || !cinemaVideo) return;

      const inlineCard = btn.closest('.film-unit');
      const inlineVideo = inlineCard ? inlineCard.querySelector('video') : null;
      const resumeAt = inlineVideo && inlineVideo.currentTime > 0.2 ? inlineVideo.currentTime : 0;
      if (inlineVideo && !inlineVideo.paused) inlineVideo.pause();

      const src = btn.getAttribute('data-src') || '';
      const poster = btn.getAttribute('data-poster') || '';
      const title = btn.getAttribute('data-title') || '';
      const meta = btn.getAttribute('data-meta') || '';

      if (cinemaTitle) cinemaTitle.textContent = title;
      if (cinemaMeta) cinemaMeta.textContent = meta;

      cinemaVideo.poster = poster;
      cinemaVideo.src = src;
      cinemaVideo.addEventListener(
        'loadedmetadata',
        () => {
          if (resumeAt > 0 && resumeAt < (cinemaVideo.duration || 999)) {
            cinemaVideo.currentTime = resumeAt;
          }
          cinemaVideo.play().catch(() => {});
        },
        { once: true }
      );

      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeTheater);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeTheater();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeTheater();
    }
  });
})();
