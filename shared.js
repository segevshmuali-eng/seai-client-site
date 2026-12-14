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

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Cookie consent banner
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
