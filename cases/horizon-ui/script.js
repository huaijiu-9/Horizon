/**
 * Case Study 04 · Horizon Travel Social App UI/UX
 * - Sticky nav anchor sync
 */
(function () {
  const navLinks = Array.from(document.querySelectorAll('.hz-nav__links a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function syncNav() {
    const offset = window.scrollY + 180;
    let activeId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) activeId = `#${sec.id}`;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
  }

  if (sections.length) {
    window.addEventListener('scroll', syncNav, { passive: true });
    syncNav();
  }
})();
