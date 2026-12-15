(function () {
  const WA_PHONE = '972526115390';
  const COOKIE_KEY = 'seai_cookie_consent_v1';

  window.SEAI = {
    waPhone: WA_PHONE,
    buildWaUrl(message) {
      return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;
    },
    escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }
  };

  // Smart Sticky Header Collapse on Scroll Down / Reveal on Scroll Up
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;
  if (header) {
    window.addEventListener('scroll', () => {
      const currentY = window.scrollY;
      if (currentY > 120 && currentY > lastScrollY) {
        header.classList.add('is-collapsed');
      } else {
        header.classList.remove('is-collapsed');
      }
      lastScrollY = currentY;
    }, { passive: true });
  }

  // Mobile Drawer (3-bar menu on right side)
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerClose = document.getElementById('mobileDrawerClose');

  function setDrawerOpen(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      mobileDrawer.hidden = false;
      requestAnimationFrame(() => mobileDrawer.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!mobileDrawer.classList.contains('is-open')) {
          mobileDrawer.hidden = true;
        }
      }, 340);
    }
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
    if (mobileDrawerClose) {
      mobileDrawerClose.addEventListener('click', () => setDrawerOpen(false));
    }
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Scroll Reveal Animations (.js-animate -> .animated)
  const animateEls = document.querySelectorAll('.js-animate');
  if (animateEls.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

      animateEls.forEach((el) => io.observe(el));
    } else {
      animateEls.forEach((el) => el.classList.add('animated'));
    }
  }

  // Studio Chut Signature FAQ Accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
    });
  });

  // Cookie Consent Banner
  const cookieBanner = document.getElementById('cookieBanner');
  if (cookieBanner) {
    const saveChoice = (choice) => {
      try {
        localStorage.setItem(COOKIE_KEY, choice);
        document.cookie = `seai_cookies=${choice}; path=/; max-age=15552000; SameSite=Lax`;
      } catch (_) {
        // Ignore storage restrictions
      }
      cookieBanner.hidden = true;
    };

    try {
      if (!localStorage.getItem(COOKIE_KEY)) {
        cookieBanner.hidden = false;
      }
    } catch (_) {
      cookieBanner.hidden = false;
    }

    const acceptBtn = document.getElementById('cookieAcceptBtn');
    const necessaryBtn = document.getElementById('cookieNecessaryBtn');
    const openBtn = document.getElementById('openCookieSettings');
    if (acceptBtn) acceptBtn.addEventListener('click', () => saveChoice('all'));
    if (necessaryBtn) necessaryBtn.addEventListener('click', () => saveChoice('necessary'));
    if (openBtn) openBtn.addEventListener('click', () => { cookieBanner.hidden = false; });
  }
})();
