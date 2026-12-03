import { SITE, OFFICE, REVIEWS, PRODUCTS, TOWNS, ICON, IMG, CLIENT } from './data.mjs';

export const photo = (k, eager = true) => { const i = IMG[k]; return `<figure class="photo"><img src="${i.src}" alt="${esc(i.alt)}" width="1600" height="1200" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></figure>`; };

const BUILD = Date.now().toString(36);
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- chrome strings ---------- */
export const UI = {
  en: {
    skip: 'Skip to content', home: 'Home', quote: 'Get a quote', call: 'Call', text: 'Text', email: 'Email us', emailQuote: 'Email a quote request', emailSubject: 'Quote request', emailH: 'Email', menu: 'Menu',
    nav: [['Insurance', '/insurance'], ['Areas', '/areas'], ['Reviews', '/reviews'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']],
    dropNote: 'Not sure what you need? Call or text the office and we will sort it out with you.',
    closeH: 'Talk to the office on Lake Street',
    closeP: 'Call, text or send the quote form. We work in English, Spanish and Turkish, in the office or by phone and Zoom.',
    visitH: 'Office', hoursH: 'Hours', reachH: 'Phone and text',
    days: [['Monday to Thursday', '8:30 AM – 5:30 PM', 'mon,tue,wed,thu'], ['Friday', '8:30 AM – 5:00 PM', 'fri'], ['Saturday and Sunday', 'By appointment', 'sat,sun']],
    directions: 'Get directions', linksH: 'Insurance', areasH: 'Areas and company',
    legal: ['Licensed in Illinois and Wisconsin', 'Privacy policy'], langName: 'English',
  },
  es: {
    skip: 'Ir al contenido', home: 'Inicio', quote: 'Pida una cotización', call: 'Llamar', text: 'Texto', email: 'Escríbanos por email', emailQuote: 'Pida su cotización por email', emailSubject: 'Solicitud de cotización', emailH: 'Email', menu: 'Menú',
    nav: [['Auto', '/es/seguro-de-auto-mundelein'], ['Casa', '/es/seguro-de-casa'], ['Inquilinos', '/es/seguro-de-inquilinos'], ['Guía', '/es/blog/requisitos-seguro-de-auto-illinois']],
    closeH: 'Hable con la oficina de Lake Street',
    closeP: 'Llame, mande un texto o llene el formulario. Le atendemos en español, en la oficina o por teléfono y Zoom.',
    visitH: 'Oficina', hoursH: 'Horario', reachH: 'Teléfono y texto',
    days: [['Lunes a jueves', '8:30 AM – 5:30 PM', 'mon,tue,wed,thu'], ['Viernes', '8:30 AM – 5:00 PM', 'fri'], ['Sábado y domingo', 'Con cita', 'sat,sun']],
    directions: 'Ver cómo llegar', linksH: 'Seguros en español', areasH: 'English site',
    legal: ['Con licencia en Illinois y Wisconsin', 'Política de privacidad'], langName: 'Español',
  },
  tr: {
    skip: 'İçeriğe geç', home: 'Ana sayfa', quote: 'Teklif alın', call: 'Arayın', text: 'Mesaj', email: 'E-posta gönderin', emailQuote: 'E-posta ile teklif isteyin', emailSubject: 'Sigorta teklifi talebi', emailH: 'E-posta', menu: 'Menü',
    nav: [['Sigortalar', '/tr#sigortalar'], ['Nasıl çalışıyoruz', '/tr#nasil'], ['Sorular', '/tr#sorular'], ['Ofis', '/tr#ofis']],
    closeH: 'Lake Street’teki ofisle konuşun',
    closeP: 'Arayın, mesaj atın ya da teklif formunu doldurun. Türkçe hizmet ofiste, telefonda ve Zoom’da.',
    visitH: 'Ofis', hoursH: 'Çalışma saatleri', reachH: 'Telefon ve mesaj',
    days: [['Pazartesi – Perşembe', '8:30 – 17:30', 'mon,tue,wed,thu'], ['Cuma', '8:30 – 17:00', 'fri'], ['Cumartesi ve Pazar', 'Randevuyla', 'sat,sun']],
    directions: 'Yol tarifi alın', linksH: 'Türkçe sayfalar', areasH: 'English site',
    legal: ['Illinois ve Wisconsin’de lisanslı', 'Gizlilik politikası'], langName: 'Türkçe',
  },
};
const QUOTE_PATH = { en: '/get-a-quote', es: '/es/cotizacion', tr: '/tr/teklif' };
const LANG_HOME = { en: '/', es: '/es', tr: '/tr' };

/* ---------- small components ---------- */
export const btn = (label, href, kind = 'primary', arrow = false) => `<a class="btn btn--${kind}" href="${href}">${esc(label)}${arrow ? ICON.arrow : ''}</a>`;
export const quoteBtn = (lang = 'en', label) => btn(label || UI[lang].quote, QUOTE_PATH[lang], 'primary', true);
export const emailBtn = (lang = 'en', kind = 'secondary', quote = false) => `<a class="btn btn--${kind}" href="mailto:${OFFICE.email}${quote ? '?subject=' + encodeURIComponent(UI[lang].emailSubject) : ''}">${quote ? UI[lang].emailQuote : UI[lang].email}</a>`;
export const callBtn = (lang = 'en', kind = 'secondary') => `<a class="btn btn--${kind}" href="tel:${OFFICE.tel}">${UI[lang].call} ${OFFICE.phone}</a>`;

export function crumbs(items) {
  // items: [[label, path], ...] last is current
  return `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([l, p], i) => i < items.length - 1 ? `<a href="${p}">${esc(l)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(l)}</span>`).join('')}</nav>`;
}

export function hero({ crumbs: cr = '', h1, lead, buttons = '', facts = [], picture = '', wide = false }) {
  return `<section class="hero"><div class="wrap"><div class="split${wide ? ' split--wide' : ''}">
  <div data-enter>${cr}<h1>${h1}</h1><p class="lead">${lead}</p>${buttons ? `<div class="btn-row">${buttons}</div>` : ''}${facts.length ? `<ul class="facts">${facts.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}</div>
  <div data-enter>${picture}</div></div></div></section>`;
}

export const AGENTS = ['agent05', 'agent02', 'agent01', 'agent03', 'agent04', 'agent06'];
// names in the same left-to-right order as AGENTS, as given by the agency
export const AGENT_NAMES = ['Seyda Calderwood', 'Casey Calderwood', 'Alondra Juarez', 'Bianca Vargas', 'Adriana Alonzo', 'Heather M. Johnston'];
export const teamWall = (lang = 'en', cls = 'teamwall') => {
  const alt = { en: 'Calderwood Insurance team member', es: 'Miembro del equipo de Calderwood Insurance', tr: 'Calderwood Insurance ekibinden' }[lang];
  if (cls === 'teamgrid') return `<div class="teamgrid">${AGENTS.map((f, i) => { const name = i === 0 && lang === 'tr' ? 'Şeyda Calderwood' : AGENT_NAMES[i]; return `<figure class="tm"><div class="tw"><img src="/assets/team/${f}.webp" alt="${name}" width="640" height="800" loading="lazy"></div><figcaption>${name}</figcaption></figure>`; }).join('')}</div>`;
  return `<div class="${cls}">${AGENTS.map((f, i) => `<figure class="tw"><img src="/assets/team/${f}.webp" alt="${alt}" width="640" height="800"${i < 3 ? ' fetchpriority="high"' : ' loading="lazy"'}></figure>`).join('')}</div>`;
};

export function treeHero({ h1, lead, buttons = '', facts = [], picture = '', lang = 'en' }) {
  return `<section class="hero hero--team"><div class="wrap"><div class="split">
  <div class="hero__text" data-enter><h1>${h1}</h1><p class="lead">${lead}</p>${buttons ? `<div class="btn-row">${buttons}</div>` : ''}${facts.length ? `<ul class="facts">${facts.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}</div>
  <div data-enter>${teamWall(lang)}</div></div></div></section>
  ${picture ? `<section class="section section--alt" id="quote-start"><div class="wrap"><div class="split"><div><h2>${({ en: 'Prices for your car, home or apartment', es: 'Precios para su auto, casa o apartamento', tr: 'Aracınız, eviniz veya daireniz için fiyat' })[picture.lang]}</h2><p class="lead" style="margin-top:24px">${({ en: 'Pick what you want covered and your ZIP code. A licensed agent from the Mundelein office calls or texts you back with prices.', es: 'Elija qué quiere asegurar y su código postal. Un agente con licencia de la oficina de Mundelein le llama o le manda texto con precios.', tr: 'Neyi sigortalatmak istediğinizi ve ZIP kodunuzu seçin. Mundelein ofisinden lisanslı bir acente sizi arar ya da fiyatlarla mesaj atar.' })[picture.lang]}</p></div><div>${picture.html}</div></div></div></section>` : ''}`;
}

export const section = ({ id = '', alt = false, navy = false, head = '', intro = '', body = '' }) =>
  `<section class="section${alt ? ' section--alt' : ''}${navy ? ' section--navy' : ''}"${id ? ` id="${id}"` : ''}><div class="wrap">${head ? `<div class="section-head"><h2>${head}</h2>${intro ? `<p class="muted">${intro}</p>` : '<span></span>'}</div>` : ''}${body}</div></section>`;

export const ratingFact = (lang = 'en') => ({
  en: `<span class="stars" aria-hidden="true">★★★★★</span> ${OFFICE.rating} on Google, ${OFFICE.reviewCount} reviews`,
  es: `<span class="stars" aria-hidden="true">★★★★★</span> ${OFFICE.rating} en Google, ${OFFICE.reviewCount} reseñas`,
  tr: `<span class="stars" aria-hidden="true">★★★★★</span> Google’da ${OFFICE.rating}, ${OFFICE.reviewCount} yorum`,
}[lang]);

export function quoteStarter(lang = 'en', opts = {}) {
  const L = {
    en: { h: 'Start a quote in 30 seconds', p: 'Pick what you want covered. We call or text you back with prices.', legend: 'What do you want to insure?', zip: 'ZIP code', go: 'Continue', note: 'English, Español or Türkçe. Licensed in Illinois and Wisconsin.' },
    es: { h: 'Empiece su cotización', p: 'Elija lo que quiere asegurar. Le llamamos o le mandamos texto con precios.', legend: '¿Qué quiere asegurar?', zip: 'Código postal (ZIP)', go: 'Continuar', note: 'Atención en español. Licencia en Illinois y Wisconsin.' },
    tr: { h: 'Teklife 30 saniyede başlayın', p: 'Neyi sigortalatmak istediğinizi seçin. Fiyatlarla sizi arar ya da mesaj atarız.', legend: 'Neyi sigortalatmak istiyorsunuz?', zip: 'ZIP kodu', go: 'Devam edin', note: 'Türkçe hizmet. Illinois ve Wisconsin’de lisanslı.' },
  }[lang];
  const choices = opts.choices || { en: [['auto', 'Car'], ['home', 'Home'], ['renters', 'Renters'], ['condo', 'Condo'], ['life', 'Life'], ['business', 'Business']], es: [['auto', 'Auto'], ['home', 'Casa'], ['renters', 'Inquilinos'], ['life', 'Vida'], ['business', 'Negocio']], tr: [['auto', 'Araç'], ['home', 'Ev'], ['renters', 'Kiracı'], ['life', 'Hayat'], ['business', 'İş yeri']] }[lang];
  const pre = opts.pre || [];
  return `<form class="qcard" data-quote-starter action="${QUOTE_PATH[lang]}" aria-labelledby="qs-h">
  <h2 id="qs-h">${L.h}</h2><p>${L.p}</p>
  <fieldset class="chips"><legend>${L.legend}</legend>${choices.map(([v, l]) => `<label class="chip"><input type="checkbox" name="product" value="${v}"${pre.includes(v) ? ' checked' : ''}><span>${l}</span></label>`).join('')}</fieldset>
  <div class="qcard__row"><div class="field" style="margin:0"><label for="qs-zip">${L.zip}</label><input id="qs-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5"></div><button class="btn btn--primary" type="submit">${L.go}${ICON.arrow}</button></div>
  <p class="qcard__note">${L.note}</p></form>`;
}

export function productCards(ids, lang = 'en') {
  const list = ids ? PRODUCTS.filter(p => ids.includes(p.id)) : PRODUCTS;
  return `<div class="plist">${list.map(p => `<a class="pcard" href="${p.path}"><span class="icon">${ICON[p.id]}</span><h3>${p.name}</h3><p>${p.short}</p><span class="go">See ${p.name.toLowerCase()}${ICON.arrow.replace('<svg', '<svg width="16" height="16"')}</span></a>`).join('')}</div>`;
}

export function reviewCards(keys) {
  return `<div class="reviews">${keys.map(k => { const r = REVIEWS[k]; return `<figure class="review"><blockquote>“${esc(r.text)}”</blockquote><figcaption><span class="avatar" aria-hidden="true">${r.name[0]}</span><span><cite>${r.name}</cite><small>Google review, worked with ${r.staff}</small></span></figcaption></figure>`; }).join('')}</div>`;
}

export function faq(items) {
  return `<div class="faq">${items.map(([q, a]) => `<article><h3>${q}</h3><p>${a}</p></article>`).join('')}</div>`;
}
export const faqSchema = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

export function lawCard(lang = 'en') {
  const L = {
    en: { k: 'Illinois minimum auto liability', bi: 'Bodily injury', bi2: '$25,000 per person, $50,000 per accident', pd: 'Property damage', pd2: '$20,000 per accident', um: 'Uninsured motorist', um2: 'Required, at the same limits as your bodily injury liability', note: 'The minimum keeps you legal. One serious crash can cost more than $20,000 in property damage alone, so most of our clients carry higher limits.' },
    es: { k: 'Mínimo de responsabilidad en Illinois', bi: 'Lesiones corporales', bi2: '$25,000 por persona, $50,000 por accidente', pd: 'Daños a la propiedad', pd2: '$20,000 por accidente', um: 'Conductor sin seguro', um2: 'Obligatorio, con los mismos límites que su responsabilidad por lesiones', note: 'El mínimo le mantiene legal. Un choque serio puede costar más de $20,000 solo en daños, por eso conviene revisar límites más altos.' },
    tr: { k: 'Illinois zorunlu araç sigortası', bi: 'Bedeni zarar', bi2: 'Kişi başı $25.000, kaza başı $50.000', pd: 'Maddi zarar', pd2: 'Kaza başı $20.000', um: 'Sigortasız sürücü', um2: 'Zorunlu, bedeni zarar limitinizle aynı tutarda', note: 'Asgari teminat sizi yasal kılar. Ciddi bir kazada sadece maddi hasar $20.000’ı geçebilir; daha yüksek limitleri birlikte konuşalım.' },
  }[lang];
  return `<div class="lawcard" role="group" aria-label="${L.k}"><span class="label" style="color:#D3DEEE">${L.k}</span><div class="big">25/50/20</div><dl><dt>${L.bi}</dt><dd>${L.bi2}</dd><dt>${L.pd}</dt><dd>${L.pd2}</dd><dt>${L.um}</dt><dd>${L.um2}</dd></dl><p>${L.note}</p></div>`;
}

export function steps(lang = 'en', product = 'policy') {
  const L = {
    en: [['Call, text or send the form', 'Tell us what you drive, own or rent. Five minutes on the phone is usually enough.'], ['We go through coverage with you', `We explain each part of the ${product}, the limits and the deductible, and show you more than one option.`], ['You choose and you are covered', 'Sign in the office, by email or over Zoom. Claims can be started with us in the office, too.']],
    es: [['Llame, mande texto o llene el formulario', 'Díganos qué maneja, qué tiene o qué renta. Unos minutos por teléfono suelen bastar.'], ['Revisamos la cobertura con usted', 'Le explicamos cada parte de la póliza, los límites y el deducible, con más de una opción.'], ['Usted elige y queda asegurado', 'Firme en la oficina, por correo o por Zoom. También puede reportar un reclamo con nosotros.']],
    tr: [['Arayın, mesaj atın ya da formu gönderin', 'Ne kullandığınızı, neye sahip olduğunuzu ya da ne kiraladığınızı anlatın. Telefonda birkaç dakika genelde yeter.'], ['Teminatları birlikte gözden geçiririz', 'Poliçenin her kısmını, limitleri ve muafiyeti Türkçe anlatır, birden fazla seçenek gösteririz.'], ['Siz seçersiniz, sigortanız başlar', 'Ofiste, e-postayla ya da Zoom’da imzalayın. Hasar bildirimini de bizimle ofiste başlatabilirsiniz.']],
  }[lang];
  return `<ol class="steps">${L.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
}

export function areasMap() {
  const towns = [['Mundelein', 230, 190, true, '/insurance'], ['Libertyville', 362, 176, false, '/home-insurance-libertyville'], ['Vernon Hills', 352, 262, false, '/auto-insurance-vernon-hills'], ['Grayslake', 262, 70, false, '/auto-insurance-grayslake'], ['Lake Zurich', 150, 278, false, '/home-insurance-lake-zurich'], ['Gurnee', 430, 52, false, '/areas']];
  return `<div class="amap"><svg viewBox="0 0 520 340" role="img" aria-label="Towns around the Mundelein office: Libertyville to the east, Vernon Hills to the southeast, Grayslake to the north, Lake Zurich to the southwest, Gurnee to the northeast">
  <rect x="0" y="0" width="520" height="340" rx="14" fill="#F7F2EA"/>
  <path d="M30 190 C140 182 300 186 500 176" stroke="#E4D9C8" stroke-width="10" fill="none"/>
  <path d="M232 20 C230 120 234 220 228 330" stroke="#E4D9C8" stroke-width="10" fill="none"/>
  <text x="488" y="166" font-size="12" fill="#6B7586" text-anchor="end">Route 176</text><text x="242" y="34" font-size="12" fill="#6B7586">Lake St / Route 45</text>
  ${towns.filter(t => !t[3]).map(([n, x, y]) => `<line x1="230" y1="190" x2="${x}" y2="${y}" stroke="#1B3357" stroke-opacity=".25" stroke-dasharray="4 5"/>`).join('')}
  ${towns.map(([n, x, y, main, href]) => `<a href="${href}"><circle class="hit" cx="${x}" cy="${y}" r="24"/><circle cx="${x}" cy="${y}" r="${main ? 13 : 8}" fill="${main ? '#AB8C35' : '#1B3357'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y - (main ? 22 : 16)}" font-size="${main ? 17 : 15}" font-weight="500" text-anchor="middle">${n}</text></a>`).join('')}
  <text x="230" y="226" font-size="12" text-anchor="middle" fill="#4F5B6E">Our office, 529 N Lake St</text>
  </svg></div>`;
}

export function townLinks() {
  return `<div class="towns">${TOWNS.map(t => `<a class="town" href="${t.path}"><strong>${t.kind}, ${t.town}</strong><span aria-hidden="true">→</span></a>`).join('')}</div>`;
}

/* ---------- schema ---------- */
export const orgSchema = () => ({
  '@context': 'https://schema.org', '@type': 'InsuranceAgency', '@id': SITE + '/#agency',
  name: OFFICE.name, url: SITE + '/', telephone: OFFICE.phone, email: OFFICE.email, image: SITE + '/logo.png',
  address: { '@type': 'PostalAddress', streetAddress: OFFICE.street, addressLocality: OFFICE.city, addressRegion: OFFICE.region, postalCode: OFFICE.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: OFFICE.lat, longitude: OFFICE.lng },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=529+N+Lake+St+Mundelein+IL+60060',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:30', closes: '17:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '08:30', closes: '17:00' }],
  knowsLanguage: ['en', 'es', 'tr'],
  areaServed: ['Mundelein, IL', 'Libertyville, IL', 'Vernon Hills, IL', 'Grayslake, IL', 'Lake Zurich, IL', 'Gurnee, IL', 'Lake County, IL', 'Chicago, IL', 'Illinois', 'Wisconsin'],
  founder: [{ '@type': 'Person', name: 'Seyda Calderwood' }, { '@type': 'Person', name: 'Casey Calderwood' }],
  sameAs: [OFFICE.facebook, OFFICE.instagram, OFFICE.allstate],
});
export const crumbSchema = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + (p === '/' ? '/' : p) })) });

/* ---------- layout ---------- */
function header(page) {
  const L = UI[page.lang];
  const langLinks = ['en', 'es', 'tr'].map(l => `<a href="${(page.alt && page.alt[l]) || LANG_HOME[l]}" lang="${l}" hreflang="${l}"${l === page.lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('');
  const isEn = page.lang === 'en';
  const drop = `<li class="has-drop"><button type="button" aria-expanded="false" aria-haspopup="true">${L.nav[0][0]}</button><div class="drop">${PRODUCTS.map(p => `<a href="${p.path}">${p.name}</a>`).join('')}<p>${L.dropNote} <a href="tel:${OFFICE.tel}" style="display:inline;padding:0;min-height:0">${OFFICE.phone}</a></p></div></li>`;
  const items = isEn ? drop + L.nav.slice(1).map(([l, p]) => `<li><a href="${p}"${page.section === p ? ' aria-current="page"' : ''}>${l}</a></li>`).join('') : L.nav.map(([l, p]) => `<li><a href="${p}"${page.path === p ? ' aria-current="page"' : ''}>${l}</a></li>`).join('');
  const sheetLinks = isEn
    ? `<h3>Insurance</h3>${PRODUCTS.map(p => `<a href="${p.path}">${p.name}</a>`).join('')}<h3>Calderwood</h3>${L.nav.slice(1).map(([l, p]) => `<a href="${p}">${l}</a>`).join('')}`
    : L.nav.map(([l, p]) => `<a href="${p}">${l}</a>`).join('');
  return `<header class="nav"><div class="wrap"><a class="skip-link" href="#top">${L.skip}</a>
  <a class="brand" href="${LANG_HOME[page.lang]}" aria-label="Calderwood Insurance Agency, ${L.home}"><img src="${CLIENT.logo}" alt="Calderwood Insurance Agency" width="229" height="30"></a>
  <ul class="nav__links">${items}<li class="lang" aria-label="Language">${langLinks}</li></ul>
  <a class="nav__tel" href="tel:${OFFICE.tel}">${OFFICE.phone}</a>
  <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="sheet">${L.menu}</button>
  ${btn(L.quote, QUOTE_PATH[page.lang])}
  </div></header>
  <div class="sheet" id="sheet">${sheetLinks}<div class="lang" aria-label="Language">${langLinks}</div><a href="tel:${OFFICE.tel}">${L.call} ${OFFICE.phone}</a></div>`;
}

function mapSection(page) {
  const L = UI[page.lang];
  const T = { en: ['Visit the office', 'Lake Street (Route 45) in Mundelein. Stop by during office hours or call ahead to set a time.', 'Map of the Calderwood Insurance office'], es: ['Visite la oficina', 'En Lake Street (Ruta 45), Mundelein. Pase en horario de oficina o llame antes para fijar una hora.', 'Mapa de la oficina de Calderwood Insurance'], tr: ['Ofisi ziyaret edin', 'Mundelein’de Lake Street (Route 45) üzerinde. Çalışma saatlerinde uğrayın ya da önceden arayıp saat belirleyin.', 'Calderwood Insurance ofisinin haritası'] }[page.lang];
  return `<section class="mapsec" aria-labelledby="map-h"><div class="map" data-map data-lat="${OFFICE.lat}" data-lng="${OFFICE.lng}" data-label="Calderwood Insurance Agency">
  <div class="map__canvas" role="region" aria-label="${T[2]}"></div><img class="map__mark" src="/assets/brand/profil_bg_renkli.svg" alt="" hidden>
  <div class="wrap map__wrap"><div class="map__card"><span class="label">${T[0]}</span><h2 id="map-h">${OFFICE.street}<br>${OFFICE.city}, ${OFFICE.region} ${OFFICE.zip}</h2><p class="muted">${T[1]}</p>
  <dl class="mhours">${L.days.map(([d, h]) => `<dt>${d}</dt><dd>${h}</dd>`).join('')}</dl>
  <div class="btn-row">${btn(L.directions, OFFICE.maps, 'primary', true)}<a class="btn btn--secondary" href="tel:${OFFICE.tel}">${L.call} ${OFFICE.phone}</a></div></div></div></div></section>`;
}

function footer(page) {
  const L = UI[page.lang];
  const isEn = page.lang === 'en';
  const colA = isEn ? PRODUCTS.map(p => `<li><a href="${p.path}">${p.name}</a></li>`).join('')
    : (page.lang === 'es' ? [['Seguro de auto en Mundelein', '/es/seguro-de-auto-mundelein'], ['Seguro de casa', '/es/seguro-de-casa'], ['Seguro de inquilinos', '/es/seguro-de-inquilinos'], ['Requisitos de seguro de auto', '/es/blog/requisitos-seguro-de-auto-illinois'], ['Pida una cotización', '/es/cotizacion']] : [['Türkçe sigorta', '/tr'], ['Teklif alın', '/tr/teklif']]).map(([l, p]) => `<li><a href="${p}">${l}</a></li>`).join('');
  const colB = isEn ? [['Mundelein & nearby towns', '/areas'], ['Chicago', '/insurance-agent-chicago'], ['Illinois', '/insurance-agency-illinois'], ['Reviews', '/reviews'], ['About us', '/about'], ['Blog', '/blog'], ['Contact', '/contact'], ['Español', '/es'], ['Türkçe', '/tr']].map(([l, p]) => `<li><a href="${p}">${l}</a></li>`).join('')
    : [['Auto insurance', '/insurance/auto'], ['Home insurance', '/insurance/home'], ['Reviews', '/reviews'], ['About us', '/about'], ['Contact', '/contact']].map(([l, p]) => `<li><a href="${p}" lang="en">${l}</a></li>`).join('');
  return `<footer class="closing" id="contact-footer"><div class="wrap">
  <div class="foot-top"><div><img class="brand-foot" src="${CLIENT.logoWhite}" alt="Calderwood" width="260" height="34"><div class="close-row"><div><h2>${L.closeH}</h2><p>${L.closeP}</p></div><div class="btn-row">${btn(L.quote, QUOTE_PATH[page.lang], 'light')}<a class="btn btn--secondary" style="color:#fff;border-color:#fff" href="sms:${OFFICE.sms}">${L.text} ${OFFICE.phone}</a></div></div></div>
  <div class="logo3d logo3d--foot" data-logo3d data-palette="light" aria-hidden="true"><canvas></canvas></div></div>
  <div class="visit">
    <div><h3>${L.visitH}</h3><p class="addr">${OFFICE.street}<br>${OFFICE.city}, ${OFFICE.region} ${OFFICE.zip}</p><a href="${OFFICE.maps}">${L.directions}</a>
    <h3 style="margin-top:32px">${L.hoursH}</h3><dl class="hours" data-tz="America/Chicago">${L.days.map(([d, h, k]) => `<dt data-days="${k}">${d}</dt><dd>${h}</dd>`).join('')}</dl>
    <h3 style="margin-top:32px">${L.reachH}</h3><p style="margin:0"><a href="tel:${OFFICE.tel}">${OFFICE.phone}</a></p>
    <h3 style="margin-top:32px">${L.emailH}</h3><p style="margin:0"><a href="mailto:${OFFICE.email}">${OFFICE.email}</a></p></div>
    <div><h3>${L.linksH}</h3><ul class="flinks" style="columns:1">${colA}</ul></div>
    <div><h3>${L.areasH}</h3><ul class="flinks">${colB}</ul></div>
  </div>
  <div class="legal"><span>© 2026 ${OFFICE.name}</span><span>${L.legal[0]}</span><a href="/privacy-policy">${L.legal[1]}</a><a href="/photo-credits"${page.lang !== 'en' ? ' lang="en"' : ''}>Photo credits</a><a href="${OFFICE.facebook}">Facebook</a><a href="${OFFICE.instagram}">Instagram</a></div>
  </div></footer>
  <nav class="actionbar" aria-label="Quick contact"><a class="btn btn--secondary" href="tel:${OFFICE.tel}">${L.call}</a><a class="btn btn--secondary" href="sms:${OFFICE.sms}">${L.text}</a>${btn(L.quote, QUOTE_PATH[page.lang])}</nav>`;
}

export function layout(page) {
  const url = SITE + (page.path === '/' ? '/' : page.path);
  const alts = page.alt ? Object.entries(page.alt).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE + (p === '/' ? '/' : p)}">`).join('') + (page.alt.en ? `<link rel="alternate" hreflang="x-default" href="${SITE + (page.alt.en === '/' ? '/' : page.alt.en)}">` : '') : '';
  const schemas = [orgSchema(), ...(page.crumbs ? [crumbSchema(page.crumbs)] : []), ...(page.schema || [])];
  return `<!DOCTYPE html>
<html lang="${page.lang}" data-type="service">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.desc)}">
<meta name="page-type" content="service"><meta name="site-kind" content="other">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${url}">${alts}
<meta property="og:type" content="${page.ogType || 'website'}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${{ en: 'en_US', es: 'es_US', tr: 'tr_TR' }[page.lang]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F7F5EF">
<link rel="icon" href="/assets/brand/profil_bg_renkli.svg" type="image/svg+xml">
<script>try{if(!sessionStorage.getItem("cw-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("cw-intro","1");document.documentElement.classList.add("has-intro")}}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css?v=${BUILD}">
${schemas.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body>
<div class="intro" aria-hidden="true"><div class="intro__stage" data-logo3d data-eager data-palette="site"><img class="intro__mark" src="/assets/brand/profil_renkli_crop.svg" alt="" width="180" height="148"><canvas></canvas></div></div>
${header(page)}
<main id="top">
${page.body}
${page.noMap ? '' : mapSection(page)}
</main>
${footer(page)}
<script src="/assets/site.js?v=${BUILD}"></script>
<script src="/assets/map.js?v=${BUILD}" defer></script>
<script type="module" src="/assets/logo3d.js?v=${BUILD}"></script>
</body>
</html>`;
}
