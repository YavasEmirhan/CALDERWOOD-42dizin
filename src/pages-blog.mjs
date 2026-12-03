import { OFFICE } from './data.mjs';
import { section, crumbs, quoteBtn, callBtn, btn, esc } from './lib.mjs';

const SITE = 'https://www.calderwoodagency.com';
const POSTS = [];

function post(c) {
  const cr = [['Home', '/'], ['Blog', '/blog'], [c.short, c.path]];
  POSTS.push(c);
  const sources = c.sources ? `<div class="sources"><h2 style="font-size:18px;margin:0 0 8px">Sources</h2><ol>${c.sources.map(([l, u]) => `<li><a href="${u}">${l}</a></li>`).join('')}</ol></div>` : '';
  return {
    path: c.path, lang: 'en', section: '/blog', crumbs: cr, alt: c.alt, title: c.title, desc: c.desc, ogType: 'article',
    schema: [{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: c.h1, description: c.desc, datePublished: '2026-12-08', inLanguage: 'en-US', author: { '@type': 'Organization', name: 'Calderwood Insurance Agency' }, publisher: { '@id': SITE + '/#agency' }, mainEntityOfPage: SITE + c.path }],
    body: `<section class="section"><div class="wrap">${crumbs(cr)}<div class="split split--wide"><article class="prose"><span class="tag">${c.tag}</span><h1 style="margin:12px 0 16px">${c.h1}</h1><p class="post-meta">Calderwood Insurance Agency, Mundelein · December 2026</p>${c.body}${sources}</article>
    <aside><div class="aside-card"><h2>${c.asideH}</h2><p class="muted">${c.asideP}</p>${quoteBtn('en', c.cta)}${callBtn()}<p class="muted" style="margin-top:20px;font-size:15px">Related: <a href="${c.related[1]}">${c.related[0]}</a></p></div></aside></div></div></section>`,
  };
}

const p1 = post({
  path: '/blog/illinois-car-insurance-requirements', short: 'Illinois car insurance requirements', tag: 'Auto', alt: { en: '/blog/illinois-car-insurance-requirements', es: '/es/blog/requisitos-seguro-de-auto-illinois' },
  title: 'Illinois Car Insurance Requirements, Explained | Calderwood',
  desc: 'What Illinois requires on every car policy (25/50/20 and uninsured motorist), what the minimum leaves out and how much coverage most drivers carry.',
  h1: 'Illinois car insurance requirements, in plain English',
  teaser: 'What 25/50/20 means, why uninsured motorist coverage is required and what the minimum leaves out.',
  asideH: 'Check your limits', asideP: 'Send us your declarations page and we will tell you where you stand against the minimum and what higher limits would cost.', cta: 'Get an auto quote', related: ['Auto insurance in Mundelein', '/insurance/auto'],
  body: `<p class="lead">Every car registered in Illinois must carry liability insurance and uninsured motorist coverage. The legal minimum is written as 25/50/20. Here is what those numbers mean and why most of our clients carry more.</p>
  <h2>What 25/50/20 means</h2><ul><li><strong>$25,000</strong> for injuries to one person in an accident you cause</li><li><strong>$50,000</strong> for all injuries in that accident</li><li><strong>$20,000</strong> for damage to other people’s property, usually their car</li></ul>
  <h2>Uninsured motorist coverage is required too</h2><p>Illinois also requires uninsured motorist coverage for bodily injury, at the same limits as your liability. It pays for your injuries when the driver who hit you has no insurance. If you buy uninsured motorist limits above the minimum, underinsured motorist coverage is added as well, for drivers who have some insurance but not enough.</p>
  <h2>What the minimum does not cover</h2><p>A minimum policy pays other people. It does not repair your own car. For that you need collision (crashes) and comprehensive (theft, hail, deer, fire). If your car is financed or leased, the lender almost always requires both.</p>
  <div class="callout"><p>$20,000 of property damage coverage can run out in one crash with a newer SUV. Anything above your limit can become your bill.</p></div>
  <h2>What most families carry</h2><p>There is no single right number, but many of our clients choose liability limits several times the minimum, with uninsured motorist coverage to match. The step up often costs less than people expect. We price two or three options side by side so you can decide.</p>
  <h2>If you drive without insurance</h2><p>Illinois checks insurance on registered vehicles, and driving without it can bring fines and a suspension. The Illinois Secretary of State lists the current penalties.</p>`,
  sources: [['Illinois Secretary of State', 'https://www.ilsos.gov/'], ['Insurify, Illinois car insurance requirements in 2026', 'https://insurify.com/car-insurance/illinois/minimum-requirements/']],
});

const p2 = post({
  path: '/blog/does-home-insurance-cover-frozen-pipes', short: 'Frozen pipes and home insurance', tag: 'Home',
  title: 'Does Home Insurance Cover Frozen Pipes? | Calderwood',
  desc: 'When a burst pipe is covered by homeowners insurance, when it is not, and how to protect an Illinois house before the next cold snap.',
  h1: 'Does home insurance cover frozen pipes?',
  teaser: 'When a burst pipe is covered, when it is not, and what to do before the next cold snap.',
  asideH: 'Not sure about your policy?', asideP: 'We will read the water damage part of your policy with you and tell you what an add-on would cost.', cta: 'Get a home quote', related: ['Home insurance in Mundelein', '/insurance/home'],
  body: `<p class="lead">Usually, yes, when the damage is sudden. A pipe freezes, bursts and floods the kitchen: most homeowners policies pay for the water damage, minus your deductible. There are a few exceptions worth knowing before January.</p>
  <h2>What is usually covered</h2><ul><li>Water damage to floors, walls, ceilings and belongings from a pipe that bursts suddenly</li><li>Tearing out and replacing the part of the wall or floor needed to reach the pipe</li><li>Hotel costs if the house cannot be lived in during repairs</li></ul>
  <h2>What may not be covered</h2><ul><li><strong>Neglect.</strong> Many policies exclude freezing in a house left without heat, unless you kept the heat on or shut off and drained the water.</li><li><strong>Slow leaks.</strong> Damage that built up over weeks or months is usually excluded.</li><li><strong>The pipe itself.</strong> Some policies pay for the water damage but not for fixing the pipe.</li><li><strong>Water backup.</strong> Water coming up from a floor drain or a failed sump pump needs a separate add-on.</li></ul>
  <h2>Before the next cold snap</h2><ol><li>Keep the heat at 55°F or higher, even when you travel.</li><li>Open cabinet doors under sinks on outside walls during very cold nights.</li><li>Disconnect garden hoses and shut off outside faucets.</li><li>Know where your main water shut-off is.</li><li>If you leave for more than a few days, ask someone to check the house.</li></ol>
  <div class="callout"><p>If a pipe bursts: shut off the water, take photos, start drying, and call us. We can start the claim with you in the office.</p></div>`,
});

const p3 = post({
  path: '/blog/do-i-need-renters-insurance-illinois', short: 'Renters insurance in Illinois', tag: 'Renters',
  title: 'Do I Need Renters Insurance in Illinois? | Calderwood',
  desc: 'Renters insurance is not required by Illinois law, but many leases require it. What it covers, what it costs to think about and how much to buy.',
  h1: 'Do I need renters insurance in Illinois?',
  teaser: 'Not required by state law, but often by the lease. What it covers and how much to buy.',
  asideH: 'Match your lease', asideP: 'Send us the insurance part of your lease and we will quote a policy that meets it.', cta: 'Get a renters quote', related: ['Renters insurance in Mundelein', '/insurance/renters'],
  body: `<p class="lead">Illinois law does not require renters insurance. Your lease might. Many landlords and property managers in Lake County and Chicago now ask for proof of coverage with a minimum liability amount before you get the keys.</p>
  <h2>Why it matters even when it is not required</h2><p>The landlord’s insurance covers the building. It does not pay for your laptop after a break-in, your clothes after a fire, or the damage when your bathtub overflows into the apartment below. Renters insurance does all three.</p>
  <h2>The three parts of a policy</h2><ul><li><strong>Personal property:</strong> your belongings, at home and away</li><li><strong>Liability:</strong> injuries to guests and damage you cause to others</li><li><strong>Loss of use:</strong> a place to stay if the apartment becomes unlivable after a covered loss</li></ul>
  <h2>How much to buy</h2><p>Walk through your apartment and add up what it would cost to replace everything: furniture, electronics, clothes, kitchen. Most people reach $20,000 or more faster than they expect. For liability, follow the lease, and if it does not say, start the conversation at $100,000.</p>
  <h2>It can lower your car insurance</h2><p>Many companies give a discount when renters and auto insurance are on the same account. We quote it both ways so you see the real difference.</p>`,
});

const p4 = post({
  path: '/blog/home-insurance-renewal-went-up-illinois', short: 'Home insurance renewal went up', tag: 'Home',
  title: 'Home Insurance Renewal Went Up in Illinois? What to Check',
  desc: 'Illinois home insurance prices rose sharply in recent years. Five things to check before you sign a higher renewal, from dwelling limits to deductibles.',
  h1: 'Your home insurance renewal went up. What to check first',
  teaser: 'Five things to look at before you sign the renewal, from dwelling limits to the deductible.',
  asideH: 'Bring us your renewal', asideP: 'We go through the renewal line by line and show you where the money goes, in English, Spanish or Turkish.', cta: 'Get a home quote', related: ['Home insurance in Mundelein', '/insurance/home'],
  body: `<p class="lead">If your renewal letter this winter came with a bigger number, you are not alone. LendingTree’s 2026 home insurance report found Illinois average home insurance rates rose 68% over five years, one of the largest increases in the country. Before you sign, check these five things.</p>
  <h2>1. The dwelling limit</h2><p>This is what it would cost to rebuild your house today. It often rises automatically with building costs, and it drives most of the price. Make sure it is right, not just bigger.</p>
  <h2>2. The deductible</h2><p>A higher deductible lowers the premium. If you could pay $2,500 from savings after a loss, it may be worth comparing against $1,000.</p>
  <h2>3. Coverage you pay for and do not use</h2><p>Scheduled items you sold, a detached structure you removed, add-ons from years ago. Small lines add up.</p>
  <h2>4. Updates to the house</h2><p>A new roof, new plumbing or an updated electrical panel can change the price. Tell your agent; the company may not know.</p>
  <h2>5. Home and auto on one account</h2><p>If your car is insured somewhere else, a bundled quote is the fastest comparison to make.</p>
  <div class="callout"><p>Starting July 1, 2027, a new Illinois law requires insurers to give 60 days’ notice before renewal increases above 10%. Until then, read your renewal the day it arrives.</p></div>`,
  sources: [['InsuranceNewsNet, Illinois has seen one of the greatest increases in home insurance rates (July 2026)', 'https://insurancenewsnet.com/oarticle/illinois-has-seen-1-of-greatest-increases-in-home-insurance-rates-heres-why'], ['InsuranceNewsNet, coverage of the Illinois rate review law (October 2026)', 'https://insurancenewsnet.com/oarticle/state-farm-raising-illinois-homeowners-insurance-rates-by-8']],
});

const p5 = post({
  path: '/blog/new-illinois-insurance-rate-law', short: 'New Illinois insurance rate law', tag: 'Illinois',
  title: 'The New Illinois Insurance Rate Law, Explained | Calderwood',
  desc: 'Illinois’ 2026 law lets the Department of Insurance review home and auto rate increases and requires 60 days’ notice of big renewals. What changes and when.',
  h1: 'The new Illinois insurance rate law: what changes for you',
  teaser: 'The state can now review home and auto rate increases. What changes, and when.',
  asideH: 'Questions about your rate?', asideP: 'Call the office and we will look at your renewal history with you.', cta: 'Get a quote', related: ['Insurance agency for Illinois', '/insurance-agency-illinois'],
  body: `<p class="lead">In August 2026 Governor Pritzker signed legislation that gives the Illinois Department of Insurance more say over home and auto insurance rates. Here is what it does, based on news coverage of the law.</p>
  <h2>What the law does</h2><ul><li>The Department of Insurance can review homeowners rate increases and challenge ones it finds excessive, inadequate or unfairly discriminatory.</li><li>Insurers must tell customers 60 days before a renewal increase above 10%.</li><li>Similar rules apply to auto insurance rate increases.</li></ul>
  <h2>When it starts</h2><p>Both parts take effect on July 1, 2027. Renewals before that date follow the old rules.</p>
  <h2>What it does not do</h2><p>The law does not freeze prices or set them. Rates can still go up; the state gets more power to question increases, and you get more warning.</p>
  <h2>What to do now</h2><p>Read your renewal the day it arrives, compare it with last year’s declarations page, and ask your agent what changed. That is the same advice before and after July 2027.</p>`,
  sources: [['InsuranceNewsNet / Chicago Tribune, October 2026', 'https://insurancenewsnet.com/oarticle/state-farm-raising-illinois-homeowners-insurance-rates-by-8'], ['Insurify, Illinois puts the brakes on unchecked home and auto rate hikes', 'https://insurify.com/car-insurance/news/new-illinois-regulation/']],
});

const p6 = post({
  path: '/blog/bundle-home-and-auto-insurance', short: 'Bundling home and auto', tag: 'Home and auto',
  title: 'Should You Bundle Home and Auto Insurance? | Calderwood',
  desc: 'How bundling home and auto insurance works, when it saves money, when it does not, and how to compare a bundle fairly.',
  h1: 'Should you bundle home and auto insurance?',
  teaser: 'When putting both policies on one account saves money, and when it does not.',
  asideH: 'See the price both ways', asideP: 'We quote your home and car together and separately so you can see the difference in dollars.', cta: 'Get a bundle quote', related: ['Auto insurance in Mundelein', '/insurance/auto'],
  body: `<p class="lead">Bundling means insuring your home (or apartment) and your car with the same company. Most companies give a discount for it, and for many families it is the biggest single discount available.</p>
  <h2>Why it usually saves money</h2><p>Companies prefer customers with more than one policy, and price them accordingly. The discount can apply to the home policy, the auto policy or both.</p>
  <h2>Other reasons people bundle</h2><ul><li>One renewal date and one contact person</li><li>Matching liability limits, which an umbrella policy usually needs</li><li>One claim for a single event, such as a storm that damages the house and the car</li></ul>
  <h2>When a bundle is not the cheapest</h2><p>A high-risk driver or a house with an old roof can change the math. The only way to know is to price it both ways, which we do on every quote.</p>
  <h2>Renters count too</h2><p>Renters insurance with your car often brings a discount as well, sometimes larger than the renters policy costs.</p>`,
});

const p7 = post({
  path: '/blog/what-is-umbrella-insurance', short: 'What is umbrella insurance', tag: 'Liability',
  title: 'What Is Umbrella Insurance and Who Needs It? | Calderwood',
  desc: 'Umbrella insurance adds liability coverage above your home and auto policies. What it covers, what it does not and who should consider it.',
  h1: 'What is umbrella insurance, and who needs it?',
  teaser: 'Extra liability above your home and auto policies, and who should consider it.',
  asideH: 'Is umbrella right for you?', asideP: 'We look at your home and auto limits and tell you what an umbrella would add and cost.', cta: 'Get an umbrella quote', related: ['Umbrella insurance', '/insurance/umbrella'],
  body: `<p class="lead">An umbrella policy is extra liability insurance. It sits on top of your home and auto policies and pays when a claim against you is bigger than their limits.</p>
  <h2>An example</h2><p>Your auto policy has a $250,000 liability limit. You cause a crash and the injured driver’s costs and lawsuit reach $600,000. Without an umbrella, the $350,000 above your limit can come from your savings, your home equity or future wages. A $1 million umbrella would pay it.</p>
  <h2>What it covers</h2><ul><li>Injuries and damage you cause with a car, above your auto limit</li><li>Injuries on your property, above your home limit</li><li>Many policies also include some lawsuits such as libel or slander, and legal defense costs</li></ul>
  <h2>What it does not cover</h2><p>Your own injuries, damage to your own car or house, and business activities (those need business insurance).</p>
  <h2>Who should consider it</h2><ul><li>Families with teenage drivers</li><li>Homes with a pool, trampoline or dog</li><li>Owners of rental property or a boat</li><li>Anyone with savings or a home to protect</li></ul>`,
});

const blogIndex = {
  path: '/blog', lang: 'en', section: '/blog', crumbs: [['Home', '/'], ['Blog', '/blog']],
  title: 'Insurance Guides for Illinois Families | Calderwood Blog',
  desc: 'Plain-English guides to auto, home, renters and umbrella insurance in Illinois from the Calderwood Insurance office in Mundelein.',
  body: section({ body: `${crumbs([['Home', '/'], ['Blog', '/blog']])}<div class="section-head"><h1>Insurance guides for Illinois drivers and homeowners</h1><p class="muted">Short answers to the questions we hear most at the desk in Mundelein. Every guide is reviewed by the agency before it goes live.</p></div><div class="posts">${POSTS.map(c => `<a class="post" href="${c.path}"><span class="tag">${c.tag}</span><h2>${c.h1}</h2><p>${c.teaser}</p></a>`).join('')}<a class="post" href="/es/blog/requisitos-seguro-de-auto-illinois" lang="es"><span class="tag">Español</span><h2>Requisitos del seguro de auto en Illinois</h2><p>Qué significa 25/50/20 y qué cubre el mínimo, en español.</p></a></div>` }),
};

export default [blogIndex, p1, p2, p3, p4, p5, p6, p7];
