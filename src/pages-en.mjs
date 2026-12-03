import { OFFICE, PRODUCTS, ICON, IMG, CLIENT } from './data.mjs';
import { photo, treeHero, teamWall, hero, section, crumbs, quoteStarter, productCards, reviewCards, faq, faqSchema, steps, areasMap, townLinks, quoteBtn, callBtn, btn, ratingFact, esc, UI } from './lib.mjs';

const ALT_HOME = { en: '/', es: '/es', tr: '/tr' };
const ALT_QUOTE = { en: '/get-a-quote', es: '/es/cotizacion', tr: '/tr/teklif' };

const team = teamWall('en', 'teamgrid');

const posts3 = `<div class="posts">
<a class="post" href="/blog/home-insurance-renewal-went-up-illinois"><span class="tag">Home</span><h3>Your home insurance renewal went up. What to check first</h3><p>Five things to look at before you sign the renewal, from dwelling limits to the deductible.</p></a>
<a class="post" href="/blog/illinois-car-insurance-requirements"><span class="tag">Auto</span><h3>Illinois car insurance requirements, in plain English</h3><p>What 25/50/20 means, why uninsured motorist coverage is required and what the minimum leaves out.</p></a>
</div>`;

const home = {
  path: '/', lang: 'en', alt: ALT_HOME, section: '/',
  title: 'Insurance Agency in Mundelein, IL | Calderwood Insurance',
  desc: 'Family-owned insurance agency on Lake Street in Mundelein. Auto, home, renters and life insurance in English, Spanish and Turkish. Call (224) 475-0195.',
  body: treeHero({ lang: 'en',
    h1: 'Family-owned insurance agency in Mundelein, IL',
    lead: 'Auto, home, renters and life insurance for Lake County families, from our office at 529 N Lake St. We work in English, Spanish and Turkish, in person, by phone or by text.',
    buttons: btn(UI.en.quote, '/get-a-quote', 'light', true) + callBtn('en', 'ghost'),
    facts: [ratingFact(), `${ICON.shield} Licensed in Illinois and Wisconsin`, `${ICON.globe} English, Español, Türkçe`],
    picture: { lang: 'en', html: quoteStarter('en') },
  })
  + section({ id: 'insurance', head: 'Insurance we write at the Mundelein office', intro: 'Nine kinds of coverage from one local team. Keep home and auto together and you usually pay less than buying them apart.', body: productCards() })
  + section({ id: 'bundle', alt: true, body: `<div class="split"><div><span class="label">Home, auto and the rest in one place</span><h2>One call when your life changes</h2><p class="lead" style="margin-top:24px">New car, new baby, a teenager getting a license, a rental property. We look at all your policies together, so nothing is covered twice and nothing falls through.</p><ul class="ticks"><li>A yearly review of limits and deductibles, before your renewal</li><li>Claims can be started with us in the office</li><li>One contact person who knows your file</li></ul><div class="btn-row">${btn('See home insurance', '/insurance/home', 'secondary')}</div></div><div>${reviewCards(['linda']).replace('class="reviews"', 'class="reviews" style="grid-template-columns:1fr"')}</div></div>` })
  + section({ id: 'team', head: 'The people who answer the phone', intro: 'A family-run agency with a team of licensed agents. When you call, you talk to someone in the Mundelein office.', body: team })
  + section({ id: 'reviews', alt: true, head: 'What clients say on Google', intro: `${ratingFact()}. A few of them, word for word.`, body: reviewCards(['aycil', 'chevy', 'henk']) + `<div class="btn-row" style="margin-top:32px">${btn('Read all reviews', '/reviews', 'secondary')}</div>` })
  + section({ id: 'areas', head: 'Mundelein, Lake County and the rest of Illinois', intro: 'The office is in Mundelein. We also write policies for families across Illinois and Wisconsin by phone, text and Zoom.', body: `<div class="split"><div>${areasMap()}</div><div>${townLinks()}</div></div>` })
  + section({ id: 'languages', navy: true, head: 'Insurance in English, Spanish and Turkish', intro: 'Ask for the language you are most comfortable in. Forms, coverage and claims explained the same way.', body: `<div class="langband"><a class="lcard" href="/insurance" lang="en"><strong>English</strong><span>All insurance pages and the full quote form.</span></a><a class="lcard" href="/es" lang="es"><strong>Español</strong><span>Seguro de auto, casa e inquilinos en Mundelein.</span></a><a class="lcard" href="/tr" lang="tr"><strong>Türkçe</strong><span>Chicago ve çevresinde Türkçe sigorta hizmeti.</span></a></div>` })
  + section({ id: 'blog', head: 'Guides for Illinois drivers and homeowners', intro: 'Short answers to the questions we hear most at the desk.', body: posts3 + `<div class="btn-row" style="margin-top:32px">${btn('Read the blog', '/blog', 'secondary')}</div>` }),
};

const hubFaq = [
  ['Do I have to come to the office?', 'No. Many clients do everything by phone, text, email or Zoom. You are always welcome at 529 N Lake St in Mundelein if you prefer to sit down with us.'],
  ['Which states can you insure me in?', 'Our agents are licensed in Illinois and Wisconsin, so we can write policies for homes, cars and businesses in both states.'],
  ['Is it cheaper to bundle home and auto?', 'Usually, yes. Most carriers give a discount when home and auto are on the same account. We show you the price both ways so you can see the difference.'],
  ['Can I get help in Spanish or Turkish?', 'Yes. Our team speaks English, Spanish and Turkish. Tell us your language when you call or choose it on the quote form.'],
];

const insuranceHub = {
  path: '/insurance', lang: 'en', section: '/insurance', crumbs: [['Home', '/'], ['Insurance', '/insurance']],
  title: 'Auto, Home & Life Insurance in Mundelein | Calderwood',
  desc: 'All nine kinds of coverage from Calderwood Insurance Agency in Mundelein, IL: auto, home, renters, condo, life, umbrella, business, boat and motorcycle.',
  body: hero({ crumbs: crumbs([['Home', '/'], ['Insurance', '/insurance']]), h1: 'Insurance from the Calderwood office in Mundelein', lead: 'Personal and small business insurance for Illinois and Wisconsin. Pick a policy to see what it covers, what it costs to think about and what we ask you for a quote.', buttons: quoteBtn() + callBtn(), picture: quoteStarter('en') })
  + section({ head: 'Nine policies, one local team', intro: 'Every page below explains the coverage in plain words and lists the questions we will ask.', body: productCards() })
  + section({ alt: true, head: 'How a quote works with us', intro: 'No online maze. A real person goes through it with you.', body: steps('en') })
  + section({ head: 'Questions about getting covered', body: faq(hubFaq) }),
  schema: [],
};

insuranceHub.schema = [faqSchema(hubFaq)];

const areas = {
  path: '/areas', lang: 'en', section: '/areas', crumbs: [['Home', '/'], ['Areas', '/areas']],
  title: 'Insurance in Mundelein & Lake County, IL | Calderwood',
  desc: 'Calderwood Insurance serves Mundelein, Libertyville, Vernon Hills, Grayslake, Lake Zurich, Chicago and all of Illinois and Wisconsin from our Mundelein office.',
  body: hero({ crumbs: crumbs([['Home', '/'], ['Areas', '/areas']]), h1: 'Insurance for Mundelein and the towns around it', lead: 'One office on Lake Street, clients across Lake County, Chicago and the rest of Illinois and Wisconsin. Pick your town to see what we usually help people there with.', buttons: quoteBtn() + callBtn(), picture: areasMap() })
  + section({ head: 'Town and city pages', intro: 'Each page covers the policy people in that town ask us about most.', body: townLinks() })
  + section({ alt: true, head: 'How we work with clients outside Mundelein', body: `<div class="split"><div class="prose"><p>Most of our clients outside Mundelein never need to drive to the office. We quote by phone, send documents by email and sign over Zoom when it is easier. If you would rather meet in person, the office is on Lake Street (Route 45).</p><p>Our agents are licensed in Illinois and Wisconsin. A family in Gurnee, a renter in Chicago and a homeowner in Kenosha can all be covered from the same desk.</p></div><div>${reviewCards(['chevy']).replace('class="reviews"', 'class="reviews" style="grid-template-columns:1fr"')}</div></div>` }),
};

const quoteForm = (lang, preProduct = '') => {
  const all = PRODUCTS.map(p => [p.id, p.name.replace(' insurance', '')]);
  return `<form class="steps-form" data-quote-form data-endpoint="" data-thanks="/thank-you" ${preProduct ? `data-product="${preProduct}"` : ''} novalidate>
  <!-- Live site: data-endpoint = the agency's Web3Forms endpoint (access key from the client). -->
  <fieldset data-products><legend><span class="stepno">1</span>What do you want to insure?</legend><div class="chips" style="margin:0">${all.map(([v, l]) => `<label class="chip"><input type="checkbox" name="product" value="${v}"><span>${l}</span></label>`).join('')}</div><p class="field__error" id="products-error" role="alert"></p></fieldset>
  <fieldset><legend><span class="stepno">2</span>Where is it?</legend><div class="field" style="max-width:220px"><label for="f-zip">ZIP code</label><input id="f-zip" name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" data-check="zip" data-name="ZIP code" aria-describedby="e-zip"><p class="field__error" id="e-zip"></p></div></fieldset>
  <fieldset><legend><span class="stepno">3</span>How do we reach you?</legend><div class="grid2">
   <div class="field"><label for="f-name">Full name</label><input id="f-name" name="name" autocomplete="name" data-check="text" data-name="full name" aria-describedby="e-name"><p class="field__error" id="e-name"></p></div>
   <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" data-check="phone" data-name="phone number" aria-describedby="e-phone"><p class="field__error" id="e-phone"></p></div>
   <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" data-check="email" data-name="email" aria-describedby="e-email"><p class="field__error" id="e-email"></p></div>
   <div class="field"><label for="f-lang">Preferred language</label><select id="f-lang" name="language"><option>English</option><option>Español</option><option>Türkçe</option></select></div>
   <div class="field"><label for="f-way">Best way to contact you</label><select id="f-way" name="contact_by"><option>Phone call</option><option>Text message</option><option>Email</option></select></div>
   <div class="field"><label for="f-msg">Anything we should know (optional)</label><textarea id="f-msg" name="message"></textarea></div>
  </div></fieldset>
  <button class="btn btn--primary" type="submit">Send my quote request${ICON.arrow}</button>
  <p class="form__status" role="status" data-form-status></p>
  <p class="muted" style="font-size:14px;margin:0">We use your details only to prepare your quote. See our <a href="/privacy-policy">privacy policy</a>.</p>
  </form>`;
};
export { quoteForm };

const getQuote = {
  path: '/get-a-quote', lang: 'en', alt: ALT_QUOTE, crumbs: [['Home', '/'], ['Get a quote', '/get-a-quote']],
  title: 'Get an Insurance Quote | Calderwood Insurance, Mundelein',
  desc: 'Request an auto, home, renters, life or business insurance quote from Calderwood Insurance Agency in Mundelein, IL. Choose English, Spanish or Turkish.',
  body: `<section class="hero"><div class="wrap"><div class="split split--wide"><div data-enter>${crumbs([['Home', '/'], ['Get a quote', '/get-a-quote']])}<h1>Request an insurance quote</h1><p class="lead">Three short steps. A licensed agent from the Mundelein office calls, texts or emails you with prices, the way you choose.</p>${quoteForm('en')}</div>
  <aside data-enter><div class="aside-card"><h2>Rather talk now?</h2><p class="muted">Call or text the office. Monday to Thursday 8:30 AM to 5:30 PM, Friday to 5:00 PM.</p>${callBtn('en', 'secondary')}<a class="btn btn--secondary" href="sms:${OFFICE.sms}">Text ${OFFICE.phone}</a><p class="muted" style="margin-top:24px;font-size:15px">Have your driver’s license and current declarations page handy. It makes the quote faster and more exact.</p></div></aside></div></div></section>`,
};

const reviews = {
  path: '/reviews', lang: 'en', section: '/reviews', crumbs: [['Home', '/'], ['Reviews', '/reviews']],
  title: 'Calderwood Insurance Reviews | Mundelein, IL Agency',
  desc: `Read what clients say about Calderwood Insurance Agency in Mundelein, IL: ${OFFICE.rating} stars from ${OFFICE.reviewCount} Google reviews for auto, home and renters insurance.`,
  body: hero({ crumbs: crumbs([['Home', '/'], ['Reviews', '/reviews']]), h1: 'Calderwood Insurance reviews from Google', lead: `Clients rate the Mundelein office ${OFFICE.rating} out of 5 across ${OFFICE.reviewCount} Google reviews (${OFFICE.ratingDate}). These are some of them, word for word.`, buttons: btn('Read all reviews on Google', OFFICE.googleReviews, 'primary') + callBtn(), picture: reviewCards(['calsie']).replace('class="reviews"', 'class="reviews" style="grid-template-columns:1fr"') })
  + section({ head: 'Auto, home and renters clients', body: reviewCards(['aycil', 'henk', 'aycil2']) })
  + section({ alt: true, head: 'Clients with several policies', body: reviewCards(['linda', 'chevy']).replace('class="reviews"', 'class="reviews" style="grid-template-columns:repeat(2,minmax(0,1fr))"') })
  + section({ head: 'Worked with us?', intro: 'A short Google review that mentions your town and your policy helps your neighbors find the office.', body: `<div class="btn-row">${btn('Leave a Google review', OFFICE.googleReviews, 'secondary')}</div>` }),
};

const about = {
  path: '/about', lang: 'en', section: '/about', crumbs: [['Home', '/'], ['About', '/about']],
  title: 'About Calderwood Insurance Agency | Mundelein, IL',
  desc: 'Calderwood Insurance Agency is a family-run agency in Mundelein, IL, founded by Seyda and Casey Calderwood. Licensed in Illinois and Wisconsin.',
  body: hero({ crumbs: crumbs([['Home', '/'], ['About', '/about']]), h1: 'A family-run insurance agency on Lake Street', lead: 'Seyda and Casey Calderwood built this agency to work the way they would want to be treated: one office, people who pick up, and policies explained in a language you are comfortable in.', buttons: quoteBtn() + callBtn(), picture: reviewCards(['chevy']).replace('class="reviews"', 'class="reviews" style="grid-template-columns:1fr"') })
  + section({ head: 'The Calderwood team', intro: 'The licensed agents who work with clients at the Mundelein office.', body: team })
  + section({ alt: true, head: 'Seyda and Casey Calderwood', body: `<div class="split"><div class="prose"><h3 style="margin-top:0">Seyda Calderwood, founder</h3><p>Seyda brings more than two decades in financial services and over five years in insurance to every client meeting. Outside the office she is active in the Rotary Club of Chicago, where she serves in its leadership, and with the Rotary One Foundation as a trustee and board director.</p></div><div class="prose"><h3 style="margin-top:0">Casey Calderwood, founder</h3><p>Casey runs the day-to-day of the agency. As policy strategy advisor he helps families and business owners line up their coverage with their long-term plans, and he is the person many clients call when something changes.</p></div></div>` })
  + section({ head: 'How the office works', body: `<ul class="rows"><li><strong>Languages</strong><p>English, Spanish and Turkish. Ask for your language when you call or on the quote form.</p></li><li><strong>Licenses</strong><p>Licensed in Illinois and Wisconsin for personal and business insurance.</p></li><li><strong>Claims</strong><p>You can start a claim with us in the office, and we stay with you until it is settled.</p></li><li><strong>Ways to reach us</strong><p>Phone and text at ${OFFICE.phone}, email, Zoom, or the office at 529 N Lake St, Mundelein.</p></li></ul>` }),
};

const contact = {
  path: '/contact', lang: 'en', section: '/contact', crumbs: [['Home', '/'], ['Contact', '/contact']],
  title: 'Contact Calderwood Insurance | 529 N Lake St, Mundelein',
  desc: 'Call or text (224) 475-0195, visit 529 N Lake St in Mundelein, or send a message. Office hours Monday to Friday, weekends by appointment.',
  body: `<section class="hero"><div class="wrap"><div class="split"><div data-enter>${crumbs([['Home', '/'], ['Contact', '/contact']])}<h1>Contact Calderwood Insurance in Mundelein</h1><p class="lead">Call or text ${OFFICE.phone}, stop by 529 N Lake St, or send us a message and we will get back to you.</p><ul class="rows"><li><strong>Phone</strong><p><a href="tel:${OFFICE.tel}">${OFFICE.phone}</a></p></li><li><strong>Text</strong><p><a href="sms:${OFFICE.sms}">${OFFICE.phone}</a>, the same number</p></li><li><strong>Office</strong><p>529 N Lake St, Mundelein, IL 60060. <a href="${OFFICE.maps}">Get directions</a></p></li><li><strong>Hours</strong><p>Monday to Thursday 8:30 AM – 5:30 PM, Friday 8:30 AM – 5:00 PM, weekends by appointment</p></li></ul></div>
  <div data-enter><form class="steps-form" data-quote-form data-endpoint="" data-thanks="/thank-you" novalidate><!-- Live site: Web3Forms endpoint -->
  <h2 style="font-size:26px;margin-bottom:16px">Send a message</h2>
  <div class="field"><label for="c-name">Full name</label><input id="c-name" name="name" autocomplete="name" data-check="text" data-name="full name" aria-describedby="ce-name"><p class="field__error" id="ce-name"></p></div>
  <div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" data-check="email" data-name="email" aria-describedby="ce-email"><p class="field__error" id="ce-email"></p></div>
  <div class="field"><label for="c-phone">Phone</label><input id="c-phone" name="phone" type="tel" autocomplete="tel" data-check="phone" data-name="phone number" aria-describedby="ce-phone"><p class="field__error" id="ce-phone"></p></div>
  <div class="field"><label for="c-msg">How can we help?</label><textarea id="c-msg" name="message" data-check="text" data-name="message" aria-describedby="ce-msg"></textarea><p class="field__error" id="ce-msg"></p></div>
  <button class="btn btn--primary" type="submit">Send my message${ICON.arrow}</button><p class="form__status" role="status" data-form-status></p></form></div></div></div></section>`,
};

const privacy = {
  path: '/privacy-policy', lang: 'en', crumbs: [['Home', '/'], ['Privacy policy', '/privacy-policy']],
  title: 'Privacy Policy | Calderwood Insurance Agency',
  desc: 'How Calderwood Insurance Agency in Mundelein collects, uses and protects the information you send through quote and contact forms on calderwoodagency.com.',
  body: section({ body: `${crumbs([['Home', '/'], ['Privacy policy', '/privacy-policy']])}<div class="prose"><h1>Privacy policy</h1><p class="post-meta">Draft for review by the agency before publishing.</p>
  <h2>What we collect</h2><p>When you send a quote request or a message, we receive the details you type: your name, phone number, email address, ZIP code, the insurance you are asking about and anything you add in the message field. The site also uses Google Analytics, which records how visitors use the pages (for example which page you came from) without your name.</p>
  <h2>How we use it</h2><p>We use your details to prepare a quote, to answer your message and to contact you the way you chose. We do not sell your information.</p>
  <h2>Who else sees it</h2><p>Your request reaches the agency through a form service that delivers it to our office email. To prepare a quote, we may share the details you gave us with the insurance company that writes the policy.</p>
  <h2>Text messages</h2><p>If you text us or ask us to text you, we reply from ${OFFICE.phone}. Message and data rates may apply. Tell us at any time if you prefer we stop texting you.</p>
  <h2>Your choices</h2><p>To see, correct or delete the information you sent us, call ${OFFICE.phone} or write to us at the office: 529 N Lake St, Mundelein, IL 60060.</p></div>` }),
};

const thanks = {
  path: '/thank-you', lang: 'en', noindex: true,
  title: 'Thank You | Calderwood Insurance Agency', desc: 'Your request reached the Calderwood office in Mundelein.',
  body: section({ body: `<div class="prose"><h1>Your request is in</h1><p class="lead">The Mundelein office has your details and will contact you the way you chose. If it is urgent, call or text ${OFFICE.phone}.</p><div class="btn-row">${btn('Back to the home page', '/', 'secondary')}</div></div>` }),
};

const redirect = {
  path: '/auto-insurance-mundelein', lang: 'en', noindex: true,
  raw: `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Auto insurance in Mundelein</title><meta name="robots" content="noindex"><link rel="canonical" href="https://www.calderwoodagency.com/insurance/auto"><meta http-equiv="refresh" content="0; url=insurance/auto.html"></head><body><p>This page moved to <a href="/insurance/auto">Auto insurance in Mundelein</a>.</p><!-- Live site: permanent 301 redirect /auto-insurance-mundelein -> /insurance/auto --></body></html>`,
};


const seenImg = new Set();
const credits = {
  path: '/photo-credits', lang: 'en', crumbs: [['Home', '/'], ['Photo credits', '/photo-credits']],
  title: 'Photo Credits | Calderwood Insurance Agency',
  desc: 'Sources and licenses for the photographs used on the Calderwood Insurance Agency website, including Wikimedia Commons, rawpixel and StockSnap images.',
  body: section({ body: `${crumbs([['Home', '/'], ['Photo credits', '/photo-credits']])}<div class="prose"><h1>Photo credits</h1><p>Photographs of Seyda and Casey Calderwood and the logo belong to Calderwood Insurance Agency. The other photographs are used under the licenses below.</p><ul class="credits-list">${Object.values(IMG).filter(i => !seenImg.has(i.src) && seenImg.add(i.src)).map(i => `<li>${esc(i.alt)}: <a href="${i.link}">${esc(i.by)}</a>, ${i.lic}</li>`).join('')}</ul></div>` }),
};

// Preview of the 3D logo tree (not linked from the menu, not indexed)
const treePreview = {
  path: '/tree-3d', lang: 'en', noindex: true, noMap: true,
  title: 'Calderwood tree, 3D preview',
  desc: 'Preview of the Calderwood logo tree modeled in 3D.',
  body: `<section class="tree3sec"><div class="wrap"><h1 class="tree3__title">The Calderwood tree in 3D</h1>
<div class="tree3" data-tree-logo data-palette="original" role="img" aria-label="The Calderwood logo tree as a 3D model"><canvas></canvas></div>
<div class="tree3__tools" role="group" aria-label="Colors"><button type="button" class="btn btn--secondary" data-tree-palette="original" aria-pressed="true">Logo colors</button><button type="button" class="btn btn--secondary" data-tree-palette="site" aria-pressed="false">Site colors</button></div>
</div></section>
<script type="module" src="/assets/tree-logo.js?v=${Date.now()}"></script>
<script>document.querySelectorAll('[data-tree-palette]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('[data-tree-palette]').forEach(function(o){o.setAttribute('aria-pressed',o===b)});document.querySelector('[data-tree-logo]').dispatchEvent(new CustomEvent('tree:palette',{detail:b.dataset.treePalette}))})})</script>`
};

export default [treePreview, credits, home, insuranceHub, areas, getQuote, reviews, about, contact, privacy, thanks, redirect];
