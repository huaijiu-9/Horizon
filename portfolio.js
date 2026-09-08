function portfolioRuntime() {
  const data = window.PORTFOLIO_DATA || {};

  function getPath(object, path) {
    return path.split(".").reduce((value, key) => value?.[key], object);
  }

  document.querySelectorAll("[data-bind]").forEach((node) => {
    const value = getPath(data, node.dataset.bind);
    if (value !== undefined && value !== null) node.textContent = value;
  });

  document.querySelectorAll("[data-bind-href]").forEach((node) => {
    const value = getPath(data, node.dataset.bindHref);
    if (value) node.setAttribute("href", value);
  });

  const galleryData = window.AIGC_GALLERIES || {};
  document.querySelectorAll("[data-gallery-panel]").forEach((panel) => {
    const group = galleryData[panel.dataset.galleryPanel];
    if (!group || panel.children.length) return;
    group.files.forEach((file, index) => {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      const caption = document.createElement("figcaption");
      image.src = group.base + file;
      image.alt = `${group.label} ${group.itemDescription || "角色视觉探索"} ${String(index + 1).padStart(2, "0")}`;
      image.loading = index < 4 ? "eager" : "lazy";
      image.dataset.lightbox = "";
      image.dataset.caption = `${group.label} · ${String(index + 1).padStart(2, "0")}`;
      caption.textContent = `${group.label} / ${String(index + 1).padStart(2, "0")}`;
      figure.append(image, caption);
      panel.append(figure);
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".nav-links");
  menuButton?.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  siteNav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      document.body.classList.remove("menu-open");
      menuButton?.setAttribute("aria-expanded", "false");
    }
  });

  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress__bar");
  function updateScrollUI() {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progress.style.transform = `scaleX(${Math.min(1, ratio)})`;
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    revealItems.forEach((item) => observer.observe(item));
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector(".lightbox__caption");
  const lightboxClose = lightbox?.querySelector(".lightbox__close");
  let lightboxItems = [];
  let lightboxIndex = -1;

  function refreshLightboxItems() {
    lightboxItems = [...document.querySelectorAll("[data-lightbox]")].filter((item) => !item.closest("[hidden]"));
  }
  function openLightbox(item) {
    if (!lightbox || !lightboxImage) return;
    refreshLightboxItems();
    lightboxIndex = lightboxItems.indexOf(item);
    lightboxImage.src = item.currentSrc || item.src;
    lightboxImage.alt = item.alt || "作品大图";
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || item.alt || "";
    lightbox.showModal();
    document.body.classList.add("dialog-open");
  }
  function moveLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    openLightbox(lightboxItems[lightboxIndex]);
  }
  document.addEventListener("click", (event) => {
    const item = event.target.closest("[data-lightbox]");
    if (item) openLightbox(item);
  });
  lightboxClose?.addEventListener("click", () => lightbox.close());
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox?.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  document.addEventListener("keydown", (event) => {
    if (!lightbox?.open) return;
    if (event.key === "ArrowRight") moveLightbox(1);
    if (event.key === "ArrowLeft") moveLightbox(-1);
  });

  document.querySelectorAll("[data-gallery-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.galleryFilter;
      const gallerySection = button.closest(".chapter") || document;
      gallerySection.querySelectorAll("[data-gallery-filter]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      gallerySection.querySelectorAll("[data-gallery-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.galleryPanel !== target;
      });
      refreshLightboxItems();
    });
  });

  function setupVideoCards() {
    document.querySelectorAll("video[data-video-card]").forEach((video) => {
      video.addEventListener("play", () => {
        document.querySelectorAll("video[data-video-card]").forEach((other) => {
          if (other !== video) other.pause();
        });
      });
    });
  }
  setupVideoCards();

  function setupInlineEditor() {
    const editable = [...document.querySelectorAll("[data-edit-id]")];
    if (!editable.length) return;
    const version = document.documentElement.dataset.editVersion || "v1";
    const baseKey = `${document.body.dataset.page || "portfolio"}-edits:${location.pathname}`;
    const versionedKey = `${baseKey}:${version}`;
    let editMode = false;

    function loadEdits() {
      let edits = {};
      const stored = localStorage.getItem(versionedKey) || (version === "v1" ? localStorage.getItem(baseKey) : null);
      try { edits = JSON.parse(stored || "{}"); } catch (_) {}
      editable.forEach((node) => {
        if (edits[node.dataset.editId] !== undefined) node.innerHTML = edits[node.dataset.editId];
      });
    }
    function saveEdits() {
      const edits = {};
      editable.forEach((node) => { edits[node.dataset.editId] = node.innerHTML; });
      localStorage.setItem(versionedKey, JSON.stringify(edits));
      localStorage.setItem(baseKey, JSON.stringify(edits));
      document.querySelector(".edit-status")?.replaceChildren(document.createTextNode("已保存"));
    }
    function toggleEditing(force) {
      editMode = typeof force === "boolean" ? force : !editMode;
      document.body.classList.toggle("is-editing", editMode);
      editable.forEach((node) => node.setAttribute("contenteditable", String(editMode)));
      const toggle = document.querySelector(".edit-toggle");
      toggle?.setAttribute("aria-pressed", String(editMode));
      if (toggle) toggle.textContent = editMode ? "完成" : "编辑";
      if (!editMode) saveEdits();
    }
    function exportHtml() {
      document.body.dataset.exportStatus = "building";
      saveEdits();
      const clone = document.documentElement.cloneNode(true);
      clone.dataset.editVersion = `export-${Date.now()}`;
      clone.querySelector("body")?.classList.remove("is-editing", "menu-open", "dialog-open");
      clone.querySelectorAll("[contenteditable]").forEach((node) => node.setAttribute("contenteditable", "false"));
      clone.querySelector(".lightbox")?.removeAttribute("open");
      let cssText = "";
      [...document.styleSheets].forEach((sheet) => {
        try { cssText += [...sheet.cssRules].map((rule) => rule.cssText).join("\n") + "\n"; } catch (_) {}
      });
      clone.querySelectorAll('link[rel="stylesheet"]').forEach((node) => node.remove());
      const embeddedStyle = document.createElement("style");
      embeddedStyle.dataset.exportedCss = "true";
      embeddedStyle.textContent = cssText;
      clone.querySelector("head")?.append(embeddedStyle);
      clone.querySelectorAll("script[src]").forEach((node) => node.remove());
      const embeddedRuntime = document.createElement("script");
      embeddedRuntime.dataset.exportedRuntime = "true";
      embeddedRuntime.textContent = `(${portfolioRuntime.toString()})();`;
      clone.querySelector("body")?.append(embeddedRuntime);
      const source = "<!doctype html>\n" + clone.outerHTML;
      const blob = new Blob([source], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = document.body.dataset.exportName || "portfolio-edited.html";
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      document.body.dataset.exportStatus = "clicked";
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    window.portfolioExport = exportHtml;
    document.querySelector(".edit-toggle")?.addEventListener("click", () => toggleEditing());
    document.querySelector(".edit-save")?.addEventListener("click", saveEdits);
    document.addEventListener("keydown", (event) => {
      const isEditingText = event.target.closest?.("[contenteditable='true']");
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        saveEdits();
      } else if (event.key.toLowerCase() === "e" && !isEditingText && !/input|textarea/i.test(event.target.tagName)) {
        toggleEditing();
      }
    });
    loadEdits();
  }
  setupInlineEditor();
}
portfolioRuntime();
