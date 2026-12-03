import { OFFICE, ICON } from './data.mjs';
import { photo, hero, section, crumbs, quoteStarter, reviewCards, faq, faqSchema, lawCard, quoteBtn, callBtn, btn, ratingFact, areasMap } from './lib.mjs';

const one = (k) => reviewCards([k]).replace('class="reviews"', 'class="reviews" style="grid-template-columns:1fr"');
const linkRow = (items) => `<div class="towns">${items.map(([l, p]) => `<a class="town" href="${p}"><strong>${l}</strong><span aria-hidden="true">→</span></a>`).join('')}</div>`;

function townPage(c) {
  const cr = [['Home', '/'], ['Areas', '/areas'], [c.crumb, c.path]];
  return {
    path: c.path, lang: 'en', section: '/areas', crumbs: cr, title: c.title, desc: c.desc,
    schema: [faqSchema(c.faq)],
    body: hero({ crumbs: crumbs(cr), h1: c.h1, lead: c.lead, buttons: quoteBtn('en', c.cta) + callBtn(), facts: [ratingFact(), `${ICON.pin} Office: 529 N Lake St, Mundelein`], picture: photo(c.img) })
      + section({ id: 'local', head: c.localH, intro: c.localI, body: `<div class="split"><div class="prose">${c.local}</div><div>${c.side || one(c.review)}</div></div>` })
      + section({ id: 'service', alt: true, head: c.serviceH || `How we work with ${c.town} clients`, body: `<ul class="rows">${c.service.map(([h, p]) => `<li><strong>${h}</strong><p>${p}</p></li>`).join('')}</ul>` })
      + section({ id: 'questions', head: `Questions from ${c.town}`, body: faq(c.faq) })
      + section({ id: 'related', alt: true, head: 'Related pages', body: linkRow(c.related) }),
  };
}

const visit = (town) => [
  ['In the office', `Our office at 529 N Lake St in Mundelein is the closest Calderwood desk to ${town}, with parking out front.`],
  ['By phone or text', `Call or text ${OFFICE.phone}. Most quotes are done in one conversation.`],
  ['By email and Zoom', 'Documents by email and signing over Zoom when you cannot come in.'],
  ['In your language', 'English, Spanish or Turkish. Tell us which when you call.'],
];

const libHome = townPage({
  path: '/home-insurance-libertyville', img: 'libertyville', town: 'Libertyville', crumb: 'Home insurance, Libertyville',
  title: 'Home Insurance in Libertyville, IL | Calderwood Insurance',
  desc: 'Home insurance for Libertyville homeowners from Calderwood Insurance, the family-run agency next door in Mundelein. Call or text (224) 475-0195.',
  h1: 'Home insurance in Libertyville, IL',
  lead: 'Libertyville sits right next to Mundelein, and many of our homeowner clients live there. We set the rebuilding cost, the deductible and the add-ons for your house, and keep your car on the same account if you want.',
  cta: 'Get a home quote', pre: ['home'],
  localH: 'What we check on a Libertyville home', localI: 'The same questions decide whether a policy pays in full after a loss.',
  local: `<p>Many Libertyville houses were built decades ago and updated since. That matters for insurance: the roof’s age, the plumbing and the electrical panel all change the price and sometimes what the company will cover.</p><p>The other big one is the dwelling limit. It should match what it would cost to rebuild the house today, which can be very different from what it sold for. We work it out with you instead of copying last year’s number.</p><p>For finished basements, we always ask about water backup coverage. A standard policy does not cover water that backs up through a drain or a failed sump pump unless you add it.</p>`,
  review: 'henk',
  service: visit('Libertyville'),
  faq: [
    ['Do you insure homes in Libertyville even though the office is in Mundelein?', 'Yes. Libertyville is next door, and our agents are licensed in all of Illinois and Wisconsin.'],
    ['Does my home insurance cover a flooded basement?', 'Not from rising water: that needs flood insurance. Water backup from a drain or sump pump needs its own add-on. We check both.'],
    ['Can I bundle my car with my Libertyville home?', 'Yes, and it usually lowers the total. We show the price both ways.'],
  ],
  related: [['Home insurance', '/insurance/home'], ['Auto insurance, Libertyville', '/auto-insurance-libertyville'], ['Frozen pipes and home insurance', '/blog/does-home-insurance-cover-frozen-pipes'], ['Renewal went up: what to check', '/blog/home-insurance-renewal-went-up-illinois']],
});

const libAuto = townPage({
  path: '/auto-insurance-libertyville', img: 'homesnow', town: 'Libertyville', crumb: 'Auto insurance, Libertyville',
  title: 'Auto Insurance in Libertyville, IL | Calderwood Insurance',
  desc: 'Car insurance for Libertyville drivers from Calderwood Insurance in neighboring Mundelein. Real people, three languages, more than one price.',
  h1: 'Auto insurance in Libertyville, IL',
  lead: 'Libertyville drivers come to our office on Lake Street for car insurance that is explained, not just sold. We compare limits and deductibles with you and add the family’s other cars and drivers to one account.',
  cta: 'Get an auto quote', pre: ['auto'],
  localH: 'Car insurance questions we hear from Libertyville families', localI: 'Most of them come up when something in the household changes.',
  local: `<p><strong>A teenager gets a license.</strong> Adding a young driver to the family policy is almost always cheaper than a separate policy, and we look for good-student and driver-training discounts.</p><p><strong>Commuting changes.</strong> Driving less, working from home or switching to the train can lower the premium. Tell us how you use each car.</p><p><strong>A new or leased car.</strong> Lenders and lease companies require collision and comprehensive, and a new car may need gap coverage. We check the paperwork with you.</p>`,
  side: `<div>${lawCard('en')}</div>`,
  service: visit('Libertyville'),
  faq: [
    ['What car insurance do I need in Libertyville?', 'Illinois requires 25/50/20 liability and uninsured motorist coverage. Most families also carry collision and comprehensive and higher liability limits.'],
    ['Is it cheaper to add my teen to my policy?', 'Usually, yes. We quote both options so you can see.'],
    ['Can I do everything by phone?', 'Yes. Quote by phone or text, documents by email, signing over Zoom if you prefer.'],
  ],
  related: [['Auto insurance', '/insurance/auto'], ['Home insurance, Libertyville', '/home-insurance-libertyville'], ['Illinois car insurance requirements', '/blog/illinois-car-insurance-requirements'], ['Bundling home and auto', '/blog/bundle-home-and-auto-insurance']],
});

const vh = townPage({
  path: '/auto-insurance-vernon-hills', img: 'vernonhills', town: 'Vernon Hills', crumb: 'Auto insurance, Vernon Hills',
  title: 'Auto Insurance in Vernon Hills, IL | Calderwood Insurance',
  desc: 'Car insurance for Vernon Hills drivers from a family-run Mundelein agency. Leases, new cars, teen drivers. Call or text (224) 475-0195.',
  h1: 'Auto insurance in Vernon Hills, IL',
  lead: 'For Vernon Hills drivers we handle the whole picture: a leased car, a new driver in the house, a second car for the commute. One agency, one contact person and coverage explained in English, Spanish or Turkish.',
  cta: 'Get an auto quote', pre: ['auto'],
  localH: 'Leased and financed cars in Vernon Hills', localI: 'The finance paperwork sets part of your coverage before we do.',
  local: `<p>If your car is leased or financed, the contract usually requires collision and comprehensive, often with a maximum deductible. We read those terms first so the policy meets them on day one.</p><p>A new car can lose value faster than the loan goes down. Gap coverage pays the difference between what you owe and what the car is worth if it is totaled. We tell you when it makes sense and when it does not.</p><p>When the loan is paid off, call us. That is the right moment to look at the deductible again.</p>`,
  review: 'aycil',
  service: visit('Vernon Hills'),
  faq: [
    ['Do I need full coverage on a leased car?', 'Almost always. Leases require collision and comprehensive, and often set liability limits higher than the state minimum.'],
    ['What is gap insurance?', 'It covers the difference between the car’s value and what you still owe if the car is totaled or stolen.'],
    ['Can you insure my home in Vernon Hills too?', 'Yes. Putting home or renters insurance with your car usually lowers the price.'],
  ],
  related: [['Auto insurance', '/insurance/auto'], ['Auto insurance, Libertyville', '/auto-insurance-libertyville'], ['Bundling home and auto', '/blog/bundle-home-and-auto-insurance'], ['Renters insurance', '/insurance/renters']],
});

const gl = townPage({
  path: '/auto-insurance-grayslake', img: 'grayslake', town: 'Grayslake', crumb: 'Auto insurance, Grayslake',
  title: 'Auto Insurance in Grayslake, IL | Calderwood Insurance',
  desc: 'Car insurance for Grayslake drivers from Calderwood Insurance in Mundelein. Winter driving, deer collisions, comprehensive and more.',
  h1: 'Auto insurance in Grayslake, IL',
  lead: 'Grayslake is a short drive north of our Mundelein office. We set up car insurance for the roads you actually drive: winter commutes, open stretches with deer and the trips into Chicago.',
  cta: 'Get an auto quote', pre: ['auto'],
  localH: 'Coverage that fits northern Lake County roads', localI: 'Two parts of a policy people skip and later wish they had.',
  local: `<p><strong>Comprehensive.</strong> Hitting a deer is covered by comprehensive, not collision. With forest preserves and open land around Grayslake, it is one of the claims we see most often in fall and early winter.</p><p><strong>Roadside and rental.</strong> A tow in January and a rental car while yours is repaired cost little to add and a lot to pay for yourself.</p><p>We also look at higher liability limits. The state minimum of $20,000 for property damage does not go far after a crash with a newer car.</p>`,
  review: 'chevy',
  service: visit('Grayslake'),
  faq: [
    ['Is hitting a deer covered by car insurance?', 'Yes, under comprehensive coverage, after your deductible. Liability-only policies do not cover damage to your own car.'],
    ['What is the minimum car insurance in Illinois?', '25/50/20 liability plus uninsured motorist coverage at the same injury limits.'],
    ['Do you write policies in Grayslake by phone?', 'Yes. Most Grayslake clients never need to come in, though the office is close.'],
  ],
  related: [['Auto insurance', '/insurance/auto'], ['Illinois car insurance requirements', '/blog/illinois-car-insurance-requirements'], ['Motorcycle insurance', '/insurance/motorcycle']],
});

const lz = townPage({
  path: '/home-insurance-lake-zurich', img: 'lakezurich', town: 'Lake Zurich', crumb: 'Home insurance, Lake Zurich',
  title: 'Home Insurance in Lake Zurich, IL | Calderwood Insurance',
  desc: 'Home insurance for Lake Zurich homeowners, including flood and water backup questions. Calderwood Insurance, Mundelein. (224) 475-0195.',
  h1: 'Home insurance in Lake Zurich, IL',
  lead: 'Lake Zurich homes near the water come with questions a standard policy does not answer: flood, water backup, docks and boats. We go through each one before you sign.',
  cta: 'Get a home quote', pre: ['home'],
  localH: 'Water, docks and boats on a Lake Zurich policy', localI: 'The three gaps we check first for homes near the lake.',
  local: `<p><strong>Flood.</strong> Rising water from a lake or heavy rain is excluded from every standard home policy. Flood insurance is a separate policy, and there is usually a waiting period before it starts, so it cannot be bought the day the water rises.</p><p><strong>Water backup.</strong> Water coming up through a floor drain or from a failed sump pump needs its own add-on.</p><p><strong>Docks and boats.</strong> A home policy may cover a small boat or a dock only up to a low limit. Most boats need a boat policy.</p>`,
  review: 'linda',
  service: visit('Lake Zurich'),
  faq: [
    ['Do I need flood insurance in Lake Zurich?', 'Your lender requires it only in certain flood zones, but water does not follow the map. We look up your zone and talk through the risk.'],
    ['Is my boat covered by home insurance?', 'Usually only small boats up to a low limit. See our boat insurance page.'],
    ['Does homeowners insurance cover sump pump failure?', 'Only with a water backup add-on. We recommend it for most finished basements.'],
  ],
  related: [['Home insurance', '/insurance/home'], ['Boat insurance', '/insurance/boat'], ['Frozen pipes and home insurance', '/blog/does-home-insurance-cover-frozen-pipes']],
});

const chicago = townPage({
  path: '/insurance-agent-chicago', img: 'chicago', town: 'Chicago', crumb: 'Insurance agent, Chicago',
  title: 'Insurance Agent for Chicago Families | Calderwood Insurance',
  desc: 'A licensed Illinois insurance agency serving Chicago by phone, text and Zoom, in English, Spanish and Turkish. Auto, renters, home and life.',
  h1: 'Insurance agent for Chicago, by phone, text and Zoom',
  lead: 'Our office is in Mundelein, about 35 miles northwest of Chicago, and many of our clients live in Chicago. We quote, sign and service policies by phone, text, email and Zoom, in English, Spanish and Turkish.',
  cta: 'Get a quote', pre: ['auto', 'renters'],
  serviceH: 'How Chicago clients work with us',
  localH: 'What Chicago clients ask us for', localI: 'City life changes what a policy should include.',
  local: `<p><strong>Renters insurance</strong> for apartments and condos, often required by the lease. We match the liability amount your landlord asks for.</p><p><strong>Auto insurance</strong> with comprehensive for street parking, where theft, vandalism and falling debris are the common claims, and uninsured motorist coverage at strong limits.</p><p><strong>Insurance in your language.</strong> Chicago’s Turkish and Spanish-speaking families can go through every page of a policy in their own language with us.</p><p>Seyda Calderwood serves in the leadership of the Rotary Club of Chicago.</p>`,
  review: 'chevy',
  service: [['By phone or text', `Call or text ${OFFICE.phone}. Most Chicago quotes are done in one conversation.`], ['By Zoom', 'Go through the policy on screen and sign without leaving the city.'], ['In the office', 'Come up to 529 N Lake St in Mundelein if you would rather meet.'], ['Licensed in Illinois', 'Our agents are licensed in Illinois and Wisconsin.']],
  faq: [
    ['Can a Mundelein agency insure me in Chicago?', 'Yes. An Illinois license covers the whole state. Distance only changes how we meet, not what we can write.'],
    ['Do you speak Turkish?', 'Yes. Our team works in English, Spanish and Turkish. See our Turkish page for details.'],
    ['Is renters insurance required in Chicago?', 'Not by law, but many leases require it. Send us the lease requirement and we will match it.'],
  ],
  related: [['Renters insurance', '/insurance/renters'], ['Auto insurance', '/insurance/auto'], ['Türkçe sigorta hizmeti', '/tr'], ['Seguro en español', '/es'], ['Insurance agency for all of Illinois', '/insurance-agency-illinois']],
});

const illinois = townPage({
  path: '/insurance-agency-illinois', img: 'halfday', town: 'Illinois', crumb: 'Insurance agency, Illinois',
  title: 'Illinois Insurance Agency, Licensed in IL & WI | Calderwood',
  desc: 'Calderwood Insurance Agency writes auto, home, renters, life and business insurance across Illinois and Wisconsin, from Mundelein, by phone and Zoom.',
  h1: 'Insurance agency serving all of Illinois',
  lead: 'From our office in Mundelein we insure families and small businesses across Illinois, and in Wisconsin too. Distance does not change the service: one contact person, three languages and every option explained.',
  cta: 'Get a quote', pre: ['auto', 'home'],
  serviceH: 'How we work with clients across Illinois',
  localH: 'Illinois rules worth knowing', localI: 'A few state-specific facts that change what you buy.',
  local: `<p><strong>Auto insurance is required.</strong> Every registered car needs 25/50/20 liability and uninsured motorist coverage at the same injury limits.</p><p><strong>Home insurance prices have risen fast.</strong> Many Illinois homeowners saw large renewal increases in the last few years. A new law signed in August 2026 lets the Illinois Department of Insurance review home and auto rate increases and requires 60 days’ notice before renewal increases above 10%. It takes effect on July 1, 2027.</p><p><strong>Flood is never in a home policy.</strong> It is a separate policy everywhere in the state.</p>`,
  side: `<div>${areasMap()}</div>`,
  service: [['By phone or text', `Call or text ${OFFICE.phone}.`], ['By email and Zoom', 'Documents by email, signing over Zoom.'], ['In the office', '529 N Lake St, Mundelein, IL 60060.'], ['Two states', 'Our agents are licensed in Illinois and Wisconsin.']],
  faq: [
    ['Can you insure me if I live far from Mundelein?', 'Yes. We work with clients across Illinois and Wisconsin by phone, text, email and Zoom.'],
    ['What changes with the new Illinois insurance law?', 'From July 1, 2027 the state can review home and auto rate increases, and insurers must give 60 days’ notice of renewal increases above 10%. See our blog post for more.'],
    ['Do you offer business insurance outside Lake County?', 'Yes, for small businesses across Illinois and Wisconsin.'],
  ],
  related: [['New Illinois insurance rate law', '/blog/new-illinois-insurance-rate-law'], ['Illinois car insurance requirements', '/blog/illinois-car-insurance-requirements'], ['Insurance agent for Chicago', '/insurance-agent-chicago'], ['Business insurance', '/insurance/business']],
});

export default [libHome, libAuto, vh, gl, lz, chicago, illinois];
