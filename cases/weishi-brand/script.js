/**
 * 01 · WEISHI 1440px Seamless Monograph Controller
 * - On-demand Strategy Drawer & Ambient Film Play/Pause Toggle
 */
(function () {
  const openBtns = Array.from(document.querySelectorAll('[data-open-modal]'));
  const modals = Array.from(document.querySelectorAll('.ws-modal'));

  function closeAll() {
    modals.forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  }

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-open-modal');
      const target = document.getElementById(targetId);
      if (!target) return;
      closeAll();
      target.classList.add('is-open');
      target.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  modals.forEach((m) => {
    const closeBtn = m.querySelector('.ws-modal__close');
    if (closeBtn) closeBtn.addEventListener('click', closeAll);
    m.addEventListener('click', (e) => {
      if (e.target === m) closeAll();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });

  // Ambient still-life film play/pause control
  const filmButtons = Array.from(document.querySelectorAll('[data-toggle-film]'));
  filmButtons.forEach((btn) => {
    const filmId = btn.getAttribute('data-toggle-film');
    const video = document.getElementById(filmId);
    if (!video) return;
    btn.addEventListener('click', () => {
      if (video.paused) {
        video.play().catch(() => {});
        btn.textContent = 'PAUSE FILM';
        btn.setAttribute('aria-pressed', 'false');
      } else {
        video.pause();
        btn.textContent = 'PLAY FILM';
        btn.setAttribute('aria-pressed', 'true');
      }
    });
  });
})();
