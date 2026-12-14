(function () {
  const DEMOS = {
    barber: {
      productLabel: 'אתר למספרה + מערכת תורים',
      businessName: 'מספרת האומן',
      eyebrow: 'מספרת בוטיק לגברים',
      tagline: 'תספורת מדויקת, עיצוב זקן ואווירה טובה — קובעים תור בקליק בלי לחכות על הקו.',
      hours: 'א׳–ה׳ 09:00–20:00 • ו׳ 08:30–14:30 • דיזנגוף 84, תל אביב',
      image: 'assets/demo-barbershop.jpg',
      palette: {
        primary: '#9c4221',
        bg: '#fbf8f4',
        surface: '#ffffff',
        ink: '#1f1d1a',
        soft: '#5c554c',
        radius: '12px'
      },
      services: [
        { name: 'תספורת גברים קלאסית', duration: '30 דקות', price: '₪80' },
        { name: 'תספורת + עיצוב זקן', duration: '45 דקות', price: '₪120' },
        { name: 'תספורת ילדים', duration: '25 דקות', price: '₪65' }
      ],
      slots: ['10:00', '11:30', '14:00', '16:30', '18:00', '19:15'],
      highlights: [
        { title: 'אין צורך להתקשר', desc: 'בוחרים תספורת ושעה פנויה ישר מהנייד.' },
        { title: 'תזכורת לפני התור', desc: 'הלקוח מקבל הודעה מסודרת לפני ההגעה.' },
        { title: 'יומן מעודכן תמיד', desc: 'כל תור שנקבע חוסם את השעה אוטומטית.' }
      ]
    },
    clinic: {
      productLabel: 'אתר לקליניקה + מערכת תורים',
      businessName: 'קליניקת אור',
      eyebrow: 'טיפולי פנים ורפואה משלימה',
      tagline: 'מרחב נקי ושקט לטיפולים מותאמים אישית, עם בחירת שעה נוחה ישירות מהנייד.',
      hours: 'א׳–ה׳ 09:00–19:00 • ו׳ 09:00–13:00 • רחוב השלווה 12, רעננה',
      image: 'assets/demo-clinic.jpg',
      palette: {
        primary: '#275c4d',
        bg: '#f5f8f6',
        surface: '#ffffff',
        ink: '#1c2623',
        soft: '#4d5d58',
        radius: '14px'
      },
      services: [
        { name: 'טיפול פנים מאזן ומרגיע', duration: '60 דקות', price: '₪320' },
        { name: 'דיקור ושחרור מתחים', duration: '50 דקות', price: '₪280' },
        { name: 'פגישת אבחון ראשונה', duration: '30 דקות', price: '₪150' }
      ],
      slots: ['09:30', '11:00', '13:00', '15:30', '17:00', '18:30'],
      highlights: [
        { title: 'שקט בזמן הטיפול', desc: 'לא קוטעים טיפול באמצע כדי לענות לטלפון.' },
        { title: 'הצגת טיפולים ברורה', desc: 'כל מטופל מבין מה כולל הטיפול וכמה זמן הוא אורך.' },
        { title: 'פחות ביטולים ברגע האחרון', desc: 'תזכורת אוטומטית יום לפני המפגש.' }
      ]
    },
    psychologist: {
      productLabel: 'אתר לפסיכולוגים + מערכת תורים',
      businessName: 'מרחב שיח — ד״ר נועה בר',
      eyebrow: 'פסיכולוגית קלינית מומחית',
      tagline: 'מפגשי ליווי וטיפול בקליניקה שקטה או אונליין, עם תיאום דיסקרטי ופשוט.',
      hours: 'א׳–ה׳ 08:30–19:30 • קליניקה פרטית בתל אביב ואונליין',
      image: 'assets/demo-psychologist.jpg',
      palette: {
        primary: '#4f5d75',
        bg: '#f7f7fa',
        surface: '#ffffff',
        ink: '#222631',
        soft: '#555b69',
        radius: '16px'
      },
      services: [
        { name: 'פגישת טיפול אישית', duration: '50 דקות', price: '₪400' },
        { name: 'פגישת ייעוץ זוגית', duration: '60 דקות', price: '₪480' },
        { name: 'מפגש שיח אונליין', duration: '50 דקות', price: '₪380' }
      ],
      slots: ['09:00', '10:30', '12:30', '16:00', '17:30', '19:00'],
      highlights: [
        { title: 'תיאום דיסקרטי ומכבד', desc: 'המטופל קובע פגישה ראשונה בנוחות ובפרטיות.' },
        { title: 'פגישות בקליניקה או בזום', desc: 'אפשרות ברורה לבחור את אופן המפגש מראש.' },
        { title: 'סדר שבועי קבוע', desc: 'שליטה נוחה בשעות הקבלה הפנויות שלך.' }
      ]
    }
  };

  const demoKey = document.body.getAttribute('data-demo') || 'barber';
  const demo = DEMOS[demoKey] || DEMOS.barber;
  const root = document.getElementById('standaloneDemoRoot');

  let selectedServiceIndex = 0;
  let selectedSlotIndex = 0;

  const waHref = window.SEAI.buildWaUrl(`היי שגב, ראיתי את הדוגמה של ${demo.productLabel} ואשמח לפרטים`);
  document.querySelectorAll('.demo-wa-order-link').forEach((link) => {
    link.href = waHref;
  });

  function render() {
    const p = demo.palette;
    const activeService = demo.services[selectedServiceIndex] || demo.services[0];
    const activeSlot = demo.slots[selectedSlotIndex] || demo.slots[0];

    root.innerHTML = `
      <div class="demo-frame">
        <div class="mini-site" style="--ms-primary:${p.primary};--ms-bg:${p.bg};--ms-surface:${p.surface};--ms-ink:${p.ink};--ms-soft:${p.soft};--ms-radius:${p.radius};">
          <div class="mini-site-hero has-bg-photo" style="background-image:url('${demo.image}');">
            <div style="max-width:58ch;">
              <span class="mini-site-badge">${demo.eyebrow}</span>
              <h4>${demo.businessName}</h4>
              <p>${demo.tagline}</p>
              <p style="margin-top:10px;font-size:0.9rem;opacity:0.9;">${demo.hours}</p>
            </div>
          </div>

          <div class="mini-site-body">
            <div class="mini-box">
              <h5>1. בחרו שירות</h5>
              <div class="service-list">
                ${demo.services.map((srv, idx) => `
                  <button type="button" class="service-choice ${idx === selectedServiceIndex ? 'is-selected' : ''}" data-srv-idx="${idx}">
                    <div>
                      <strong>${srv.name}</strong>
                      <small>${srv.duration}</small>
                    </div>
                    <span class="service-price">${srv.price}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="mini-box">
              <h5>2. בחרו שעה וקבעו תור</h5>
              <div class="slots-grid">
                ${demo.slots.map((slot, idx) => `
                  <button type="button" class="slot-btn ${idx === selectedSlotIndex ? 'is-selected' : ''}" data-slot-idx="${idx}">${slot}</button>
                `).join('')}
              </div>

              <form class="mini-form-grid" id="standaloneBookingForm">
                <input type="text" class="mini-input" id="demoClientName" placeholder="השם שלך (לדוגמה: יוסי)" required>
                <input type="tel" class="mini-input" id="demoClientPhone" placeholder="טלפון לתזכורת (לדוגמה: 050-0000000)" required>
                <button type="submit" class="mini-submit-btn">אישור תור: ${activeService.name} בשעה ${activeSlot}</button>
              </form>
              <div id="standaloneConfirmArea"></div>
            </div>
          </div>

          <div style="padding:0 28px 28px;">
            <div class="ikea-extras-row" style="margin-top:0;">
              ${demo.highlights.map((h) => `
                <div class="ikea-extra-card">
                  <strong>${h.title}</strong>
                  <p style="margin:6px 0 0;color:var(--ms-soft);">${h.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-srv-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedServiceIndex = Number(btn.getAttribute('data-srv-idx'));
        render();
      });
    });

    root.querySelectorAll('[data-slot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlotIndex = Number(btn.getAttribute('data-slot-idx'));
        render();
      });
    });

    const form = document.getElementById('standaloneBookingForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const clientName = document.getElementById('demoClientName').value.trim() || 'אורח';
        document.getElementById('standaloneConfirmArea').innerHTML = `
          <div class="booking-confirm-box">
            <strong>מעולה ${window.SEAI.escapeHtml(clientName)}! התור לדוגמה נקבע.</strong><br>
            שירות: ${activeService.name} • שעה: ${activeSlot}. תזכורת נעימה תישלח אוטומטית לפני הפגישה.
          </div>
        `;
      });
    }
  }

  render();
})();
