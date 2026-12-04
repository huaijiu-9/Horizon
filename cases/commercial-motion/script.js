/**
 * Case Study 03B · Brand Motion Reel
 * - Sticky nav anchor sync
 * - Exclusive single-audio video playback guard (playing one pauses others)
 * - Adaptive Landscape / Portrait Darkroom Theater Mode Modal
 */
(function () {
  // 1. Sticky Nav Scroll Sync
  const navLinks = Array.from(document.querySelectorAll('.cm-nav__links a[href^="#"]'));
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

  // 2. Exclusive Playback Guard (prevents overlapping audio across the 5 reels)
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

  // 3. Adaptive Cinema Theater Mode Modal
  const modal = document.getElementById('cinemaModal');
  const stage = document.getElementById('cinemaStage');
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
      if (!modal || !stage || !cinemaVideo) return;

      // Capture inline playback time if user already started watching inline
      const inlineCard = btn.closest('.tvc-unit, .v-unit');
      const inlineVideo = inlineCard ? inlineCard.querySelector('video') : null;
      const resumeAt = inlineVideo && inlineVideo.currentTime > 0.2 ? inlineVideo.currentTime : 0;
      if (inlineVideo && !inlineVideo.paused) inlineVideo.pause();

      const src = btn.getAttribute('data-src') || '';
      const poster = btn.getAttribute('data-poster') || '';
      const title = btn.getAttribute('data-title') || '';
      const meta = btn.getAttribute('data-meta') || '';
      const orient = btn.getAttribute('data-orient') === 'portrait' ? 'is-portrait' : 'is-landscape';

      stage.classList.remove('is-landscape', 'is-portrait');
      stage.classList.add(orient);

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
