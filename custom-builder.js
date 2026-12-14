(function () {
  const BUILDER_PALETTES = {
    warm: { label: 'חמים וטבעי', primary: '#b8502c', bg: '#fbf7f2', surface: '#ffffff', ink: '#1f1c18', soft: '#5d564d' },
    calm: { label: 'שלוו ורגוע', primary: '#275c4d', bg: '#f4f8f6', surface: '#ffffff', ink: '#1a2521', soft: '#4d5d57' },
    luxury: { label: 'יוקרתי וכהה', primary: '#d49a45', bg: '#181a20', surface: '#23262f', ink: '#f5f4f0', soft: '#c2c4cb' },
    fresh: { label: 'נקי ומודרני', primary: '#2563eb', bg: '#f5f8fc', surface: '#ffffff', ink: '#172033', soft: '#4b5972' },
    rose: { label: 'אלגנטי ורך', primary: '#a3485c', bg: '#fcf6f8', surface: '#ffffff', ink: '#291c20', soft: '#68545a' },
    earth: { label: 'אדמה ועץ', primary: '#6f4e37', bg: '#f7f3ed', surface: '#ffffff', ink: '#241c16', soft: '#625449' },
    sea: { label: 'טורקיז בהיר', primary: '#0f766e', bg: '#f2faf9', surface: '#ffffff', ink: '#132726', soft: '#46615f' },
    mono: { label: 'שחור-לבן קלאסי', primary: '#141414', bg: '#f7f7f7', surface: '#ffffff', ink: '#111111', soft: '#555555' }
  };

  const LAYOUT_LABELS = {
    right: 'טקסט מימין',
    centered: 'ממורכז ונקי',
    banner: 'מודגש וצבעוני'
  };

  const FONT_STYLES = {
    friendly: { label: 'ידידותי ורך', family: "'Assistant', sans-serif", heading: "'Assistant', sans-serif" },
    modern: { label: 'מודרני וחד', family: "'Heebo', sans-serif", heading: "'Heebo', sans-serif" },
    classic: { label: 'מכובד וקלאסי', family: "'Assistant', sans-serif", heading: "'Frank Ruhl Libre', serif" }
  };

  const GALLERY_STYLE_LABELS = {
    classic: 'רשת קלאסית',
    wide: 'תמונה מובילה',
    strip: 'קשתות רכות'
  };

  const GALLERY_SETS = {
    mixed: [
      { img: 'assets/demo-clinic.jpg', caption: 'קבלת פנים נעימה' },
      { img: 'assets/demo-barbershop.jpg', caption: 'עמדות עבודה מעוצבות' },
      { img: 'assets/demo-psychologist.jpg', caption: 'אווירה רגועה ושקטה' }
    ],
    barber: [
      { img: 'assets/demo-barbershop.jpg', caption: 'עמדת תספורת וטיפוח' },
      { img: 'assets/demo-barbershop.jpg', caption: 'עיצוב זקן ומספריים' },
      { img: 'assets/demo-clinic.jpg', caption: 'ניקיון ומוצרי איכות' }
    ],
    clinic: [
      { img: 'assets/demo-clinic.jpg', caption: 'חדר טיפולים מואר' },
      { img: 'assets/demo-psychologist.jpg', caption: 'פינת ישיבה והמתנה' },
      { img: 'assets/demo-clinic.jpg', caption: 'ציוד וטיפוח אישי' }
    ],
    therapy: [
      { img: 'assets/demo-psychologist.jpg', caption: 'מרחב שקט לשיחה' },
      { img: 'assets/demo-clinic.jpg', caption: 'אור טבעי ורוגע' },
      { img: 'assets/demo-psychologist.jpg', caption: 'נוחות ופרטיות מלאה' }
    ]
  };

  const MODULE_LABELS = {
    booking: 'יומן תורים',
    prices: 'מחירון שירותים',
    gallery: 'גלריית תמונות',
    whatsapp: 'כפתור וואטסאפ מהיר',
    reviews: 'המלצות לקוחות',
    faq: 'שאלות נפוצות',
    hours: 'שעות פעילות וכתובת'
  };

  const state = {
    name: 'הסטודיו של דנה',
    tagline: 'טיפולים אישיים באווירה חמה וקביעת תור בקליק',
    palette: 'warm',
    layout: 'right',
    font: 'friendly',
    photo: 'assets/demo-clinic.jpg',
    uploadedBgUrl: null,
    radius: '16px',
    modules: ['booking', 'prices', 'gallery', 'whatsapp'],
    galleryStyle: 'classic',
    galleryTheme: 'mixed',
    selectedSlot: '11:00'
  };

  const previewFrame = document.getElementById('customPreviewFrame');
  const nameInput = document.getElementById('customBizName');
  const taglineInput = document.getElementById('customBizTagline');
  const photoSelect = document.getElementById('customPhotoSelect');
  const bgUploadInput = document.getElementById('customBgUpload');
  const cornerSelect = document.getElementById('customCornerStyle');
  const galleryOptionsGroup = document.getElementById('galleryOptionsGroup');
  const galleryThemeSelect = document.getElementById('galleryThemeSelect');
  const stageWaLink = document.getElementById('builderStageWaLink');
  const footerWaLink = document.getElementById('footerWaCustom');
  const headerWaLink = document.getElementById('headerWaCustom');

  function renderPreview() {
    const p = BUILDER_PALETTES[state.palette] || BUILDER_PALETTES.warm;
    const f = FONT_STYLES[state.font] || FONT_STYLES.friendly;
    const bizName = window.SEAI.escapeHtml(state.name.trim() || 'שם העסק שלך');
    const bizTagline = window.SEAI.escapeHtml(state.tagline.trim() || 'שירות אישי ומקצועי וקביעת תור בקליק');
    const has = (m) => state.modules.includes(m);

    if (galleryOptionsGroup) {
      galleryOptionsGroup.style.opacity = has('gallery') ? '1' : '0.45';
    }

    const chosenNames = state.modules.map((m) => MODULE_LABELS[m]).join(', ') || 'אתר תדמית בסיסי';
    const galleryNote = has('gallery') ? `, סגנון גלריה "${GALLERY_STYLE_LABELS[state.galleryStyle]}"` : '';
    const waMessage = `היי שגב, עיצבתי לעצמי אתר ב״בחר עיצוב משלך״: שם העסק "${state.name}", צבעים "${p.label}", מבנה "${LAYOUT_LABELS[state.layout]}", גופן "${f.label}"${galleryNote}, חלקים שנבחרו: ${chosenNames}. אשמח לשמוע פרטים!`;
    const waHref = window.SEAI.buildWaUrl(waMessage);

    stageWaLink.href = waHref;
    if (footerWaLink) footerWaLink.href = waHref;
    if (headerWaLink) headerWaLink.href = waHref;

    const extrasHtml = [];
    if (has('reviews')) {
      extrasHtml.push(`<div class="ikea-extra-card"><strong>לקוחות מספרים</strong><p style="margin:6px 0 0;color:var(--ms-soft);">״שירות מעולה וקביעת תור תוך דקה, כיף להגיע!״</p></div>`);
    }
    if (has('faq')) {
      extrasHtml.push(`<div class="ikea-extra-card"><strong>שאלות נפוצות</strong><p style="margin:6px 0 0;color:var(--ms-soft);">אפשר לבטל או להזיז תור? כן, בלחיצת כפתור.</p></div>`);
    }
    if (has('whatsapp')) {
      extrasHtml.push(`<div class="ikea-extra-card"><strong>וואטסאפ ישיר ללקוח</strong><p style="margin:6px 0 0;color:var(--ms-soft);">כפתור פניה מהיר ישירות לנייד של העסק.</p></div>`);
    }
    if (has('hours')) {
      extrasHtml.push(`<div class="ikea-extra-card"><strong>שעות וכתובת</strong><p style="margin:6px 0 0;color:var(--ms-soft);">א׳–ה׳ 09:00–19:00 • רחוב הדוגמה 14</p></div>`);
    }

    const bgImageSrc = state.uploadedBgUrl || (state.photo !== 'none' ? state.photo : '');
    const heroClasses = ['mini-site-hero'];
    if (bgImageSrc) heroClasses.push('has-bg-photo');
    if (state.layout === 'centered') heroClasses.push('layout-centered');
    if (state.layout === 'banner') heroClasses.push('layout-banner');

    const heroInlineStyle = bgImageSrc
      ? `background-image:url('${bgImageSrc}');`
      : 'grid-template-columns:1fr;';

    const galleryItems = GALLERY_SETS[state.galleryTheme] || GALLERY_SETS.mixed;
    const galleryHtml = has('gallery') ? `
      <div class="mini-gallery-section">
        <div class="mini-gallery-box">
          <h5 style="font-family:${f.heading};">גלריה מהעסק שלנו</h5>
          <div class="mini-gallery-grid style-${state.galleryStyle}">
            ${galleryItems.map((item) => `
              <div class="mini-gal-item">
                <img src="${item.img}" alt="${item.caption}">
                <div class="mini-gal-caption">${item.caption}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    ` : '';

    previewFrame.innerHTML = `
      <div class="mini-site" style="--ms-primary:${p.primary};--ms-bg:${p.bg};--ms-surface:${p.surface};--ms-ink:${p.ink};--ms-soft:${p.soft};--ms-radius:${state.radius};font-family:${f.family};">
        <div class="${heroClasses.join(' ')}" style="${heroInlineStyle}">
          <div style="max-width:54ch;${state.layout === 'centered' ? 'margin:0 auto;' : ''}">
            <span class="mini-site-badge">התצוגה שלך • ${p.label} • ${f.label}</span>
            <h4 style="font-family:${f.heading};">${bizName}</h4>
            <p>${bizTagline}</p>
          </div>
        </div>

        <div class="mini-site-body" style="grid-template-columns:${has('prices') && has('booking') ? '1fr 1fr' : '1fr'};">
          ${has('prices') ? `
            <div class="mini-box">
              <h5 style="font-family:${f.heading};">השירותים והמחירים שלך</h5>
              <div class="service-list">
                <div class="service-choice is-selected">
                  <div><strong>שירות דגל ראשי</strong><small>45 דקות</small></div>
                  <span class="service-price">₪180</span>
                </div>
                <div class="service-choice">
                  <div><strong>שירות משלים מותאם</strong><small>60 דקות</small></div>
                  <span class="service-price">₪260</span>
                </div>
              </div>
            </div>
          ` : ''}

          ${has('booking') ? `
            <div class="mini-box">
              <h5 style="font-family:${f.heading};">יומן תורים באתר שלך</h5>
              <div class="slots-grid">
                ${['09:30', '11:00', '14:30', '17:00'].map((slot) => `
                  <button type="button" class="slot-btn ${state.selectedSlot === slot ? 'is-selected' : ''}" data-custom-slot="${slot}">${slot}</button>
                `).join('')}
              </div>
              <button type="button" class="mini-submit-btn" id="customDemoBookBtn">קביעת תור לשעה ${state.selectedSlot}</button>
              <div id="customDemoFeedback"></div>
            </div>
          ` : ''}
        </div>

        ${galleryHtml}
        ${extrasHtml.length ? `<div style="padding:0 28px 26px;"><div class="ikea-extras-row">${extrasHtml.join('')}</div></div>` : ''}
      </div>
    `;

    previewFrame.querySelectorAll('[data-custom-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSlot = btn.getAttribute('data-custom-slot');
        renderPreview();
      });
    });

    const bookBtn = document.getElementById('customDemoBookBtn');
    if (bookBtn) {
      bookBtn.addEventListener('click', () => {
        const fb = document.getElementById('customDemoFeedback');
        if (fb) {
          fb.innerHTML = `<div class="booking-confirm-box">כך הלקוח שלך יראה אישור מיידי לתור בשעה ${state.selectedSlot}!</div>`;
        }
      });
    }
  }

  nameInput.addEventListener('input', (e) => {
    state.name = e.target.value;
    renderPreview();
  });

  taglineInput.addEventListener('input', (e) => {
    state.tagline = e.target.value;
    renderPreview();
  });

  photoSelect.addEventListener('change', (e) => {
    state.uploadedBgUrl = null;
    state.photo = e.target.value;
    if (bgUploadInput) bgUploadInput.value = '';
    renderPreview();
  });

  if (bgUploadInput) {
    bgUploadInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.uploadedBgUrl = ev.target.result;
        renderPreview();
      };
      reader.readAsDataURL(file);
    });
  }

  cornerSelect.addEventListener('change', (e) => {
    state.radius = e.target.value;
    renderPreview();
  });

  galleryThemeSelect.addEventListener('change', (e) => {
    state.galleryTheme = e.target.value;
    renderPreview();
  });

  document.querySelectorAll('#paletteGrid .palette-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#paletteGrid .palette-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.palette = btn.getAttribute('data-palette');
      renderPreview();
    });
  });

  document.querySelectorAll('#layoutStyleGrid .style-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#layoutStyleGrid .style-pill-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.layout = btn.getAttribute('data-layout');
      renderPreview();
    });
  });

  document.querySelectorAll('#fontStyleGrid .style-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#fontStyleGrid .style-pill-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.font = btn.getAttribute('data-font');
      renderPreview();
    });
  });

  document.querySelectorAll('#galleryStyleGrid .style-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#galleryStyleGrid .style-pill-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.galleryStyle = btn.getAttribute('data-gstyle');
      renderPreview();
    });
  });

  document.querySelectorAll('.furniture-toggle').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      state.modules = Array.from(document.querySelectorAll('.furniture-toggle:checked')).map((c) => c.value);
      renderPreview();
    });
  });

  document.querySelectorAll('[data-device]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-device]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      previewFrame.classList.toggle('is-mobile', btn.getAttribute('data-device') === 'mobile');
    });
  });

  renderPreview();
})();
