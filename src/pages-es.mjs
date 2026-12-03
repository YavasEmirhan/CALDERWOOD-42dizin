import { OFFICE, ICON } from './data.mjs';
import { photo, treeHero, hero, section, crumbs, quoteStarter, faq, faqSchema, steps, lawCard, quoteBtn, callBtn, emailBtn, btn, ratingFact, UI } from './lib.mjs';

const ALT_HOME = { en: '/', es: '/es', tr: '/tr' };
const ALT_QUOTE = { en: '/get-a-quote', es: '/es/cotizacion', tr: '/tr/teklif' };
const rows = (items) => `<ul class="rows">${items.map(([h, p]) => `<li><strong>${h}</strong><p>${p}</p></li>`).join('')}</ul>`;
const links = (items) => `<div class="towns">${items.map(([l, p]) => `<a class="town" href="${p}"><strong>${l}</strong><span aria-hidden="true">→</span></a>`).join('')}</div>`;

export function localForm(lang) {
  const L = {
    es: { p: [['auto', 'Auto'], ['home', 'Casa'], ['renters', 'Inquilinos'], ['condo', 'Condominio'], ['life', 'Vida'], ['business', 'Negocio']], s1: '¿Qué quiere asegurar?', s2: '¿Dónde está?', zip: 'Código postal (ZIP)', s3: '¿Cómo le contactamos?', name: 'Nombre completo', nameN: 'nombre completo', phone: 'Teléfono', phoneN: 'teléfono', email: 'Correo electrónico', emailN: 'correo', lang: 'Idioma preferido', way: 'Mejor forma de contactarle', ways: ['Llamada', 'Mensaje de texto', 'Correo'], msg: 'Algo más que debamos saber (opcional)', send: 'Enviar mi solicitud', priv: 'Usamos sus datos solo para preparar su cotización.', privL: 'Política de privacidad (en inglés)', langs: ['Español', 'English', 'Türkçe'] },
    tr: { p: [['auto', 'Araç'], ['home', 'Ev'], ['renters', 'Kiracı'], ['condo', 'Kat mülkiyeti'], ['life', 'Hayat'], ['business', 'İş yeri']], s1: 'Neyi sigortalatmak istiyorsunuz?', s2: 'Nerede?', zip: 'ZIP kodu', s3: 'Size nasıl ulaşalım?', name: 'Ad soyad', nameN: 'Ad soyadınızı', phone: 'Telefon', phoneN: 'Telefon numaranızı', email: 'E-posta', emailN: 'E-posta adresinizi', lang: 'Tercih ettiğiniz dil', way: 'Size en iyi nasıl ulaşırız', ways: ['Telefonla arama', 'Mesaj (SMS)', 'E-posta'], msg: 'Eklemek istedikleriniz (isteğe bağlı)', send: 'Teklif talebimi gönder', priv: 'Bilgilerinizi sadece teklifinizi hazırlamak için kullanırız.', privL: 'Gizlilik politikası (İngilizce)', langs: ['Türkçe', 'English', 'Español'] },
  }[lang];
  return `<form class="steps-form" data-quote-form data-endpoint="" data-thanks="/thank-you" novalidate><!-- Live site: Web3Forms endpoint -->
  <fieldset data-products><legend><span class="stepno">1</span>${L.s1}</legend><div class="chips" style="margin:0">${L.p.map(([v, l]) => `<label class="chip"><input type="checkbox" name="product" value="${v}"><span>${l}</span></label>`).join('')}</div><p class="field__error" id="products-error" role="alert"></p></fieldset>
  <fieldset><legend><span class="stepno">2</span>${L.s2}</legend><div class="field" style="max-width:240px"><label for="f-zip">${L.zip}</label><input id="f-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" data-check="zip" data-name="ZIP" aria-describedby="e-zip"><p class="field__error" id="e-zip"></p></div></fieldset>
  <fieldset><legend><span class="stepno">3</span>${L.s3}</legend><div class="grid2">
   <div class="field"><label for="f-name">${L.name}</label><input id="f-name" name="name" autocomplete="name" data-check="text" data-name="${L.nameN}" aria-describedby="e-name"><p class="field__error" id="e-name"></p></div>
   <div class="field"><label for="f-phone">${L.phone}</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" data-check="phone" data-name="${L.phoneN}" aria-describedby="e-phone"><p class="field__error" id="e-phone"></p></div>
   <div class="field"><label for="f-email">${L.email}</label><input id="f-email" name="email" type="email" autocomplete="email" data-check="email" data-name="${L.emailN}" aria-describedby="e-email"><p class="field__error" id="e-email"></p></div>
   <div class="field"><label for="f-lang">${L.lang}</label><select id="f-lang" name="language">${L.langs.map(x => `<option>${x}</option>`).join('')}</select></div>
   <div class="field"><label for="f-way">${L.way}</label><select id="f-way" name="contact_by">${L.ways.map(x => `<option>${x}</option>`).join('')}</select></div>
   <div class="field"><label for="f-msg">${L.msg}</label><textarea id="f-msg" name="message"></textarea></div>
  </div></fieldset>
  <button class="btn btn--primary" type="submit">${L.send}${ICON.arrow}</button>
  <p class="form__status" role="status" data-form-status></p>
  <p class="muted" style="font-size:14px;margin:0">${L.priv} <a href="/privacy-policy" lang="en">${L.privL}</a></p></form>`;
}

const esHome = {
  path: '/es', lang: 'es', alt: ALT_HOME, crumbs: [['Inicio', '/es']],
  title: 'Agencia de Seguros en Mundelein, IL | Hablamos Español',
  desc: 'Calderwood Insurance Agency en Mundelein: seguro de auto, casa e inquilinos con atención en español. Llame o mande texto al (224) 475-0195.',
  body: treeHero({ lang: 'es',
    h1: 'Agencia de seguros en Mundelein, IL. Hablamos español.',
    lead: 'Seguro de auto, casa, inquilinos y vida para familias de Mundelein y el condado de Lake. Le explicamos cada parte de la póliza en español, en la oficina de 529 N Lake St, por teléfono o por texto.',
    buttons: btn(UI.es.quote, '/es/cotizacion', 'light', true) + callBtn('es', 'ghost'), facts: [ratingFact('es'), `${ICON.shield} Licencia en Illinois y Wisconsin`],
    picture: { lang: 'es', html: quoteStarter('es') },
  })
  + section({ id: 'seguros', head: 'Seguros que ofrecemos en español', intro: 'Elija una página para ver qué cubre y qué datos le vamos a pedir.', body: `<div class="plist">${[['auto', 'Seguro de auto', 'Responsabilidad civil, choque, cobertura amplia y conductor sin seguro.', '/es/seguro-de-auto-mundelein'], ['home', 'Seguro de casa', 'La casa, sus cosas y su responsabilidad, con los extras que necesita una casa en Illinois.', '/es/seguro-de-casa'], ['renters', 'Seguro de inquilinos', 'Sus pertenencias y su responsabilidad en un apartamento o casa rentada.', '/es/seguro-de-inquilinos']].map(([i, h, p, u]) => `<a class="pcard" href="${u}"><span class="icon">${ICON[i]}</span><h3>${h}</h3><p>${p}</p><span class="go">Ver ${h.toLowerCase()}${ICON.arrow.replace('<svg', '<svg width="16" height="16"')}</span></a>`).join('')}</div>` })
  + section({ id: 'como', alt: true, head: 'Cómo trabajamos con usted', intro: 'Sin formularios interminables. Una persona de la oficina le acompaña.', body: steps('es') })
  + section({ id: 'preguntas', head: 'Preguntas frecuentes', body: faq(esHomeFaq()) }),
  schema: [faqSchema(esHomeFaq())],
};
function esHomeFaq() { return [
  ['¿Me pueden atender completamente en español?', 'Sí. Nuestro equipo habla inglés, español y turco. Le explicamos la cotización, la póliza y los reclamos en español.'],
  ['¿Tengo que ir a la oficina?', 'No. Puede hacer todo por teléfono, texto, correo o Zoom. Si prefiere venir, estamos en 529 N Lake St, Mundelein.'],
  ['¿Qué documentos necesito para cotizar un auto?', 'La licencia de manejo de cada conductor, los datos del auto (año, marca, modelo o el VIN) y, si tiene, la página de declaraciones de su seguro actual.'],
  ['¿Atienden fuera de Mundelein?', 'Sí. Tenemos licencia en Illinois y Wisconsin, así que atendemos a familias de todo el estado, incluido Chicago.'],
]; }

const esAutoFaq = [
  ['¿Es obligatorio el seguro de auto en Illinois?', 'Sí. Todo carro registrado necesita responsabilidad civil de al menos $25,000 por persona y $50,000 por accidente por lesiones, $20,000 por daños a la propiedad, y cobertura de conductor sin seguro.'],
  ['¿Es suficiente el mínimo?', 'Le mantiene legal, pero $20,000 por daños se pueden terminar en un solo choque con un carro nuevo. Lo que pase del límite puede tener que pagarlo usted.'],
  ['¿Cómo puedo pagar menos?', 'Juntar el seguro de casa o de inquilinos con el del auto, un deducible más alto y los descuentos correctos son lo que más ayuda. Le mostramos el precio de cada forma.'],
];

const esAuto = {
  path: '/es/seguro-de-auto-mundelein', lang: 'es', alt: { en: '/insurance/auto', es: '/es/seguro-de-auto-mundelein' }, crumbs: [['Inicio', '/es'], ['Seguro de auto', '/es/seguro-de-auto-mundelein']],
  title: 'Seguro de Auto en Mundelein, IL | Atención en Español',
  desc: 'Seguro de auto en Mundelein con atención en español. Cobertura mínima de Illinois, choque, cobertura amplia y más. Llame al (224) 475-0195.',
  body: hero({ crumbs: crumbs([['Inicio', '/es'], ['Seguro de auto', '/es/seguro-de-auto-mundelein']]), h1: 'Seguro de auto en Mundelein, IL', lead: 'En Calderwood Insurance le explicamos su seguro de auto en español, parte por parte, y le mostramos más de un precio. Atendemos en la oficina de Lake Street, por teléfono y por texto.', buttons: quoteBtn('es', 'Pida una cotización de auto') + callBtn('es'), facts: [ratingFact('es')], picture: photo('auto') })
  + section({ alt: true, head: 'El mínimo obligatorio en Illinois', intro: 'Esto es lo que la ley exige en todo carro registrado.', body: `<div class="split"><div class="prose"><p>El seguro mínimo paga los daños que usted causa a otros. No repara su propio carro.</p><p>Si su carro está financiado o en lease, el banco casi siempre exige también choque (collision) y cobertura amplia (comprehensive).</p></div><div>${lawCard('es')}</div></div>` })
  + section({ head: 'Qué cubre un seguro de auto', intro: 'Las dos primeras son obligatorias en Illinois. Las demás protegen su propio carro.', body: rows([
    ['Responsabilidad civil', 'Paga las lesiones y daños que usted cause a otras personas. El mínimo en Illinois es 25/50/20; recomendamos límites más altos.'],
    ['Conductor sin seguro', 'Paga sus lesiones si el otro conductor no tiene seguro. Obligatorio en Illinois con los mismos límites que su responsabilidad.'],
    ['Choque (collision)', 'Repara su carro después de un choque. Si su carro está financiado o en lease, normalmente se lo exigen.'],
    ['Cobertura amplia (comprehensive)', 'Robo, granizo, incendio, vandalismo o chocar con un venado.'],
    ['Asistencia en carretera y auto de renta', 'Grúa, batería y un carro de renta mientras reparan el suyo.'],
  ]) })
  + section({ alt: true, head: 'Cómo cotizamos su seguro de auto', intro: 'Tenga a mano la licencia de cada conductor y los datos del carro.', body: steps('es') })
  + section({ head: 'Preguntas sobre seguro de auto', body: faq(esAutoFaq) })
  + section({ alt: true, head: 'Páginas relacionadas', body: links([['Requisitos del seguro de auto en Illinois', '/es/blog/requisitos-seguro-de-auto-illinois'], ['Seguro de casa', '/es/seguro-de-casa'], ['Seguro de inquilinos', '/es/seguro-de-inquilinos'], ['Auto insurance (English)', '/insurance/auto']]) }),
};

esAuto.schema = [faqSchema(esAutoFaq)];

const esHomeIns = {
  path: '/es/seguro-de-casa', lang: 'es', alt: { en: '/insurance/home', es: '/es/seguro-de-casa' }, crumbs: [['Inicio', '/es'], ['Seguro de casa', '/es/seguro-de-casa']],
  title: 'Seguro de Casa en Mundelein, IL | Atención en Español',
  desc: 'Seguro de casa para dueños de vivienda en Mundelein y el condado de Lake, explicado en español. Llame o mande texto al (224) 475-0195.',
  body: hero({ crumbs: crumbs([['Inicio', '/es'], ['Seguro de casa', '/es/seguro-de-casa']]), h1: 'Seguro de casa en Mundelein, IL', lead: 'Si compró casa o su renovación subió de precio, revisamos con usted cuánto costaría reconstruirla hoy, el deducible y los extras que le convienen, todo en español.', buttons: quoteBtn('es', 'Pida una cotización de casa') + callBtn('es'), facts: [ratingFact('es')], picture: photo('home') })
  + section({ head: 'Qué cubre un seguro de casa', intro: 'Una póliza estándar tiene estas partes. Los límites los decidimos juntos.', body: rows([
    ['La casa', 'Reparar o reconstruir la casa después de incendio, viento, granizo, una tubería rota y otros daños cubiertos.'],
    ['Otras estructuras', 'Garaje separado, cobertizo o cerca.'],
    ['Sus pertenencias', 'Muebles, ropa, electrónicos y electrodomésticos.'],
    ['Responsabilidad civil', 'Si alguien se lastima en su casa, paga gastos legales y daños hasta su límite.'],
    ['Gastos de vivienda', 'Hotel y gastos extra si no puede vivir en la casa después de un daño cubierto.'],
    ['Extras importantes', 'Agua que regresa por el drenaje o la bomba de sumidero (sump pump) y joyas. La inundación nunca está en la póliza estándar; se compra aparte.'],
  ]) })
  + section({ alt: true, head: 'Cómo cotizamos su seguro de casa', intro: 'Tenga a mano la dirección, el año de construcción, la edad del techo y su póliza actual si la tiene.', body: steps('es') })
  + section({ head: 'Páginas relacionadas', body: links([['Seguro de auto', '/es/seguro-de-auto-mundelein'], ['Seguro de inquilinos', '/es/seguro-de-inquilinos'], ['Home insurance (English)', '/insurance/home']]) }),
};

const esRenters = {
  path: '/es/seguro-de-inquilinos', lang: 'es', alt: { en: '/insurance/renters', es: '/es/seguro-de-inquilinos' }, crumbs: [['Inicio', '/es'], ['Seguro de inquilinos', '/es/seguro-de-inquilinos']],
  title: 'Seguro de Inquilinos en Mundelein, IL | En Español',
  desc: 'Seguro de inquilinos (renters) en Mundelein, el condado de Lake y Chicago, explicado en español. Protege sus cosas y su responsabilidad.',
  body: hero({ crumbs: crumbs([['Inicio', '/es'], ['Seguro de inquilinos', '/es/seguro-de-inquilinos']]), h1: 'Seguro de inquilinos en Mundelein, IL', lead: 'El seguro del dueño cubre el edificio, no sus cosas ni su responsabilidad. El seguro de inquilinos sí, y muchas veces baja el precio de su seguro de auto si los tiene juntos.', buttons: quoteBtn('es', 'Pida una cotización de inquilinos') + callBtn('es'), facts: [ratingFact('es')], picture: photo('renters') })
  + section({ head: 'Qué cubre el seguro de inquilinos', body: rows([
    ['Sus pertenencias', 'Muebles, ropa, electrónicos y bicicletas por robo, incendio, humo o agua de una tubería rota.'],
    ['Responsabilidad civil', 'Si un invitado se lastima en su apartamento o el agua de su unidad daña al vecino de abajo.'],
    ['Gastos de vivienda', 'Hotel y gastos extra si un incendio u otro daño cubierto le deja sin poder vivir ahí.'],
    ['Lo que no cubre', 'El edificio, que es del dueño, y la inundación por agua que sube.'],
  ]) })
  + section({ alt: true, head: 'Preguntas sobre seguro de inquilinos', body: faq([
    ['¿Es obligatorio en Illinois?', 'La ley no lo exige, pero muchos contratos de renta sí. Tráiganos el contrato y cotizamos lo que pide.'],
    ['¿Cuánto necesito?', 'Sume lo que costaría reemplazar todo lo que tiene. Mucha gente llega a $20,000 o más sin darse cuenta.'],
    ['¿Baja el precio de mi seguro de auto?', 'Muchas veces sí, cuando los dos están en la misma cuenta. Le mostramos el precio de las dos formas.'],
  ]) })
  + section({ head: 'Páginas relacionadas', body: links([['Seguro de auto', '/es/seguro-de-auto-mundelein'], ['Seguro de casa', '/es/seguro-de-casa'], ['Renters insurance (English)', '/insurance/renters']]) }),
};

const esQuote = {
  path: '/es/cotizacion', lang: 'es', alt: ALT_QUOTE, crumbs: [['Inicio', '/es'], ['Cotización', '/es/cotizacion']],
  title: 'Pida una Cotización de Seguro | Calderwood, Mundelein',
  desc: 'Pida una cotización de seguro de auto, casa, inquilinos o vida en español. Calderwood Insurance Agency, Mundelein, IL.',
  body: `<section class="hero"><div class="wrap"><div class="split split--wide"><div data-enter>${crumbs([['Inicio', '/es'], ['Cotización', '/es/cotizacion']])}<h1>Pida una cotización de seguro</h1><p class="lead">Tres pasos cortos. Un agente con licencia de la oficina de Mundelein le contacta en español con precios.</p>${localForm('es')}</div><aside data-enter><div class="aside-card"><h2>¿Prefiere hablar ahora?</h2><p class="muted">Llame, mande texto o escriba por email a la oficina. Lunes a jueves de 8:30 AM a 5:30 PM, viernes hasta las 5:00 PM.</p>${callBtn('es')}<a class="btn btn--secondary" href="sms:${OFFICE.sms}">Texto ${OFFICE.phone}</a>${emailBtn('es', 'secondary', true)}</div></aside></div></div></section>`,
};

const esPost = {
  path: '/es/blog/requisitos-seguro-de-auto-illinois', lang: 'es', ogType: 'article', alt: { en: '/blog/illinois-car-insurance-requirements', es: '/es/blog/requisitos-seguro-de-auto-illinois' }, crumbs: [['Inicio', '/es'], ['Guía', '/es/blog/requisitos-seguro-de-auto-illinois']],
  title: 'Requisitos del Seguro de Auto en Illinois | Guía en Español',
  desc: 'Qué exige Illinois en todo seguro de auto (25/50/20 y conductor sin seguro), qué deja fuera el mínimo y cuánto suelen llevar las familias.',
  schema: [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: 'Requisitos del seguro de auto en Illinois', inLanguage: 'es-US', datePublished: '2026-12-08', author: { '@type': 'Organization', name: 'Calderwood Insurance Agency' } }],
  body: `<section class="section"><div class="wrap">${crumbs([['Inicio', '/es'], ['Guía', '/es/blog/requisitos-seguro-de-auto-illinois']])}<div class="split split--wide"><article class="prose"><span class="tag">Auto</span><h1 style="margin:12px 0 16px">Requisitos del seguro de auto en Illinois</h1><p class="post-meta">Calderwood Insurance Agency, Mundelein · diciembre de 2026</p>
  <p class="lead">Todo carro registrado en Illinois debe tener seguro de responsabilidad civil y cobertura de conductor sin seguro. El mínimo legal se escribe 25/50/20. Esto es lo que significa.</p>
  <h2>Qué significa 25/50/20</h2><ul><li><strong>$25,000</strong> por las lesiones de una persona en un accidente que usted cause</li><li><strong>$50,000</strong> por todas las lesiones de ese accidente</li><li><strong>$20,000</strong> por daños a la propiedad de otros, normalmente su carro</li></ul>
  <h2>También es obligatorio el conductor sin seguro</h2><p>Illinois exige cobertura de conductor sin seguro con los mismos límites que su responsabilidad civil. Paga sus lesiones si quien le choca no tiene seguro.</p>
  <h2>Lo que el mínimo no cubre</h2><p>El seguro mínimo paga a otras personas. No repara su carro. Para eso necesita choque (collision) y cobertura amplia (comprehensive). Si su carro está financiado, el banco casi siempre los exige.</p>
  <div class="callout"><p>$20,000 por daños se pueden terminar en un solo choque con una camioneta nueva. Lo que pase del límite puede quedar a su cargo.</p></div>
  <h2>Si maneja sin seguro</h2><p>Manejar sin seguro en Illinois puede traer multas y suspensión. La Secretaría de Estado de Illinois publica las sanciones vigentes.</p>
  <div class="sources"><h2 style="font-size:18px;margin:0 0 8px">Fuentes</h2><ol><li><a href="https://www.ilsos.gov/">Secretaría de Estado de Illinois (Illinois Secretary of State)</a></li><li><a href="https://insurify.com/car-insurance/illinois/minimum-requirements/">Insurify, requisitos de seguro de auto en Illinois 2026 (en inglés)</a></li></ol></div></article>
  <aside><div class="aside-card"><h2>Revise sus límites</h2><p class="muted">Mándenos su página de declaraciones y le decimos cómo está frente al mínimo y cuánto costarían límites más altos.</p>${quoteBtn('es', 'Pida una cotización de auto')}${callBtn('es')}</div></aside></div></div></section>`,
};

export default [esHome, esAuto, esHomeIns, esRenters, esQuote, esPost];
