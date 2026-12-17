/**
 * Case Study 02C · Keep《NIGHT RUN · 夜跑发光计划》v7
 * Free-Event Cost-Controlled Silicone Wristband + Real Keep UI + Practical Gear
 */
(function () {
  // 1. Scroll Energy Rail & Active Nav
  const progressEl = document.querySelector('.energy-rail__progress');
  const sparkEl = document.querySelector('.energy-rail__spark');
  const navLinks = Array.from(document.querySelectorAll('.case-nav__links a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (progressEl) progressEl.style.height = `${pct}%`;
    if (sparkEl) sparkEl.style.top = `${pct}%`;

    const offset = window.scrollY + 180;
    let activeId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) activeId = `#${sec.id}`;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Live Enrollment Ticker inside H5
  const tickerEl = document.getElementById('h5TickerText');
  const tickerMsgs = [
    '上海 · 林星河 1 分钟前免费报名了 5KM 组（完赛领夜光橡胶手环）',
    '杭州 · 陈默 刚刚完赛 10KM 并免费申领了暗夜黑夜光橡胶手环',
    '北京 · 苏念 使用极简配速水印分享了滨江夜跑实拍',
    '深圳 · 陆鸣 3 分钟前选配了 ¥89 夜跑安全包（LED臂带+束口包）'
  ];
  let tickerIdx = 0;
  if (tickerEl) {
    setInterval(() => {
      tickerIdx = (tickerIdx + 1) % tickerMsgs.length;
      tickerEl.textContent = tickerMsgs[tickerIdx];
    }, 3600);
  }

  // 3. Authentic In-Phone Keep Modal Popup
  const modalEl = document.getElementById('h5Modal');
  const modalBadge = document.getElementById('h5ModalBadge');
  const modalTitle = document.getElementById('h5ModalTitle');
  const modalDesc = document.getElementById('h5ModalDesc');
  const modalCta = document.getElementById('h5ModalCta');
  const modalClose = document.getElementById('h5ModalClose');

  function openH5Modal({ badge, title, desc, ctaText }) {
    if (!modalEl) return;
    if (modalBadge) modalBadge.textContent = badge;
    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = desc;
    if (modalCta) modalCta.textContent = ctaText;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  function closeH5Modal() {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  if (modalClose) modalClose.addEventListener('click', closeH5Modal);
  if (modalCta) {
    modalCta.addEventListener('click', () => {
      closeH5Modal();
      window.showCopyToast && window.showCopyToast('已同步至 Keep 跑步日历与轨迹水印相机');
    });
  }
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeH5Modal();
    });
  }

  // 4. 6-Floor H5 Scroll Sync
  const feedEl = document.getElementById('h5ScrollFeed');
  const floorEls = Array.from(document.querySelectorAll('[data-lp-floor]'));
  const iaRows = Array.from(document.querySelectorAll('[data-jump-floor]'));

  function jumpToFloor(floorId) {
    const target = document.getElementById(floorId);
    if (feedEl && target) {
      feedEl.scrollTo({ top: target.offsetTop - 44, behavior: 'smooth' });
    }
    iaRows.forEach((r) => r.classList.toggle('is-active', r.getAttribute('data-jump-floor') === floorId));
  }

  iaRows.forEach((row) => row.addEventListener('click', () => jumpToFloor(row.getAttribute('data-jump-floor'))));
  document.querySelectorAll('[data-h5-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToFloor(btn.getAttribute('data-h5-scroll')));
  });

  if (feedEl && floorEls.length) {
    feedEl.addEventListener(
      'scroll',
      () => {
        const y = feedEl.scrollTop + 96;
        let activeId = floorEls[0].id;
        floorEls.forEach((el) => {
          if (el.offsetTop <= y) activeId = el.id;
        });
        iaRows.forEach((r) => r.classList.toggle('is-active', r.getAttribute('data-jump-floor') === activeId));
      },
      { passive: true }
    );
  }

  // 5. Challenge Group Selector (Free 5K / Free 10K / Optional ¥89 Safety Kit)
  const groups = {
    '5k': {
      title: '5KM 城市环线 · 免费报名',
      shortLabel: '5KM 免费组（完赛领橡胶手环）',
      badge: '新手首选',
      dist: '5.00 KM',
      pace: "03'-15'/km",
      reward: '免费领夜光橡胶手环 + 会员卡',
      cta: '免费报名 5KM 组（领橡胶手环）'
    },
    '10k': {
      title: '10KM 破风冲刺 · 免费报名',
      shortLabel: '10KM 免费组（手环 + 双倍积分）',
      badge: '进阶挑战',
      dist: '10.00 KM',
      pace: "03'-15'/km",
      reward: '免费手环 + 实用装备抽奖池',
      cta: '免费报名 10KM 组（冲刺装备池）'
    },
    'kit': {
      title: '¥89 夜跑安全包选配（含免费报名）',
      shortLabel: '¥89 夜跑安全包档',
      badge: '安全实用',
      dist: '5K / 10K 任选',
      pace: '14天累计达标',
      reward: 'LED臂带+束口包+赠橡胶手环',
      cta: '预约 ¥89 夜跑安全包（包邮）'
    }
  };

  let currentGroup = '5k';
  const enrolledGroups = new Set();
  const enrollBtn = document.getElementById('groupEnrollBtn');

  function renderEnrollBtn() {
    if (!enrollBtn) return;
    const g = groups[currentGroup];
    const enrolled = enrolledGroups.has(currentGroup);
    enrollBtn.classList.toggle('is-enrolled', enrolled);
    enrollBtn.textContent = enrolled ? `✓ 已报名 ${g.shortLabel}` : g.cta;
  }

  document.querySelectorAll('[data-group]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-group');
      const g = groups[key];
      if (!g) return;
      currentGroup = key;
      document.querySelectorAll('[data-group]').forEach((t) => t.classList.toggle('is-active', t === tab));
      document.getElementById('groupTitle').textContent = g.title;
      document.getElementById('groupBadge').textContent = g.badge;
      document.getElementById('groupDist').textContent = g.dist;
      document.getElementById('groupPace').textContent = g.pace;
      document.getElementById('groupReward').textContent = g.reward;
      const statusTitleEl = document.getElementById('h5StatusTitle');
      if (statusTitleEl) statusTitleEl.textContent = `已选择 · ${g.shortLabel.split('（')[0]}`;
      renderEnrollBtn();
    });
  });

  if (enrollBtn) {
    enrollBtn.addEventListener('click', () => {
      const g = groups[currentGroup];
      if (enrolledGroups.has(currentGroup)) {
        enrolledGroups.delete(currentGroup);
        window.showCopyToast && window.showCopyToast('已取消组别报名');
      } else {
        enrolledGroups.add(currentGroup);
        openH5Modal({
          badge: 'ENROLLMENT CONFIRMED · 免费报名成功',
          title: `已加入 ${g.shortLabel}`,
          desc: '已自动下发 3 款极简夜跑轨迹水印。10.18–10.31 夜间累计达标即可免费领取限量夜光橡胶运动手环与 15 天 Keep 会员体验卡。',
          ctaText: '立即体验轨迹水印相机 ›'
        });
      }
      renderEnrollBtn();
    });
  }

  // 6. Daily Night-Run Check-in (+60 Points — 240 -> 300 unlocked)
  let glowPoints = 240;
  let checkedToday = false;
  const checkinBtn = document.getElementById('glowCheckinBtn');
  if (checkinBtn) {
    checkinBtn.addEventListener('click', () => {
      if (checkedToday) {
        openH5Modal({
          badge: '300 ⚡ UNLOCKED · 实用装备池已开启',
          title: '已解锁日常跑步装备抽奖资格',
          desc: '你已攒满 300 积分，获得 1 次抽取「500ml 刻度运动水杯」「防晃跑步手机腰包」「透气反光跑步帽」与「Keep 会员季卡」机会，分享轨迹照可再 +60 积分。',
          ctaText: '去晒图再赚 +60 积分 ›'
        });
        return;
      }
      checkedToday = true;
      glowPoints += 60;
      const pct = Math.min(100, Math.round((glowPoints / 300) * 100));
      document.getElementById('glowPointsText').textContent = `当前打卡积分：${glowPoints} / 300`;
      document.getElementById('glowTierText').textContent =
        glowPoints >= 300 ? '已满 300 积分，解锁水杯、防晃腰包、跑步帽与会员季卡抽奖池' : `再打卡 ${Math.ceil((300 - glowPoints) / 60)} 次即可解锁`;
      document.getElementById('glowProgressBar').style.width = `${pct}%`;
      checkinBtn.textContent = '✓ 已满 300 积分';
      openH5Modal({
        badge: 'CHECK-IN +60 · 积分达标',
        title: '今日夜跑打卡完成！300 积分达成',
        desc: '恭喜解锁日常实用装备抽奖池（500ml 刻度水杯 / 防晃跑步腰包 / 透气跑步帽 / Keep 会员季卡），完赛即免费寄出夜光橡胶运动手环。',
        ctaText: '去晒图再赚 +60 积分 ›'
      });
    });
  }
})();
