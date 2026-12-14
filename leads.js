(function () {
  const leadsData = [
    { id: 1, name: 'דניאל כהן', source: 'פייסבוק', need: 'התעניין בקביעת תור לשישי', status: 'pending' },
    { id: 2, name: 'נועה שמש', source: 'טופס באתר', need: 'שאלה לגבי עלות טיפול ראשון', status: 'done' }
  ];

  const leadsSimList = document.getElementById('leadsSimList');
  const autoReplyPreview = document.getElementById('autoReplyPreview');

  function renderLeadsList(highlightId = null) {
    leadsSimList.innerHTML = leadsData.map((lead) => `
      <div class="lead-row ${lead.id === highlightId ? 'is-new' : ''}">
        <div class="lead-meta">
          <strong>${window.SEAI.escapeHtml(lead.name)} • ${window.SEAI.escapeHtml(lead.source)}</strong>
          <span>${window.SEAI.escapeHtml(lead.need)}</span>
        </div>
        <button type="button" class="lead-status-btn ${lead.status}" data-lead-id="${lead.id}">
          ${lead.status === 'pending' ? 'מחכה לחזרה' : 'טופל ✓'}
        </button>
      </div>
    `).join('');

    leadsSimList.querySelectorAll('[data-lead-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-lead-id'));
        const item = leadsData.find((l) => l.id === id);
        if (item) {
          item.status = item.status === 'pending' ? 'done' : 'pending';
          renderLeadsList();
        }
      });
    });
  }

  document.querySelectorAll('.sim-lead-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-name');
      const source = btn.getAttribute('data-source');
      const need = btn.getAttribute('data-need');
      const newId = Date.now();
      leadsData.unshift({ id: newId, name, source, need, status: 'pending' });
      if (leadsData.length > 4) leadsData.pop();
      renderLeadsList(newId);
      autoReplyPreview.textContent = `היי ${name}, תודה שפנית אלינו דרך ${source}! קיבלנו את הפנייה שלך ונחזור אליך תוך זמן קצר.`;
    });
  });

  renderLeadsList();
})();
