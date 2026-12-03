{
  const doc = document.documentElement;
  const lang = doc.lang || 'en';
  const T = {
    en: { sending: 'Sending…', fix: n => `Please fix ${n} field${n > 1 ? 's' : ''} marked below.`, preview: 'This preview is not connected to the agency inbox yet. On the live site this request goes straight to the Calderwood office.', sent: 'Your quote request is in. The office will contact you the way you chose.', fail: 'The request did not go through. Please call or text (224) 475-0195.', req: f => `Write your ${f}.`, email: 'Write an email address with an @.', phone: 'Write a phone number with area code.', zip: 'Write a 5-digit ZIP code.', pick: 'Choose at least one type of insurance.', menu: 'Menu', close: 'Close' },
    es: { sending: 'Enviando…', fix: n => `Revise ${n} campo${n > 1 ? 's' : ''} marcado${n > 1 ? 's' : ''} abajo.`, preview: 'Esta vista previa todavía no está conectada al correo de la agencia. En el sitio real la solicitud llega directo a la oficina.', sent: 'Recibimos su solicitud de cotización. La oficina le contactará por el medio que eligió.', fail: 'La solicitud no se envió. Llame o mande texto al (224) 475-0195.', req: f => `Escriba su ${f}.`, email: 'Escriba un correo con @.', phone: 'Escriba un teléfono con código de área.', zip: 'Escriba un código postal de 5 dígitos.', pick: 'Elija al menos un tipo de seguro.', menu: 'Menú', close: 'Cerrar' },
    tr: { sending: 'Gönderiliyor…', fix: n => `Aşağıda işaretli ${n} alanı düzeltin.`, preview: 'Bu önizleme henüz acentenin e-postasına bağlı değil. Canlı sitede talep doğrudan ofise gider.', sent: 'Teklif talebiniz alındı. Ofis seçtiğiniz yoldan size ulaşacak.', fail: 'Talep gönderilemedi. Lütfen (224) 475-0195 numarasını arayın veya mesaj atın.', req: f => `${f} yazın.`, email: 'İçinde @ olan bir e-posta adresi yazın.', phone: 'Alan koduyla birlikte telefon numarası yazın.', zip: '5 haneli ZIP kodu yazın.', pick: 'En az bir sigorta türü seçin.', menu: 'Menü', close: 'Kapat' }
  }[lang] || {};

  // mobile menu
  const toggle = document.querySelector('.nav__toggle');
  const sheet = document.getElementById('sheet');
  if (toggle && sheet) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.textContent = open ? T.menu : T.close;
      sheet.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && sheet.classList.contains('open')) { toggle.click(); toggle.focus(); }
    });
  }

  // dropdown: click toggles for touch and keyboard, Esc closes
  for (const li of document.querySelectorAll('.has-drop')) {
    const b = li.querySelector('button');
    b.addEventListener('click', () => {
      const open = li.classList.toggle('open');
      b.setAttribute('aria-expanded', String(open));
    });
    li.addEventListener('keydown', e => { if (e.key === 'Escape') { li.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); } });
    document.addEventListener('click', e => { if (!li.contains(e.target)) { li.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
  }

  // quote starter → full quote page (keeps choices in sessionStorage)
  const starter = document.querySelector('[data-quote-starter]');
  if (starter) {
    starter.addEventListener('submit', e => {
      e.preventDefault();
      const products = [...starter.querySelectorAll('input[name=product]:checked')].map(i => i.value);
      const zip = starter.querySelector('input[name=zip]')?.value || '';
      try { sessionStorage.setItem('cw-quote', JSON.stringify({ products, zip })); } catch (_) {}
      location.href = starter.getAttribute('action');
    });
  }

  // full quote form
  const form = document.querySelector('[data-quote-form]');
  if (form) {
    try {
      const saved = JSON.parse(sessionStorage.getItem('cw-quote') || 'null');
      if (saved) {
        for (const p of saved.products || []) { const box = form.querySelector(`input[name=product][value="${p}"]`); if (box) box.checked = true; }
        if (saved.zip) form.querySelector('[name=zip]').value = saved.zip;
      }
    } catch (_) {}
    const pre = form.dataset.product;
    if (pre) { const box = form.querySelector(`input[name=product][value="${pre}"]`); if (box) box.checked = true; }

    const status = form.querySelector('[data-form-status]');
    const setErr = (el, msg) => {
      const box = document.getElementById(el.getAttribute('aria-describedby'));
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (box) box.textContent = msg || '';
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const bad = [];
      for (const el of form.querySelectorAll('[data-check]')) {
        const v = el.value.trim(); let msg = '';
        const kind = el.dataset.check;
        if (!v) msg = T.req(el.dataset.name || el.name);
        else if (kind === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) msg = T.email;
        else if (kind === 'phone' && v.replace(/\D/g, '').length < 10) msg = T.phone;
        else if (kind === 'zip' && !/^\d{5}$/.test(v)) msg = T.zip;
        setErr(el, msg); if (msg) bad.push(el);
      }
      const group = form.querySelector('[data-products]');
      const err = document.getElementById('products-error');
      if (group && !form.querySelector('input[name=product]:checked')) { err.textContent = T.pick; bad.unshift(group.querySelector('input')); } else if (err) err.textContent = '';
      if (bad.length) { status.textContent = T.fix(bad.length); bad[0].focus(); return; }
      const endpoint = form.dataset.endpoint; // live site: Web3Forms endpoint goes here
      if (!endpoint) { status.textContent = T.preview; return; }
      status.textContent = T.sending;
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form) });
        if (!res.ok) throw new Error();
        status.textContent = T.sent;
        location.href = form.dataset.thanks || 'thank-you.html';
      } catch (_) { status.textContent = T.fail; }
    });
  }

  // hours: mark today in the office's time zone
  const hours = document.querySelector('dl.hours[data-tz]');
  if (hours) {
    try {
      const day = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: hours.dataset.tz }).format(new Date()).toLowerCase().slice(0, 3);
      for (const dt of hours.querySelectorAll('dt[data-days]')) {
        if (dt.dataset.days.split(',').includes(day)) { dt.style.fontWeight = 500; dt.style.color = '#fff'; dt.nextElementSibling.style.fontWeight = 500; }
      }
    } catch (_) {}
  }
}
{
  // phone bar stays away while the hero's own buttons are on screen
  const bar = document.querySelector('.actionbar');
  const heroBtns = document.querySelector('.hero .btn-row') || document.querySelector('.hero form');
  if (bar && heroBtns && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(([e]) => { if (!bar.contains(document.activeElement)) bar.classList.toggle('away', e.isIntersecting); });
    io.observe(heroBtns);
  }
}
