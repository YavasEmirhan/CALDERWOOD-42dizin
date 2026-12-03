import { OFFICE, ICON } from './data.mjs';
import { treeHero, hero, section, crumbs, quoteStarter, faq, faqSchema, steps, lawCard, quoteBtn, callBtn, emailBtn, btn, ratingFact, UI } from './lib.mjs';
import { localForm } from './pages-es.mjs';

const ALT_HOME = { en: '/', es: '/es', tr: '/tr' };
const ALT_QUOTE = { en: '/get-a-quote', es: '/es/cotizacion', tr: '/tr/teklif' };

const trFaq = [
  ['Ofise gelmem gerekiyor mu?', 'Hayır. Teklif, imza ve hasar takibini telefonla, mesajla, e-postayla ya da Zoom’da yapabiliriz. Gelmek isterseniz ofisimiz 529 N Lake St, Mundelein’de.'],
  ['Chicago’da oturuyorum, sigortamı yapabilir misiniz?', 'Evet. Illinois lisansı tüm eyaleti kapsar; Wisconsin’de de lisanslıyız. Mesafe sadece nasıl görüştüğümüzü değiştirir.'],
  ['ABD’ye yeni geldim, Amerikan ehliyetim yok. Araç sigortası yaptırabilir miyim?', 'Durumunuza ve sigorta şirketinin kurallarına göre değişir. Elinizdeki belgelerle bizi arayın, hangi seçeneklerin mümkün olduğunu açıkça söyleyelim.'],
  ['Kiracı sigortası zorunlu mu?', 'Illinois yasası zorunlu tutmuyor ama birçok kira sözleşmesi istiyor. Sözleşmenizdeki şartı gönderin, ona uygun teklif hazırlayalım.'],
  ['Hasar olunca ne yapacağım?', 'Bizi arayın. Hasar bildirimini ofiste sizinle birlikte başlatır, süreç boyunca Türkçe bilgi veririz.'],
];

const trHome = {
  path: '/tr', lang: 'tr', alt: ALT_HOME, crumbs: [['Ana sayfa', '/tr']],
  title: 'Chicago’da Türkçe Sigorta Acentesi | Calderwood Insurance',
  desc: 'Chicago ve çevresinde Türkçe sigorta hizmeti: araç, ev, kiracı, hayat ve iş yeri sigortası. Mundelein ofisi, telefon ve Zoom. (224) 475-0195.',
  schema: [faqSchema(trFaq)],
  body: treeHero({ lang: 'tr',
    h1: 'Chicago ve çevresinde Türkçe sigorta hizmeti',
    lead: 'Calderwood Insurance Agency, Mundelein’deki ofisinden Illinois ve Wisconsin’de araç, ev, kiracı, hayat ve iş yeri sigortası yapıyor. Poliçenin her satırını Türkçe anlatıyoruz; ofiste, telefonda, mesajla ya da Zoom’da.',
    buttons: btn(UI.tr.quote, '/tr/teklif', 'light', true) + callBtn('tr', 'ghost'), facts: [ratingFact('tr'), `${ICON.shield} Illinois ve Wisconsin’de lisanslı`],
    picture: { lang: 'tr', html: quoteStarter('tr') },
  })
  + section({ id: 'sigortalar', head: 'Türkçe hizmet verdiğimiz sigortalar', intro: 'ABD’de sigorta sistemi Türkiye’dekinden farklı işliyor. Neyin zorunlu, neyin isteğe bağlı olduğunu baştan anlatıyoruz.', body: `<ul class="rows">${[
    ['Araç sigortası', 'Illinois’de her araç için zorunlu. Asgari teminat 25/50/20 sorumluluk ve sigortasız sürücü teminatı. Kendi aracınızın hasarı için kasko benzeri “collision” ve “comprehensive” eklenir.'],
    ['Ev sigortası', 'Evin yeniden yapım bedeli, eşyalarınız ve üçüncü kişilere karşı sorumluluk. Su baskını (flood) standart poliçede yoktur, ayrı alınır.'],
    ['Kiracı sigortası', 'Eşyalarınızı ve sorumluluğunuzu korur. Birçok kira sözleşmesi şart koşar; çoğu zaman araç sigortanızı da ucuzlatır.'],
    ['Hayat sigortası', 'Size bir şey olursa ailenizin mortgage ve giderlerini karşılar. Süreli (term) ve ömür boyu seçenekler.'],
    ['İş yeri sigortası', 'Mağaza, restoran, müteahhit ve ofisler için sorumluluk, mülk ve ticari araç sigortası.'],
  ].map(([h, p]) => `<li><strong>${h}</strong><p>${p}</p></li>`).join('')}</ul>` })
  + section({ id: 'zorunlu', alt: true, head: 'Illinois’de araç sigortası zorunluluğu', intro: 'Türkiye’den gelenlerin en çok sorduğu konu.', body: `<div class="split"><div class="prose"><p>Illinois’de kayıtlı her aracın sorumluluk sigortası ve sigortasız sürücü teminatı olmak zorunda. Asgari limitler yandaki kartta.</p><p>Asgari poliçe sadece karşı tarafın zararını öder; kendi aracınızın hasarını karşılamaz. Araç krediyle ya da kiralamayla (lease) alındıysa banka genelde “collision” ve “comprehensive” teminatlarını da ister.</p><p>Hangi limitlerin size uygun olduğunu, fiyat farklarıyla birlikte Türkçe anlatıyoruz.</p></div><div>${lawCard('tr')}</div></div>` })
  + section({ id: 'nasil', head: 'Nasıl çalışıyoruz', intro: 'Formlar arasında kaybolmazsınız. Ofisten bir kişi süreci sizinle yürütür.', body: steps('tr') })
  + section({ id: 'sorular', alt: true, head: 'Sık sorulan sorular', body: faq(trFaq) })
  + section({ id: 'ofis', head: 'Ofis ve iletişim', body: `<ul class="rows"><li><strong>Adres</strong><p>529 N Lake St, Mundelein, IL 60060. <a href="${OFFICE.maps}">Yol tarifi alın</a></p></li><li><strong>Telefon ve mesaj</strong><p><a href="tel:${OFFICE.tel}">${OFFICE.phone}</a></p></li><li><strong>Saatler</strong><p>Pazartesi – Perşembe 8:30 – 17:30, Cuma 8:30 – 17:00, hafta sonu randevuyla (Chicago saati)</p></li><li><strong>Diğer diller</strong><p><a href="/" lang="en">English</a> · <a href="/es" lang="es">Español</a></p></li></ul>` }),
};

const trQuote = {
  path: '/tr/teklif', lang: 'tr', alt: ALT_QUOTE, crumbs: [['Ana sayfa', '/tr'], ['Teklif', '/tr/teklif']],
  title: 'Sigorta Teklifi Alın | Türkçe Hizmet, Calderwood Insurance',
  desc: 'Araç, ev, kiracı, hayat veya iş yeri sigortası için Türkçe teklif isteyin. Calderwood Insurance Agency, Mundelein, IL.',
  body: `<section class="hero"><div class="wrap"><div class="split split--wide"><div data-enter>${crumbs([['Ana sayfa', '/tr'], ['Teklif', '/tr/teklif']])}<h1>Sigorta teklifi alın</h1><p class="lead">Üç kısa adım. Mundelein ofisinden lisanslı bir acente, seçtiğiniz yoldan size Türkçe fiyat verir.</p>${localForm('tr')}</div><aside data-enter><div class="aside-card"><h2>Hemen konuşmak ister misiniz?</h2><p class="muted">Ofisi arayın, mesaj atın ya da e-posta gönderin. Pazartesi – Perşembe 8:30 – 17:30, Cuma 17:00’ye kadar (Chicago saati).</p>${callBtn('tr')}<a class="btn btn--secondary" href="sms:${OFFICE.sms}">Mesaj ${OFFICE.phone}</a>${emailBtn('tr', 'secondary', true)}</div></aside></div></div></section>`,
};

export default [trHome, trQuote];
