/* =============================================
   BookLumin — Main JavaScript (v2)
   ============================================= */

(function () {
  'use strict';

  /* ────────────────────────────────────────────
     1. NAVBAR
  ──────────────────────────────────────────── */
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  /* ────────────────────────────────────────────
     2. HERO PARTICLES (warm amber/violet for light bg)
  ──────────────────────────────────────────── */
  const particlesContainer = document.getElementById('particles');

  function createParticle() {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = (Math.random() * 4 + 2) + 'px';
    p.style.cssText = `
      left:${Math.random() * 100}%;
      bottom:-10px;
      width:${size};
      height:${size};
      opacity:${Math.random() * 0.4 + 0.15};
      animation-duration:${Math.random() * 9 + 7}s;
      animation-delay:${Math.random() * 4}s;
    `;
    const colours = [
      'rgba(232,130,12,0.55)',
      'rgba(109,40,217,0.35)',
      'rgba(37,99,235,0.3)',
      'rgba(245,158,11,0.4)'
    ];
    p.style.background = colours[Math.floor(Math.random() * colours.length)];
    if (particlesContainer) {
      particlesContainer.appendChild(p);
      setTimeout(() => p.remove(), 15000);
    }
  }

  if (particlesContainer) {
    for (let i = 0; i < 22; i++) setTimeout(createParticle, i * 350);
    setInterval(createParticle, 750);
  }

  /* ────────────────────────────────────────────
     3. SMOOTH SCROLL
  ──────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    });
  });

  /* ────────────────────────────────────────────
     3-B. PRODUCT LINEUP TAB 전환
  ──────────────────────────────────────────── */
  const lineupTabs   = document.querySelectorAll('.lineup-tab');
  const lineupPanels = document.querySelectorAll('.lineup-panel');

  lineupTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      lineupTabs.forEach(t => t.classList.remove('active'));
      lineupPanels.forEach(p => {
        p.classList.remove('active');
        p.style.animation = '';
      });

      tab.classList.add('active');
      const panel = document.getElementById('tab-' + target);
      if (panel) {
        panel.classList.add('active');
        panel.style.animation = 'fadeInUp 0.45s ease both';
      }
    });
  });

  /* ────────────────────────────────────────────
     4. REVEAL ON SCROLL
  ──────────────────────────────────────────── */
  const revealTargets = document.querySelectorAll(
    '.feature-card, .data-badge, .origin-inner, .future-card, ' +
    '.roadmap-card-new, .roadmap-card, .data-step, .faq-item, ' +
    '.bm-card, .diff-strength-card, .lineup-card, .target-block'
  );

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = ((i % 3) * 0.1) + 's';
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ────────────────────────────────────────────
     5. BGM DEMO auto-toggle
  ──────────────────────────────────────────── */
  const bgmItems = document.querySelectorAll('.bgm-item');
  if (bgmItems.length) {
    let idx = 0;
    setInterval(() => {
      bgmItems.forEach(item => item.classList.remove('active'));
      idx = (idx + 1) % bgmItems.length;
      bgmItems[idx].classList.add('active');
    }, 3000);
  }

  /* ────────────────────────────────────────────
     6. FLOATING CARD text cycle
  ──────────────────────────────────────────── */
  const floatingCardSpan = document.querySelector('.floating-card span');
  if (floatingCardSpan) {
    floatingCardSpan.style.transition = 'opacity 0.3s ease';
    const msgs = ['AI 분석 중...', '인물 관계도 생성...', 'BGM 매칭 중...', '손글씨 인식 중...', '지식 맵 업데이트...'];
    let mi = 0;
    setInterval(() => {
      floatingCardSpan.style.opacity = '0';
      setTimeout(() => {
        mi = (mi + 1) % msgs.length;
        floatingCardSpan.textContent = msgs[mi];
        floatingCardSpan.style.opacity = '1';
      }, 300);
    }, 2500);
  }

  /* ────────────────────────────────────────────
     7. HERO TEXT LINE scanning effect
  ──────────────────────────────────────────── */
  const textLines = document.querySelectorAll('.text-line');
  if (textLines.length) {
    let li = 0;
    setInterval(() => {
      textLines.forEach(l => { l.style.background = '#ddd6c4'; l.style.opacity = '0.7'; });
      textLines[li].style.background = 'linear-gradient(90deg,#e8820c,#f97316)';
      textLines[li].style.opacity = '0.9';
      li = (li + 1) % textLines.length;
    }, 650);
  }

  /* ────────────────────────────────────────────
     8. QUEST MAP fog clearing animation
  ──────────────────────────────────────────── */
  const fogTiles = document.querySelectorAll('.map-tile.fog');
  if (fogTiles.length) {
    let fi = 0;
    setInterval(() => {
      const tile = fogTiles[fi % fogTiles.length];
      if (tile) {
        tile.classList.remove('fog');
        tile.classList.add('clear');
        tile.textContent = ['🌿','⚔️','🗡️','🏚️','🌙'][fi % 5];
      }
      fi++;
      if (fi >= fogTiles.length) {
        // Reset after full reveal
        setTimeout(() => {
          document.querySelectorAll('.map-tile.clear:not(.active)').forEach((t, i) => {
            if (i > 2) { t.classList.add('fog'); t.classList.remove('clear'); t.textContent = '?'; }
          });
          fi = 0;
        }, 3000);
      }
    }, 1200);
  }

  /* ────────────────────────────────────────────
     9. CREATOR SKIN item click
  ──────────────────────────────────────────── */
  document.querySelectorAll('.skin-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.skin-item').forEach(s => s.classList.remove('active'));
      item.classList.add('active');
    });
  });

  /* ────────────────────────────────────────────
     10. BUDDY CARD selection
  ──────────────────────────────────────────── */
  document.querySelectorAll('.buddy-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.buddy-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });

  /* ────────────────────────────────────────────
     11. TIMELINE progressive reveal
  ──────────────────────────────────────────── */
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const stepsObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
        stepsObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  timelineSteps.forEach((step, i) => {
    step.style.opacity   = '0';
    step.style.transform = i % 2 === 0 ? 'translateX(-28px)' : 'translateX(28px)';
    step.style.transition = `opacity 0.65s ease ${i * 0.2}s, transform 0.65s ease ${i * 0.2}s`;
    stepsObs.observe(step);
  });

  /* ────────────────────────────────────────────
     12. ACTIVE NAV LINK on scroll
  ──────────────────────────────────────────── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - navbar.offsetHeight - 60) current = sec.id;
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active-nav', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ────────────────────────────────────────────
     13. CTA STATUS CARD — 호버 stagger
  ──────────────────────────────────────────── */
  document.querySelectorAll('.cta-status-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 0.08) + 's';
  });


  /* ────────────────────────────────────────────
     14. COMPARE TABLE row hover
  ──────────────────────────────────────────── */
  document.querySelectorAll('.compare-table tbody tr').forEach(row => {
    row.addEventListener('mouseenter', () => { row.style.background = 'rgba(232,130,12,0.03)'; });
    row.addEventListener('mouseleave', () => { row.style.background = ''; });
  });

  /* ────────────────────────────────────────────
     15. FUTURE CARD stagger entrance
  ──────────────────────────────────────────── */
  const futureCards = document.querySelectorAll('.future-card');
  const futureObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        futureObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  futureCards.forEach((card, i) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(32px)';
    card.style.transition = `opacity 0.7s ease ${i * 0.18}s, transform 0.7s ease ${i * 0.18}s, box-shadow 0.28s ease, border-color 0.28s ease`;
    futureObs.observe(card);
  });

  console.log('📚 BookLumin v3 — 북루민 웹사이트 정상 로드 ✓');

  /* ────────────────────────────────────────────
     19. FOOTER 연도 자동 업데이트
  ──────────────────────────────────────────── */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ────────────────────────────────────────────
     20. RETENTION BAR 스크롤 진입 애니메이션
  ──────────────────────────────────────────── */
  const retentionFills = document.querySelectorAll('.retention-fill');
  if (retentionFills.length) {
    // 초기값 0으로 리셋
    retentionFills.forEach(el => {
      el.dataset.target = el.style.width;
      el.style.width = '0%';
    });

    const retObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          retentionFills.forEach(el => {
            el.style.width = el.dataset.target;
          });
          retObs.disconnect();
        }
      });
    }, { threshold: 0.4 });

    const retSection = document.querySelector('.retention-section');
    if (retSection) retObs.observe(retSection);
  }

  /* ────────────────────────────────────────────
     16. SCROLL PROGRESS BAR
  ──────────────────────────────────────────── */
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop  = window.scrollY;
      const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
      const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct.toFixed(2) + '%';
    }, { passive: true });
  }

  /* ────────────────────────────────────────────
     17. BACK TO TOP BUTTON
  ──────────────────────────────────────────── */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      backToTopBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ────────────────────────────────────────────
     18. FAQ ACCORDION
  ──────────────────────────────────────────── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn    = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // 다른 항목 닫기
      document.querySelectorAll('.faq-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // 현재 항목 토글
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

})();
