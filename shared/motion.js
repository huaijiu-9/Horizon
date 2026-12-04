/**
 * Shared Motion, Progressive Scroll Reveal, Click-to-Copy Swatches & Lightbox
 */
(function () {
  document.documentElement.classList.add('js-ready');

  // 1. Progressive Reveal (immediately shows elements already in viewport)
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 2. Editorial Lightbox for any image with [data-zoom]
  const zoomables = Array.from(document.querySelectorAll('img[data-zoom]'));
  if (zoomables.length) {
    const overlay = document.createElement('div');
    overlay.className = 'editorial-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '高清大图预览');
    overlay.innerHTML = `
      <button class="editorial-lightbox__close" type="button" aria-label="关闭预览">×</button>
      <figure class="editorial-lightbox__figure">
        <img class="editorial-lightbox__img" src="" alt="" />
        <figcaption class="editorial-lightbox__caption"></figcaption>
      </figure>
    `;
    document.body.appendChild(overlay);

    const imgEl = overlay.querySelector('.editorial-lightbox__img');
    const capEl = overlay.querySelector('.editorial-lightbox__caption');
    const closeBtn = overlay.querySelector('.editorial-lightbox__close');

    const close = () => {
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    zoomables.forEach((img) => {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => {
        imgEl.src = img.currentSrc || img.src;
        imgEl.alt = img.alt || '';
        capEl.textContent = img.getAttribute('data-zoom') || img.alt || '';
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
    });
  }

  // 3. Click-to-copy for [data-copy] tokens/swatches
  let toastTimer = null;
  const toast = document.createElement('div');
  toast.className = 'copy-toast';
  document.body.appendChild(toast);

  window.showCopyToast = function (msg) {
    toast.textContent = msg;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 1900);
  };

  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', async () => {
      const value = el.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        window.showCopyToast(`已复制 ${value}`);
      } catch {
        window.showCopyToast(value);
      }
    });
  });
})();
