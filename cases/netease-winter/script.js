/**
 * Case Study 02A · NetEase Cloud Music Winter Vinyl Campaign
 * - Groove scroll progress + active nav
 * - Long-Scroll Campaign H5 (scroll-synced 6-floor IA + BGM toggle + playlists + skin claim + mood customizer)
 */
(function () {
  // 1. Groove Scroll Progress & Active Nav
  const progressEl = document.querySelector('.groove-rail__progress');
  const needleEl = document.querySelector('.groove-rail__needle');
  const navLinks = Array.from(document.querySelectorAll('.case-nav__links a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (progressEl) progressEl.style.height = `${pct}%`;
    if (needleEl) needleEl.style.top = `${pct}%`;

    const offset = window.scrollY + 180;
    let activeId = '';
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) activeId = `#${sec.id}`;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Long-Scroll Campaign H5 Interactions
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
    feedEl.addEventListener('scroll', () => {
      const y = feedEl.scrollTop + 96;
      let activeId = floorEls[0].id;
      floorEls.forEach((el) => { if (el.offsetTop <= y) activeId = el.id; });
      iaRows.forEach((r) => r.classList.toggle('is-active', r.getAttribute('data-jump-floor') === activeId));
    }, { passive: true });
  }

  // BGM Ambient Switch
  const bgmBtn = document.getElementById('h5BgmBtn');
  let audioCtx = null;
  let audioNodes = [];
  let isBgmPlaying = false;

  if (bgmBtn) {
    bgmBtn.addEventListener('click', () => {
      if (!isBgmPlaying) {
        try {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          audioCtx = audioCtx || new Ctx();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const master = audioCtx.createGain();
          master.gain.setValueAtTime(0.001, audioCtx.currentTime);
          master.gain.exponentialRampToValueAtTime(0.03, audioCtx.currentTime + 0.6);
          master.connect(audioCtx.destination);
          [261.63, 329.63, 392.0, 493.88].forEach((freq) => {
            const osc = audioCtx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = freq;
            osc.connect(master);
            osc.start();
            audioNodes.push(osc);
          });
          audioNodes.push(master);
          isBgmPlaying = true;
          bgmBtn.classList.add('is-playing');
          window.showCopyToast && window.showCopyToast('暖冬 BGM 氛围音已开启');
        } catch {}
      } else {
        audioNodes.forEach((n) => { try { n.stop ? n.stop() : n.disconnect(); } catch {} });
        audioNodes = [];
        isBgmPlaying = false;
        bgmBtn.classList.remove('is-playing');
        window.showCopyToast && window.showCopyToast('已暂停 BGM');
      }
    });
  }

  // Playlist card preview toggle
  document.querySelectorAll('.lp-pl-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.lp-pl-card').forEach((c) => {
        const active = c === card;
        c.classList.toggle('is-playing', active);
        const icon = c.querySelector('.lp-pl-card__play');
        if (icon) icon.textContent = active ? '❚❚' : '▶';
      });
      const name = card.querySelector('strong')?.textContent || '歌单';
      window.showCopyToast && window.showCopyToast(`正在试听：${name}`);
    });
  });

  // Claim skin
  const skinBtn = document.getElementById('lpClaimSkinBtn');
  if (skinBtn) {
    skinBtn.addEventListener('click', () => {
      const claimed = skinBtn.classList.toggle('is-claimed');
      skinBtn.textContent = claimed ? '✓ 已领取 7 天限定皮肤' : '免费领取限定皮肤';
      window.showCopyToast && window.showCopyToast(claimed ? '已发放至你的网易云账号（演示）' : '已取消试用');
    });
  }

  // Floor 5 Interactive Customizer
  const presets = {
    '治愈': { accent: '#e63946', glow: 'rgba(230, 57, 70, 0.45)', title: '雪夜壁炉 · 37.5℃ 暖声唱片', song: '陆虎《雪落下的声音》· 暖冬版', quote: '今日关键词：温柔陪伴 · 愿这首旋律替你留住房间温度。' },
    '怀旧': { accent: '#d96b38', glow: 'rgba(217, 107, 56, 0.45)', title: '午夜慢车 · 琥珀怀旧黑胶', song: '周杰伦《反方向的钟》· 典藏母带', quote: '今日关键词：旧日余温 · 唱针落盘，重播所有闪光的冬天。' },
    '浪漫': { accent: '#c83e6c', glow: 'rgba(200, 62, 108, 0.45)', title: '初雪约会 · 暖红声轨限定', song: '陈奕迅《陪你度过漫长岁月》', quote: '今日关键词：雪夜微光 · 最适合与重要的人分享同一副耳机。' },
    '松弛': { accent: '#3e84c8', glow: 'rgba(62, 132, 200, 0.45)', title: '雪夜留白 · 松弛爵士母带', song: '林俊杰《黑夜问白天》· Acoustic', quote: '今日关键词：自在留白 · 关掉打扰，享受安静独处的冬日。' }
  };

  document.querySelectorAll('[data-lp-mood]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mood = btn.getAttribute('data-lp-mood');
      const p = presets[mood];
      if (!p) return;
      document.querySelectorAll('[data-lp-mood]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const disc = document.getElementById('lpLiveDisc');
      const core = document.getElementById('lpLiveCore');
      if (disc) disc.style.setProperty('--disc-glow', p.glow);
      if (core) core.style.setProperty('--disc-accent', p.accent);
      const t = document.getElementById('lpVinylTitle');
      const s = document.getElementById('lpVinylSong');
      const q = document.getElementById('lpVinylQuote');
      if (t) t.textContent = p.title;
      if (s) s.textContent = p.song;
      if (q) q.textContent = p.quote;
    });
  });
})();
