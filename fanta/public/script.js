function fantaRuntime() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress span');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#site-nav');

  function updateScrollUI() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
    header?.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  menuButton?.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('menu-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.querySelector('span').textContent = isOpen ? 'CLOSE' : 'MENU';
  });

  navigation?.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    document.body.classList.remove('menu-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    const label = menuButton?.querySelector('span');
    if (label) label.textContent = 'MENU';
  });

  const revealItems = document.querySelectorAll('.reveal, .reveal-wide');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  function createLightbox() {
    const oldDialog = document.querySelector('.lightbox');
    if (oldDialog) oldDialog.remove();
    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', '作品大图预览');
    dialog.innerHTML = '<button class="lightbox-close" type="button" aria-label="关闭大图预览">×</button><img src="" alt="" /><p></p>';
    document.body.append(dialog);
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
    return { dialog, image, caption };
  }

  const lightbox = createLightbox();
  document.querySelectorAll('.image-action').forEach((figure) => {
    figure.tabIndex = 0;
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', '打开作品大图');
    const open = () => {
      const source = figure.querySelector('img');
      if (!source) return;
      lightbox.image.src = source.currentSrc || source.src;
      lightbox.image.alt = source.alt;
      lightbox.caption.textContent = figure.querySelector('figcaption')?.textContent || source.alt;
      lightbox.dialog.showModal();
      document.body.classList.add('dialog-open');
    };
    figure.addEventListener('click', open);
    figure.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      open();
    });
  });

  function setupInlineEditor() {
    const editable = [...document.querySelectorAll('[data-edit-id]')];
    if (!editable.length) return;
    const version = document.documentElement.dataset.editVersion || 'v2';
    const baseKey = `${document.body.dataset.page || 'fanta'}-edits:${location.pathname}`;
    const versionedKey = `${baseKey}:${version}`;
    const status = document.querySelector('.edit-status');
    let editMode = false;

    function showStatus(message) {
      if (!status) return;
      status.textContent = message;
      window.clearTimeout(showStatus.timer);
      showStatus.timer = window.setTimeout(() => { status.textContent = ''; }, 1800);
    }

    function readStoredEdits() {
      const stored = localStorage.getItem(versionedKey) || localStorage.getItem(baseKey);
      try { return JSON.parse(stored || '{}'); } catch (_) { return {}; }
    }

    function loadEdits() {
      const edits = readStoredEdits();
      editable.forEach((node) => {
        const id = node.dataset.editId;
        if (Object.prototype.hasOwnProperty.call(edits, id)) node.innerHTML = edits[id];
      });
    }

    function saveEdits() {
      const edits = {};
      editable.forEach((node) => { edits[node.dataset.editId] = node.innerHTML; });
      localStorage.setItem(versionedKey, JSON.stringify(edits));
      localStorage.setItem(baseKey, JSON.stringify(edits));
      showStatus('已保存');
      return edits;
    }

    function toggleEditing(force) {
      editMode = typeof force === 'boolean' ? force : !editMode;
      document.body.classList.toggle('is-editing', editMode);
      editable.forEach((node) => node.setAttribute('contenteditable', String(editMode)));
      const toggle = document.querySelector('.edit-toggle');
      toggle?.setAttribute('aria-pressed', String(editMode));
      if (toggle) toggle.textContent = editMode ? '完成' : '编辑';
      if (!editMode) saveEdits();
    }

    function exportHtml() {
      saveEdits();
      const clone = document.documentElement.cloneNode(true);
      clone.dataset.editVersion = `export-${Date.now()}`;
      const cloneBody = clone.querySelector('body');
      cloneBody?.classList.remove('is-editing', 'menu-open', 'dialog-open');
      clone.querySelector('.lightbox')?.remove();
      clone.querySelectorAll('[contenteditable]').forEach((node) => node.setAttribute('contenteditable', 'false'));
      clone.querySelectorAll('.reveal, .reveal-wide').forEach((node) => node.classList.remove('is-visible'));
      clone.querySelector('.scroll-progress span')?.removeAttribute('style');

      let cssText = '';
      [...document.styleSheets].forEach((sheet) => {
        try { cssText += [...sheet.cssRules].map((rule) => rule.cssText).join('\n') + '\n'; } catch (_) {}
      });
      clone.querySelectorAll('link[rel="stylesheet"]').forEach((node) => node.remove());
      const embeddedStyle = document.createElement('style');
      embeddedStyle.dataset.exportedCss = 'true';
      embeddedStyle.textContent = cssText;
      clone.querySelector('head')?.append(embeddedStyle);
      clone.querySelectorAll('script[src]').forEach((node) => node.remove());
      const embeddedRuntime = document.createElement('script');
      embeddedRuntime.dataset.exportedRuntime = 'true';
      embeddedRuntime.textContent = `(${fantaRuntime.toString()})();`;
      cloneBody?.append(embeddedRuntime);

      const source = '<!doctype html>\n' + clone.outerHTML;
      const blob = new Blob([source], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = document.body.dataset.exportName || 'FANTA-case-study.html';
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showStatus('已导出');
    }

    document.querySelector('.edit-toggle')?.addEventListener('click', () => toggleEditing());
    document.querySelector('.edit-save')?.addEventListener('click', saveEdits);
    document.querySelector('.edit-export')?.addEventListener('click', exportHtml);
    document.addEventListener('keydown', (event) => {
      const editingText = event.target.closest?.('[contenteditable="true"]');
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        saveEdits();
      } else if (event.key.toLowerCase() === 'e' && !editingText && !/input|textarea/i.test(event.target.tagName)) {
        toggleEditing();
      }
    });
    loadEdits();
  }

  setupInlineEditor();
}

fantaRuntime();
