/**
 * Case Study 02B · FANTA Summer Happiness Lab
 * - Nav active sync
 * - Xiaohongshu 3:4 carousel switcher & 1-click copy viral post copy
 * - 7-Floor Pop-Art H5 interactions (voucher, daily check-in points, bubble mixer, real merch redemption, city passes)
 */
(function () {
  const navLinks = Array.from(document.querySelectorAll('.pop-nav__links a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const offset = window.scrollY + 180;
    let activeId = '';
    sections.forEach((sec) => { if (sec.offsetTop <= offset) activeId = `#${sec.id}`; });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 1. Xiaohongshu 3:4 5-Slide Switcher (Synced across both tiny in-app dots & reviewer pills)
  const xhsSlides = Array.from(document.querySelectorAll('.xhs-slide'));
  const xhsDots = Array.from(document.querySelectorAll('.xhs-dot'));
  const xhsTinyDots = Array.from(document.querySelectorAll('.xhs-tiny-dot'));
  const xhsPager = document.getElementById('xhsPager');

  const activateXhsSlide = (idx) => {
    xhsSlides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    xhsDots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    xhsTinyDots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    if (xhsPager) xhsPager.textContent = `${idx + 1}/${xhsSlides.length}`;
  };

  xhsDots.forEach((dot, idx) => dot.addEventListener('click', () => activateXhsSlide(idx)));
  xhsTinyDots.forEach((dot, idx) => dot.addEventListener('click', () => activateXhsSlide(idx)));

  // 1b. Synchronized 15s TVC Video + 120-BPM Stereo Audio Player
  const tvcVideo = document.getElementById('tvcVideo');
  const tvcAudio = document.getElementById('tvcAudio');
  const tvcPlayBtn = document.getElementById('tvcPlayBtn');
  const tvcMuteBtn = document.getElementById('tvcMuteBtn');

  if (tvcVideo && tvcAudio) {
    let audioMuted = false;

    const syncAudioTime = () => {
      if (Math.abs(tvcAudio.currentTime - tvcVideo.currentTime) > 0.12) {
        tvcAudio.currentTime = tvcVideo.currentTime;
      }
    };

    tvcVideo.addEventListener('play', () => {
      syncAudioTime();
      tvcAudio.muted = audioMuted || tvcVideo.muted;
      tvcAudio.play().catch(() => {});
      if (tvcPlayBtn) tvcPlayBtn.textContent = '⏸ 暂停播放';
    });

    tvcVideo.addEventListener('pause', () => {
      tvcAudio.pause();
      if (tvcPlayBtn) tvcPlayBtn.textContent = '▶ 播放有声短片';
    });

    tvcVideo.addEventListener('seeked', syncAudioTime);
    tvcVideo.addEventListener('timeupdate', () => {
      if (!tvcVideo.paused && Math.abs(tvcAudio.currentTime - tvcVideo.currentTime) > 0.25) {
        tvcAudio.currentTime = tvcVideo.currentTime;
      }
    });
    tvcVideo.addEventListener('ended', () => {
      tvcAudio.pause();
      tvcAudio.currentTime = 0;
      if (tvcPlayBtn) tvcPlayBtn.textContent = '↻ 重播有声短片';
    });
    tvcVideo.addEventListener('volumechange', () => {
      tvcAudio.volume = tvcVideo.volume;
      tvcAudio.muted = audioMuted || tvcVideo.muted;
    });

    if (tvcPlayBtn) {
      tvcPlayBtn.addEventListener('click', () => {
        if (tvcVideo.paused) {
          tvcVideo.play().catch(() => {});
        } else {
          tvcVideo.pause();
        }
      });
    }

    if (tvcMuteBtn) {
      tvcMuteBtn.addEventListener('click', () => {
        audioMuted = !audioMuted;
        tvcAudio.muted = audioMuted;
        tvcMuteBtn.textContent = audioMuted ? '🔇 已静音' : '🔊 音效已开启';
      });
    }
  }

  // 2. H5 Scroll Jump
  const feed = document.getElementById('h5PopFeed');
  document.querySelectorAll('[data-h5-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-h5-jump'));
      if (feed && target) feed.scrollTo({ top: target.offsetTop - 16, behavior: 'smooth' });
    });
  });

  // 3. Voucher Claim, Simulated Cap-Code Scanner (Dedup + 5/day Cap) & Daily Check-in
  let bubblePoints = 150;
  let scanCount = 0;
  const usedCodes = new Set();
  const ptsEl = document.getElementById('bubblePointsDisplay');
  const updatePts = () => { if (ptsEl) ptsEl.textContent = `当前气泡值：${bubblePoints} 🫧`; };
  const capScanBtn = document.getElementById('capScanBtn');
  const capCodeInput = document.getElementById('capCodeInput');
  if (capScanBtn) {
    capScanBtn.addEventListener('click', () => {
      const code = (capCodeInput?.value || 'FT26-8818').trim().toUpperCase();
      if (scanCount >= 5) {
        window.showCopyToast && window.showCopyToast('今日验码已达上限（单 ID 每日限 5 次）');
        return;
      }
      if (usedCodes.has(code)) {
        window.showCopyToast && window.showCopyToast(`瓶盖码 ${code} 已核销过，请更换新码`);
        return;
      }
      usedCodes.add(code);
      scanCount += 1;
      bubblePoints += 50;
      updatePts();
      if (capCodeInput) capCodeInput.value = `FT26-${8818 + scanCount}`;
      window.showCopyToast && window.showCopyToast(`验码 ${code} 成功（${scanCount}/5）！获 ¥1 换购券 + 50 气泡值 🫧`);
    });
  }

  document.querySelectorAll('.h5p-slot-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.h5p-slot-pill').forEach((p) => p.classList.toggle('is-active', p === pill));
    });
  });

  const checkinBtn = document.getElementById('dailyCheckinBtn');
  if (checkinBtn) {
    checkinBtn.addEventListener('click', () => {
      if (checkinBtn.classList.contains('is-checked')) return;
      bubblePoints += 50;
      if (ptsEl) ptsEl.textContent = `当前气泡值：${bubblePoints} 🫧`;
      checkinBtn.classList.add('is-checked');
      checkinBtn.textContent = '✓ 今日已冒泡 +50';
      window.showCopyToast && window.showCopyToast('签到成功！气泡值 +50 🫧');
    });
  }

  const claimBtn = document.getElementById('voucherClaimBtn');
  if (claimBtn) {
    claimBtn.addEventListener('click', () => {
      const done = claimBtn.classList.toggle('is-done');
      claimBtn.textContent = done ? '✓ 已存入卡包' : '立即免费领券';
      window.showCopyToast && window.showCopyToast(done ? '已领取 1 元换购券（演示）' : '已取消领取');
    });
  }

  // 4. Real Photo Bubble Selector inside H5
  const formulas = {
    'beach': {
      code: 'FORMULA #01 · 海滩派对',
      score: '气泡指数 96%',
      title: '日落椰林 · 满格柑橘气泡',
      desc: '60% 冰镇芬达 + 25% 海浪节拍 + 15% 好友合拍。解锁果冻橙 TPU 沙滩托特包兑换资格！'
    },
    'music': {
      code: 'FORMULA #02 · 夏日音浪',
      score: '气泡指数 95%',
      title: '耳机漫游 · 碳酸节拍爆裂',
      desc: '55% 炸裂橙味 + 30% 复古晴空歌单 + 15% 碎冰声响。解锁 600ml 吸管冰霸杯兑换资格！'
    },
    'skate': {
      code: 'FORMULA #03 · 街头滑板',
      score: '气泡指数 98%',
      title: '热浪腾空 · 街头高能激爽',
      desc: '65% 强碳酸气泡 + 25% 钴蓝涂鸦能量 + 10% 阳光柠檬。可直接用 160 气泡值兑换双面渔夫帽+冰块扣！'
    },
    'road': {
      code: 'FORMULA #04 · 落日公路',
      score: '气泡指数 93%',
      title: '海岸敞篷 · 琥珀橙光微醺',
      desc: '50% 晚霞柑橘 + 35% 海风公路 + 15% 冰饮冰桶。可直接用 100 气泡值兑换 330ml 限定易拉罐×4！'
    }
  };

  let formulaBonusClaimed = false;
  document.querySelectorAll('[data-bubble]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-bubble');
      const f = formulas[key];
      if (!f) return;
      document.querySelectorAll('[data-bubble]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      set('fCode', f.code);
      set('fScore', f.score);
      set('fTitle', f.title);
      set('fDesc', f.desc);
      if (!formulaBonusClaimed) {
        formulaBonusClaimed = true;
        bubblePoints += 20;
        updatePts();
        window.showCopyToast && window.showCopyToast('完成首次配方调配，奖励 +20 气泡值 🫧');
      }
    });
  });

  // 5. Real Merch Redemption Buttons inside H5 Floor 4 (With Point Balance Validation & Deduction!)
  document.querySelectorAll('.h5p-redeem-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-item') || '限定周边';
      const cost = Number(btn.getAttribute('data-cost') || 100);
      if (btn.classList.contains('is-redeemed')) {
        btn.classList.remove('is-redeemed');
        bubblePoints += cost;
        updatePts();
        btn.textContent = '气泡值兑换';
        window.showCopyToast && window.showCopyToast(`已取消兑换 ${name}，退回 ${cost} 气泡值`);
        return;
      }
      if (bubblePoints < cost) {
        window.showCopyToast && window.showCopyToast(`气泡值不足（需 ${cost}，当前 ${bubblePoints}），请先验码或签到`);
        return;
      }
      bubblePoints -= cost;
      updatePts();
      btn.classList.add('is-redeemed');
      btn.textContent = '✓ 已预约兑换';
      window.showCopyToast && window.showCopyToast(`兑换成功：${name}（已扣 ${cost} 气泡值，7日内顺丰包邮）`);
    });
  });

  // 6. Pop-Up City Pass Toggle
  document.querySelectorAll('.h5p-pass').forEach((btn) => {
    btn.addEventListener('click', () => {
      const booked = btn.classList.toggle('is-booked');
      const em = btn.querySelector('em');
      if (em) em.textContent = booked ? '✓ 已约打卡' : '免费预约';
      const city = btn.querySelector('strong')?.textContent || '快闪站';
      window.showCopyToast && window.showCopyToast(booked ? `已预约 ${city}（演示）` : `已取消 ${city}`);
    });
  });
})();
