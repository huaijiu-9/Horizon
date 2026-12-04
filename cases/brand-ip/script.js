/**
 * Case Study 03A · Brand IP System (Dual-Act: Purple Li + XINGYA)
 * - Dual-act sticky header theme & anchor sync
 * - Character sheet tabs (Purple Li 3 tabs + XINGYA 4 tabs)
 * - Live Seamless Pattern Labs (Purple Li + XINGYA)
 */
(function () {
  // 1. Dual-Act Sticky Nav Theme & Active Chapter Sync
  const topNav = document.getElementById('ipTopNav');
  const pillPl = document.getElementById('pillActPl');
  const pillXy = document.getElementById('pillActXy');
  const actXy = document.getElementById('act-xingya');

  const plLinks = Array.from(document.querySelectorAll('.ip-nav__links--pl a[href^="#"]'));
  const plSections = plLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const xyLinks = Array.from(document.querySelectorAll('.ip-nav__links--xy a[href^="#"]'));
  const xySections = xyLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function syncDualActNav() {
    const scrollY = window.scrollY;
    const offset = scrollY + 180;
    const inXingya = actXy ? offset >= actXy.offsetTop : false;

    if (topNav) topNav.classList.toggle('is-xingya', inXingya);
    if (pillPl) pillPl.classList.toggle('is-active', !inXingya);
    if (pillXy) pillXy.classList.toggle('is-active', inXingya);

    if (!inXingya) {
      let activeId = '';
      plSections.forEach((sec) => {
        if (sec.offsetTop <= offset) activeId = `#${sec.id}`;
      });
      plLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
    } else {
      let activeId = '';
      xySections.forEach((sec) => {
        if (sec.offsetTop <= offset) activeId = `#${sec.id}`;
      });
      xyLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
    }
  }
  window.addEventListener('scroll', syncDualActNav, { passive: true });
  syncDualActNav();

  // 2. Act I · Purple Li Character Sheet Tabs
  const plSheetTabs = Array.from(document.querySelectorAll('.sheet-tab'));
  const plSheetPanels = Array.from(document.querySelectorAll('.sheet-panel'));
  plSheetTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-sheet');
      plSheetTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      plSheetPanels.forEach((p) => p.classList.toggle('is-active', p.id === target));
    });
  });

  // 3. Act I · Purple Li Seamless Pattern Lab
  const patternStage = document.getElementById('patternStage');
  const patternFillRect = document.getElementById('patternFillRect');
  const patternUnitBox = document.getElementById('patternUnitBox');
  const patternCanvasLabel = document.getElementById('patternCanvasLabel');
  const patternSpecReadout = document.getElementById('patternSpecReadout');
  const patternCraftReadout = document.getElementById('patternCraftReadout');

  const plPatMeta = {
    fan: { id: 'plLabPatFan', w: 80, h: 40, name: '01 织金扇纹', unitText: '80×40mm 错位连续', craft: '推荐工艺：哑金烫印 / 提花布面 / 礼盒腰封' },
    bamboo: { id: 'plLabPatBamboo', w: 84, h: 84, name: '02 竹笠圆阵', unitText: '84×84mm 放射方格', craft: '推荐工艺：茶席织物 / 杯垫压印 / 衬纸暗纹' },
    paw: { id: 'plLabPatPaw', w: 88, h: 88, name: '03 猫爪暗纹', unitText: '88×88mm 菱格印章', craft: '推荐工艺：盲压凹印 / 内衬布 / 封口贴纸' }
  };

  const plThemeMeta = {
    lacquer: { bg: '#17110e', fg: '#c69a58', accent: '#b7528a', label: '漆金黑卡烫印' },
    paper: { bg: '#f6efe2', fg: '#8c6228', accent: '#7b302a', label: '宣纸古铜印金' },
    plum: { bg: '#3b172c', fg: '#e2b878', accent: '#f6efe2', label: '莓粉联名潮玩' }
  };

  let plCurType = 'fan';
  let plCurTheme = 'lacquer';
  let plCurScale = 1.0;

  function renderPlPatternLab() {
    const pm = plPatMeta[plCurType];
    const tm = plThemeMeta[plCurTheme];
    if (!pm || !tm || !patternStage || !patternFillRect) return;

    patternStage.style.setProperty('--pat-bg', tm.bg);
    patternStage.style.setProperty('--pat-fg', tm.fg);
    patternStage.style.setProperty('--pat-accent', tm.accent);
    patternStage.style.backgroundColor = tm.bg;
    patternFillRect.setAttribute('fill', `url(#${pm.id})`);

    Object.values(plPatMeta).forEach((m) => {
      const el = document.getElementById(m.id);
      if (el) el.setAttribute('patternTransform', `scale(${plCurScale})`);
    });

    if (patternUnitBox) {
      patternUnitBox.setAttribute('width', String(pm.w * plCurScale));
      patternUnitBox.setAttribute('height', String(pm.h * plCurScale));
    }

    const pct = Math.round(plCurScale * 100);
    if (patternCanvasLabel) patternCanvasLabel.textContent = `UNIT ${pm.unitText} · ${tm.label} · ${pct}%`;
    if (patternSpecReadout) patternSpecReadout.textContent = `当前体系：${pm.name} · 缩放 ${pct}%`;
    if (patternCraftReadout) patternCraftReadout.textContent = pm.craft;
  }

  document.querySelectorAll('[data-pat-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      plCurType = btn.getAttribute('data-pat-type') || 'fan';
      document.querySelectorAll('[data-pat-type]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlPatternLab();
    });
  });
  document.querySelectorAll('[data-pat-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      plCurTheme = btn.getAttribute('data-pat-theme') || 'lacquer';
      document.querySelectorAll('[data-pat-theme]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlPatternLab();
    });
  });
  document.querySelectorAll('[data-pat-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      plCurScale = Number(btn.getAttribute('data-pat-scale') || '1.0');
      document.querySelectorAll('[data-pat-scale]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPlPatternLab();
    });
  });
  renderPlPatternLab();

  // 5. Act II · XINGYA Character Sheet Tabs (4 tabs)
  const xySheetTabs = Array.from(document.querySelectorAll('.xy-sheet-tab'));
  const xySheetPanels = Array.from(document.querySelectorAll('.xy-sheet-panel'));
  xySheetTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-xy-sheet');
      xySheetTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      xySheetPanels.forEach((p) => p.classList.toggle('is-active', p.id === target));
    });
  });

  // 6. Act II · XINGYA Seamless Pattern Lab
  const xyPatternStage = document.getElementById('xyPatternStage');
  const xyPatternFillRect = document.getElementById('xyPatternFillRect');
  const xyPatternUnitBox = document.getElementById('xyPatternUnitBox');
  const xyPatternCanvasLabel = document.getElementById('xyPatternCanvasLabel');
  const xyPatternSpecReadout = document.getElementById('xyPatternSpecReadout');
  const xyPatternCraftReadout = document.getElementById('xyPatternCraftReadout');

  const xyPatMeta = {
    starsprout: { id: 'xyLabPatStarSprout', w: 88, h: 88, name: '01 星芒嫩芽散点', unitText: '88×88mm 散点连续', craft: '推荐工艺：开窗彩盒衬纸 / 保温杯环绕 / 笔记本内衬' },
    cloud: { id: 'xyLabPatCloudWave', w: 96, h: 48, name: '02 云朵波浪层叠', unitText: '96×48mm 相切浪线', craft: '推荐工艺：封套折盖 / 帆布袋侧幅 / 胶带连印' },
    gingham: { id: 'xyLabPatGingham', w: 80, h: 80, name: '03 薄荷星格暗纹', unitText: '80×80mm 交织格子', craft: '推荐工艺：野餐垫织物 / 礼盒内壁 / 吊牌底纹' }
  };

  const xyThemeMeta = {
    peach: { bg: '#fff2ec', star: '#ffd374', line: '#ff9f87', mint: '#52b788', mintFill: '#9ee3ba', label: '奶油蜜桃常规版' },
    mint: { bg: '#eefaf3', star: '#ffd374', line: '#52b788', mint: '#2c7a56', mintFill: '#b8ebd0', label: '薄荷云森清新版' },
    cocoa: { bg: '#2c2422', star: '#ffd374', line: '#ffccbc', mint: '#9ee3ba', mintFill: '#52b788', label: '晚安可可烫金版' }
  };

  let xyCurType = 'starsprout';
  let xyCurTheme = 'peach';
  let xyCurScale = 1.0;

  function renderXyPatternLab() {
    const pm = xyPatMeta[xyCurType];
    const tm = xyThemeMeta[xyCurTheme];
    if (!pm || !tm || !xyPatternStage || !xyPatternFillRect) return;

    xyPatternStage.style.setProperty('--xy-pat-bg', tm.bg);
    xyPatternStage.style.setProperty('--xy-pat-star', tm.star);
    xyPatternStage.style.setProperty('--xy-pat-line', tm.line);
    xyPatternStage.style.setProperty('--xy-pat-mint', tm.mint);
    xyPatternStage.style.setProperty('--xy-pat-mint-fill', tm.mintFill);
    xyPatternStage.style.backgroundColor = tm.bg;
    xyPatternFillRect.setAttribute('fill', `url(#${pm.id})`);

    Object.values(xyPatMeta).forEach((m) => {
      const el = document.getElementById(m.id);
      if (el) el.setAttribute('patternTransform', `scale(${xyCurScale})`);
    });

    if (xyPatternUnitBox) {
      xyPatternUnitBox.setAttribute('width', String(pm.w * xyCurScale));
      xyPatternUnitBox.setAttribute('height', String(pm.h * xyCurScale));
    }

    const pct = Math.round(xyCurScale * 100);
    if (xyPatternCanvasLabel) xyPatternCanvasLabel.textContent = `UNIT ${pm.unitText} · ${tm.label} · ${pct}%`;
    if (xyPatternSpecReadout) xyPatternSpecReadout.textContent = `当前体系：${pm.name} · 缩放 ${pct}%`;
    if (xyPatternCraftReadout) xyPatternCraftReadout.textContent = pm.craft;
  }

  document.querySelectorAll('[data-xy-pat-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      xyCurType = btn.getAttribute('data-xy-pat-type') || 'starsprout';
      document.querySelectorAll('[data-xy-pat-type]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderXyPatternLab();
    });
  });
  document.querySelectorAll('[data-xy-pat-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      xyCurTheme = btn.getAttribute('data-xy-pat-theme') || 'peach';
      document.querySelectorAll('[data-xy-pat-theme]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderXyPatternLab();
    });
  });
  document.querySelectorAll('[data-xy-pat-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      xyCurScale = Number(btn.getAttribute('data-xy-pat-scale') || '1.0');
      document.querySelectorAll('[data-xy-pat-scale]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderXyPatternLab();
    });
  });
  renderXyPatternLab();
})();
