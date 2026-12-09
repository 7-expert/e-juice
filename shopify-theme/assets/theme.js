(() => {
  // 1. Age Gate (30-day localStorage)
  const ageGate = document.getElementById('ejh-age-gate');
  if (ageGate) {
    const expiry = localStorage.getItem('ejh_age_verified_until');
    if (expiry && Date.now() < Number(expiry)) {
      ageGate.remove();
    } else {
      ageGate.hidden = false;
      document.body.style.overflow = 'hidden';
      const yesBtn = document.getElementById('ejh-age-yes');
      yesBtn?.addEventListener('click', () => {
        const thirtyDays = 30 * 24 * 60 * 60 * 1000;
        localStorage.setItem('ejh_age_verified_until', String(Date.now() + thirtyDays));
        document.body.style.overflow = '';
        ageGate.remove();
      });
    }
  }

  // 2. Scroll Reveal (280ms, 50ms stagger, once)
  const reveals = document.querySelectorAll('.ejh-reveal');
  if (reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || '0';
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
  }

  // 3. Toast helper + Quick Add
  const toastEl = document.getElementById('ejh-toast');
  const toastText = document.getElementById('ejh-toast-text');
  const cartBubble = document.getElementById('ejh-cart-count');
  let toastTimer;

  function showToast(msg) {
    if (!toastEl || !toastText) return;
    toastText.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3500);
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-quick-add]');
    if (!btn) return;
    e.preventDefault();
    const variantId = btn.getAttribute('data-variant-id');
    const title = btn.getAttribute('data-product-title') || 'Item';
    try {
      const res = await fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: Number(variantId), quantity: 1 })
      });
      if (res.ok && cartBubble) {
        const current = parseInt(cartBubble.textContent || '0', 10);
        cartBubble.textContent = String(current + 1);
      }
    } catch {
      // Fallback for static preview
    }
    showToast(`Added ${title}`);
  });

  // 4. Mega menu 120ms hover intent
  document.querySelectorAll('[data-mega-item]').forEach((item) => {
    let timer;
    item.addEventListener('mouseenter', () => {
      timer = setTimeout(() => item.classList.add('is-open'), 120);
    });
    item.addEventListener('mouseleave', () => {
      clearTimeout(timer);
      item.classList.remove('is-open');
    });
  });

  // 5. Trending Tabs
  document.querySelectorAll('[data-tab-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab-btn');
      document.querySelectorAll('[data-tab-btn]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.querySelectorAll('[data-tab-panel]').forEach((panel) => {
        panel.hidden = panel.getAttribute('data-tab-panel') !== target && target !== 'all';
      });
    });
  });

  // 6. Hero rotating offer chips (5s)
  const chips = document.querySelectorAll('[data-offer-chip]');
  if (chips.length > 1) {
    let idx = 0;
    setInterval(() => {
      chips[idx].classList.remove('is-active');
      idx = (idx + 1) % chips.length;
      chips[idx].classList.add('is-active');
    }, 5000);
  }
})();
