import { OFFICE } from './data.mjs';
import { hero, section, crumbs, quoteStarter, reviewCards, faq, faqSchema, steps, lawCard, quoteBtn, callBtn, btn, ratingFact, esc } from './lib.mjs';
import { ICON } from './data.mjs';

const one = (k) => reviewCards(k).replace('class="reviews"', 'class="reviews" style="grid-template-columns:repeat(' + k.length + ',minmax(0,1fr))"');

function productPage(c) {
  const cr = [['Home', '/'], ['Insurance', '/insurance'], [c.crumb, c.path]];
  const rows = `<ul class="rows">${c.cover.map(([h, p]) => `<li><strong>${h}</strong><p>${p}</p></li>`).join('')}</ul>`;
  const related = `<div class="towns">${c.related.map(([l, p]) => `<a class="town" href="${p}"><strong>${l}</strong><span aria-hidden="true">→</span></a>`).join('')}</div>`;
  return {
    path: c.path, lang: 'en', section: '/insurance', alt: c.alt, crumbs: cr,
    title: c.title, desc: c.desc,
    schema: [faqSchema(c.faq), { '@context': 'https://schema.org', '@type': 'Service', serviceType: c.crumb, provider: { '@id': 'https://www.calderwoodagency.com/#agency' }, areaServed: ['Mundelein, IL', 'Lake County, IL', 'Illinois', 'Wisconsin'] }],
    body: hero({ crumbs: crumbs(cr), h1: c.h1, lead: c.lead, buttons: quoteBtn('en', c.cta) + callBtn(), facts: [ratingFact(), `${ICON.globe} English, Español, Türkçe`], picture: c.picture || quoteStarter('en', { pre: [c.id] }) })
      + section({ id: 'coverage', head: c.coverH, intro: c.coverI, body: rows })
      + (c.more ? section({ id: 'more', alt: true, head: c.more[0], intro: c.more[1], body: `<div class="split"><div class="prose">${c.more[2]}</div><div>${c.more[3] || ''}</div></div>` }) : '')
      + (c.extra || '')
      + section({ id: 'how', alt: !c.extraAlt && !c.more, head: `How we quote ${c.crumb.toLowerCase()}`, intro: c.ask, body: steps('en', c.crumb.toLowerCase().replace(' insurance', ' policy')) })
      + (c.reviews ? section({ id: 'reviews', head: 'From our Google reviews', body: one(c.reviews) }) : '')
      + section({ id: 'questions', alt: !!c.reviews, head: `${c.crumb} questions we hear at the desk`, body: faq(c.faq) })
      + section({ id: 'related', head: 'Related pages', body: related }),
  };
}

const auto = productPage({
  id: 'auto', path: '/insurance/auto', crumb: 'Auto insurance', alt: { en: '/insurance/auto', es: '/es/seguro-de-auto-mundelein' },
  title: 'Auto Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Car insurance from a local Mundelein agency. Liability, collision, comprehensive and uninsured motorist coverage. Call or text (224) 475-0195.',
  h1: 'Auto insurance in Mundelein, IL',
  lead: 'Calderwood Insurance Agency writes car insurance for drivers in Mundelein and across Illinois and Wisconsin, from our office at 529 N Lake St. We go through each coverage with you, in English, Spanish or Turkish, and show you more than one price.',
  cta: 'Get an auto quote', picture: lawCard('en'),
  coverH: 'What a car insurance policy covers', coverI: 'The first two are what Illinois requires. The rest protect your own car and your own wallet.',
  cover: [
    ['Liability', 'Pays for injuries and damage you cause to other people and their property. Illinois requires at least 25/50/20; we usually suggest higher limits.'],
    ['Uninsured and underinsured motorist', 'Pays for your injuries when the other driver has no insurance or too little. Required in Illinois at the same limits as your liability.'],
    ['Collision', 'Repairs your car after a crash with another car or an object, whoever caused it. Your lender or lease company will usually require it.'],
    ['Comprehensive', 'Covers theft, hail, a falling tree, fire, vandalism and hitting a deer, which is common on the roads around Lake County’s forest preserves.'],
    ['Medical payments', 'Helps with medical bills for you and your passengers after an accident, no matter who was at fault.'],
    ['Roadside and rental', 'Towing, jump-starts and a rental car while yours is in the shop. Small add-ons that matter in a Chicago-area winter.'],
  ],
  extra: section({ id: 'save', alt: true, head: 'Ways to pay less without cutting coverage', intro: 'We check these with every auto quote. Which discounts apply depends on the company and on you.', body: `<div class="split"><div><ul class="ticks"><li>Put home or renters insurance on the same account as the car</li><li>Raise the collision deductible if you can cover it from savings</li><li>Add a young driver to the family policy instead of a separate one</li><li>Review the policy when you pay off a loan or the car gets older</li><li>Ask about safe-driving and good-student discounts</li></ul></div><div>${one(['aycil'])}</div></div>` }), extraAlt: true,
  ask: 'Have these ready: driver’s license numbers for everyone in the household, the VIN or year, make and model of each car, and your current declarations page if you have one.',
  reviews: ['calsie', 'henk'],
  faq: [
    ['Is car insurance required in Illinois?', 'Yes. Every registered car needs liability insurance of at least $25,000 per person and $50,000 per accident for injuries, $20,000 for property damage, plus uninsured motorist coverage at the same injury limits.'],
    ['Is the state minimum enough?', 'It keeps you legal, but $20,000 of property damage coverage can run out in one crash with a newer car. If the damage is higher than your limit, you can be asked to pay the rest yourself.'],
    ['What is the difference between collision and comprehensive?', 'Collision pays when your car hits something or is hit. Comprehensive pays for almost everything else: theft, hail, fire, vandalism, a fallen tree or an animal on the road.'],
    ['How can I lower my auto insurance premium?', 'Bundling with home or renters insurance, a higher deductible and the right discounts make the biggest difference. We show you the price each way before you decide.'],
    ['Can you insure my car in Wisconsin?', 'Yes. Our agents are licensed in Illinois and Wisconsin.'],
  ],
  related: [['Auto insurance, Libertyville', '/auto-insurance-libertyville'], ['Auto insurance, Vernon Hills', '/auto-insurance-vernon-hills'], ['Auto insurance, Grayslake', '/auto-insurance-grayslake'], ['Illinois car insurance requirements', '/blog/illinois-car-insurance-requirements'], ['Bundling home and auto', '/blog/bundle-home-and-auto-insurance'], ['Seguro de auto en español', '/es/seguro-de-auto-mundelein']],
});

const home = productPage({
  id: 'home', path: '/insurance/home', crumb: 'Home insurance', alt: { en: '/insurance/home', es: '/es/seguro-de-casa' },
  title: 'Home Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Homeowners insurance from a family-run Mundelein agency. Dwelling, belongings, liability and the add-ons Lake County homes need. Call (224) 475-0195.',
  h1: 'Home insurance in Mundelein, IL',
  lead: 'We insure houses in Mundelein, Libertyville, Lake Zurich and the rest of Illinois and Wisconsin. Before you sign, we walk through what the house would cost to rebuild, what is excluded and which add-ons fit your home.',
  cta: 'Get a home quote',
  coverH: 'What homeowners insurance covers', coverI: 'A standard policy has these parts. The limits on each one are what we set together.',
  cover: [
    ['The house (dwelling)', 'Pays to repair or rebuild the house after fire, wind, hail, a burst pipe and other covered damage. The limit should match today’s rebuilding cost, not the market price.'],
    ['Other structures', 'A detached garage, a shed or a fence on your lot.'],
    ['Your belongings', 'Furniture, clothes, electronics and appliances, at home or with you when you travel.'],
    ['Liability', 'If someone is hurt at your house, or you damage someone else’s property, this pays legal costs and damages up to your limit.'],
    ['Living expenses', 'Hotel and extra costs while the house cannot be lived in after a covered loss.'],
    ['Add-ons to ask about', 'Water backup from a sewer or sump pump, valuable items like jewelry, and higher liability. Flood is never in a standard policy and is bought separately.'],
  ],
  extra: section({ id: 'renewal', alt: true, head: 'Renewal went up this year?', intro: 'Home insurance prices in Illinois rose sharply in the last few years. A review does not always lower the bill, but it often finds coverage you pay for and do not need, or a gap you did not know about.', body: `<div class="split"><div><ul class="ticks"><li>Is the dwelling limit right for today’s building costs?</li><li>Would a higher deductible save more than it risks?</li><li>Is your car insured with the same company?</li><li>Have you updated the roof, plumbing or wiring since you bought the policy?</li></ul><div class="btn-row">${btn('Read the renewal guide', '/blog/home-insurance-renewal-went-up-illinois', 'secondary')}</div></div><div>${one(['henk'])}</div></div>` }), extraAlt: true,
  ask: 'Have these ready: the address, year built, square footage, roof age and any updates to plumbing, heating or wiring. Your current declarations page helps too.',
  reviews: ['linda'],
  faq: [
    ['Is home insurance required in Illinois?', 'State law does not require it, but almost every mortgage lender does. Once the house is paid off, it is your choice, though the house is usually the biggest thing a family owns.'],
    ['Does home insurance cover frozen pipes?', 'Sudden water damage from a pipe that bursts is usually covered. Damage that builds up slowly, or a freeze in a house left without heat, may not be. We explain the wording of your policy.'],
    ['Is flood covered?', 'No. Flood from rising water is excluded from standard home policies. It is bought as a separate policy, often through the National Flood Insurance Program.'],
    ['Why is my rebuild cost higher than what I paid for the house?', 'The limit is what it costs to rebuild the house with today’s labor and materials. Land is not included, and building costs have risen faster than many home prices.'],
    ['How much can I save by bundling with auto?', 'It depends on the company and your situation. We quote it both ways so you can see the difference in dollars.'],
  ],
  related: [['Home insurance, Libertyville', '/home-insurance-libertyville'], ['Home insurance, Lake Zurich', '/home-insurance-lake-zurich'], ['Frozen pipes and home insurance', '/blog/does-home-insurance-cover-frozen-pipes'], ['Renewal went up: what to check', '/blog/home-insurance-renewal-went-up-illinois'], ['Umbrella insurance', '/insurance/umbrella'], ['Seguro de casa en español', '/es/seguro-de-casa']],
});

const renters = productPage({
  id: 'renters', path: '/insurance/renters', crumb: 'Renters insurance', alt: { en: '/insurance/renters', es: '/es/seguro-de-inquilinos' },
  title: 'Renters Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Renters insurance for apartments and rented houses in Mundelein, Lake County and Chicago. Covers your things and your liability. Call (224) 475-0195.',
  h1: 'Renters insurance in Mundelein, IL',
  lead: 'Your landlord’s policy covers the building, not your things and not your liability. Renters insurance does, usually for a small monthly amount, and it often lowers your car insurance when you keep both with us.',
  cta: 'Get a renters quote',
  coverH: 'What renters insurance covers', coverI: 'Three parts, each with its own limit.',
  cover: [
    ['Your belongings', 'Furniture, clothes, electronics and bikes after theft, fire, smoke or water from a burst pipe, in the apartment or away from home.'],
    ['Liability', 'If a guest is hurt in your apartment, or water from your unit damages the neighbor below, this pays up to your limit.'],
    ['Loss of use', 'Hotel and extra costs if a fire or other covered loss makes the apartment unlivable.'],
    ['What it does not cover', 'The building itself, which is the landlord’s, and flood from rising water.'],
  ],
  more: ['Who usually needs renters insurance', 'Three situations where we see renters regret not having it.', '<p><strong>A break-in or a stolen bike.</strong> Theft from the apartment, a storage unit or your car is covered under personal property, up to your limit and after your deductible.</p><p><strong>A fire in the building.</strong> Even if the fire started next door, your belongings and your hotel bill are yours to replace. Renters insurance pays for both.</p><p><strong>Water into the unit below.</strong> An overflowing tub or a washing machine hose can damage the neighbor’s ceiling and belongings. Liability pays for that, and it is often the most expensive claim a renter faces.</p><p>Students who move off campus, young people leaving a parent’s policy and families renting while they look for a house all come to us for renters insurance.</p>'],
  ask: 'Tell us the address, the kind of building, a rough value of your belongings and whether you want your car on the same account.',
  reviews: ['aycil2'],
  faq: [
    ['Is renters insurance required in Illinois?', 'Not by state law. Many landlords and property managers require it in the lease, often with a minimum liability amount. Bring the lease and we will match it.'],
    ['How much renters insurance do I need?', 'Add up what it would cost to replace everything you own. Most people are surprised how fast it reaches $20,000 or more. Liability limits usually start at $100,000.'],
    ['Does it cover my roommate?', 'Usually not unless they are named on the policy. Each roommate is safer with their own policy.'],
    ['Will it lower my car insurance?', 'Often, yes. Many companies discount auto insurance when renters insurance is on the same account. We quote it both ways.'],
  ],
  related: [['Do I need renters insurance in Illinois?', '/blog/do-i-need-renters-insurance-illinois'], ['Condo insurance', '/insurance/condo'], ['Insurance agent for Chicago renters', '/insurance-agent-chicago'], ['Seguro de inquilinos en español', '/es/seguro-de-inquilinos']],
});

const condo = productPage({
  id: 'condo', path: '/insurance/condo', crumb: 'Condo insurance',
  title: 'Condo Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Condo and townhome insurance in Mundelein and Lake County. We read your association’s master policy and cover what it leaves to you.',
  h1: 'Condo insurance in Mundelein, IL',
  lead: 'Your condo association insures the building. What it leaves to you depends on its master policy: sometimes only your belongings, sometimes the walls, floors and kitchen too. We read the bylaws with you and cover the gap.',
  cta: 'Get a condo quote',
  coverH: 'What condo insurance covers', coverI: 'Often called an HO-6 policy.',
  cover: [
    ['Inside your unit', 'Walls, floors, cabinets, fixtures and improvements you or a past owner made, as far as the master policy leaves them to you.'],
    ['Your belongings', 'Furniture, clothes and electronics, at home or away.'],
    ['Liability', 'Injuries to guests in your unit and damage you cause to other units.'],
    ['Loss assessment', 'Your share when the association bills owners for a large loss or a master policy deductible.'],
    ['Loss of use', 'Living costs while the unit cannot be lived in after a covered loss.'],
  ],
  more: ['Reading the master policy with you', 'The single most useful thing we do on a condo quote.', '<p>Ask your association or property manager for the master policy summary. It usually says whether the building is insured as “bare walls”, “single entity” or “all-in”. That one phrase decides how much of your kitchen, floors and fixtures are your job to insure.</p><p>We also look at the master policy deductible. Some associations carry deductibles of $10,000 or more and pass them to the owner whose unit caused the loss. Loss assessment coverage on your policy can pay that share.</p><p>If you rent out your condo, tell us. A unit rented to tenants needs a different setup than one you live in.</p>'],
  ask: 'Bring the association’s master policy summary or bylaws if you can. They tell us exactly where the building’s coverage stops.',
  faq: [
    ['What is a master policy?', 'The association’s own insurance for the building and shared areas. “Bare walls” master policies leave the inside of your unit to you; “all-in” policies cover more of it.'],
    ['What is loss assessment coverage?', 'If the association has a big loss and bills every owner for part of it, loss assessment pays your share up to its limit.'],
    ['Does condo insurance cover water from the unit above?', 'Damage to your unit and belongings from a sudden leak is usually covered. Who pays first can depend on the master policy and the bylaws.'],
    ['Do townhomes need condo or home insurance?', 'It depends on what you own. If you own the structure and the land, you usually need a home policy. If the association owns it, condo coverage fits. We check your deed and bylaws.'],
  ],
  related: [['Home insurance', '/insurance/home'], ['Renters insurance', '/insurance/renters'], ['Umbrella insurance', '/insurance/umbrella']],
});

const life = productPage({
  id: 'life', path: '/insurance/life', crumb: 'Life insurance',
  title: 'Life Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Term and permanent life insurance from a family-run agency in Mundelein. Plain answers on how much coverage your family needs.',
  h1: 'Life insurance in Mundelein, IL',
  lead: 'Life insurance pays your family if you die, so the mortgage, the bills and the children’s plans do not depend on one paycheck. We help you work out how much you need and which kind fits, without pushing the biggest policy.',
  cta: 'Get a life quote',
  coverH: 'Term and permanent life insurance', coverI: 'Two main kinds. Many families start with term.',
  cover: [
    ['Term life', 'Coverage for a set number of years, such as 20 or 30, usually until the mortgage is paid and the children are grown. It costs the least per dollar of coverage.'],
    ['Permanent life', 'Coverage for your whole life, with a cash value that builds over time. It costs more and suits longer-term planning.'],
    ['How much', 'A common starting point: the mortgage balance, plus several years of income, plus children’s education. We work through the real numbers with you.'],
    ['Who gets it', 'You name the beneficiaries. The payout usually goes to them directly and quickly.'],
  ],
  more: ['When families usually call us about life insurance', 'Life changes, not sales calls, are the usual starting point.', '<p><strong>Buying a house.</strong> A mortgage is the biggest bill most families have. Term life sized to the loan means the house stays with your family.</p><p><strong>A new baby.</strong> Childcare and education costs run for years. Many parents add coverage to carry the family until the youngest is grown.</p><p><strong>Starting a business.</strong> Partners and lenders sometimes ask for life insurance on the owners.</p><p><strong>Leaving a job.</strong> Coverage through work usually ends when the job ends. A personal policy stays with you.</p><p>We keep the conversation simple: who depends on you, what they would need and for how long. Then we show you prices for two or three options.</p>'],
  ask: 'We ask your age, health basics, income, debts and who depends on you. Some policies need a short medical exam.',
  faq: [
    ['How much life insurance do I need?', 'Enough to pay off what your family would struggle with without you: the mortgage, other debts, a few years of income and education costs. We add it up together.'],
    ['Is life insurance through work enough?', 'Often not. Workplace coverage is commonly one or two times salary, and it usually ends when you leave the job.'],
    ['Do I need a medical exam?', 'Some policies need one, some do not. The answer depends on the policy type, the amount and your age.'],
    ['Can I get life insurance explained in Spanish or Turkish?', 'Yes. Ask for your language and we go through the policy with you in it.'],
  ],
  related: [['Home insurance', '/insurance/home'], ['About the agency', '/about'], ['Get a quote', '/get-a-quote']],
});

const umbrella = productPage({
  id: 'umbrella', path: '/insurance/umbrella', crumb: 'Umbrella insurance',
  title: 'Umbrella Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Personal umbrella insurance in Mundelein and Lake County: extra liability above your home and auto policies. Call (224) 475-0195.',
  h1: 'Umbrella insurance in Mundelein, IL',
  lead: 'An umbrella policy adds liability coverage on top of your home and auto policies, often in steps of $1 million. It pays when a serious accident or lawsuit costs more than those policies’ limits.',
  cta: 'Get an umbrella quote',
  coverH: 'What an umbrella policy covers', coverI: 'It starts where your home and auto liability stop.',
  cover: [
    ['Car accidents', 'Injuries and damage you cause that go past your auto liability limit.'],
    ['At home', 'A guest’s injury on your property, a dog bite, a pool or trampoline accident beyond your home policy’s limit.'],
    ['Some lawsuits', 'Many umbrella policies include claims such as libel or slander, plus the legal defense costs.'],
    ['What it needs underneath', 'Most companies require certain home and auto liability limits first. We set those up together.'],
  ],
  more: ['An example in numbers', 'Why the step from home and auto limits to an umbrella matters.', '<p>Say your auto policy carries $250,000 of liability. You cause a crash, and the other driver’s medical bills, lost wages and legal claim reach $600,000. Your auto policy pays its $250,000. The remaining $350,000 can be claimed from your savings, your home equity or your future wages.</p><p>With a $1 million umbrella, that $350,000 is paid by the umbrella, and the umbrella company also pays to defend you.</p><p>Most umbrella policies need minimum liability limits on the home and auto policies underneath. We set those up at the same time so the two fit without a gap.</p>'],
  ask: 'We look at your home and auto limits, the drivers in the house, rental properties, pools, boats and anything else that raises your liability.',
  reviews: ['henk'],
  faq: [
    ['Who needs umbrella insurance?', 'Anyone with savings, a home or future income to protect, and especially families with teen drivers, a pool, a rental property or a boat.'],
    ['How much does umbrella insurance cost?', 'It depends on the company, the drivers and the property, but the first $1 million is often modest compared to home and auto. We quote it with your other policies.'],
    ['Does umbrella cover my own injuries?', 'No. It covers your liability to other people, not your own medical bills or damage to your own things.'],
  ],
  related: [['What is umbrella insurance?', '/blog/what-is-umbrella-insurance'], ['Auto insurance', '/insurance/auto'], ['Home insurance', '/insurance/home']],
});

const business = productPage({
  id: 'business', path: '/insurance/business', crumb: 'Business insurance',
  title: 'Business Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Small business insurance in Mundelein and Lake County: general liability, property, business owners policies and commercial auto.',
  h1: 'Small business insurance in Mundelein, IL',
  lead: 'Shops, contractors, offices and restaurants in Lake County come to us for liability, property and business auto. We start with what your lease, your clients and your state require, then cover what would really hurt the business.',
  cta: 'Get a business quote',
  coverH: 'Common coverage for small businesses', coverI: 'Which ones you need depends on the business. We go through it with you.',
  cover: [
    ['General liability', 'Injuries and property damage to customers and others, the coverage most leases and contracts ask for.'],
    ['Business owners policy (BOP)', 'General liability and business property in one package, often with business interruption.'],
    ['Commercial property', 'Your building, equipment, inventory and furniture.'],
    ['Commercial auto', 'Vehicles the business owns or uses for work, which a personal auto policy may not cover.'],
    ['Workers’ compensation', 'Required in Illinois for most employers with employees. Ask us what applies to you.'],
  ],
  more: ['Businesses we often insure', 'Small businesses where the owner is also the one answering the phone.', '<p><strong>Shops and restaurants</strong> that need general liability for the lease and property coverage for equipment and stock.</p><p><strong>Contractors and trades</strong> whose clients ask for a certificate of insurance before work starts. We issue certificates quickly when a job is waiting.</p><p><strong>Offices and consultants</strong> who may need professional liability as well as general liability.</p><p><strong>Businesses with vehicles</strong>, from one work van to a small fleet.</p><p>We serve owners in English, Spanish and Turkish, which helps many family businesses in Lake County and Chicago go through coverage with the people who actually run the business.</p>'],
  ask: 'Tell us what the business does, where it operates, how many people work there, yearly revenue and what your lease or contracts require.',
  faq: [
    ['What insurance does a small business need in Illinois?', 'Most need general liability, and most employers need workers’ compensation. Property, commercial auto and professional liability depend on the work you do.'],
    ['What is a business owners policy?', 'A package that combines liability and property coverage for small businesses, usually costing less than buying them apart.'],
    ['Does my personal auto policy cover my work van?', 'Not always. Driving for business, or a vehicle owned by the company, often needs commercial auto. We check how you use it.'],
    ['How fast can you issue a certificate of insurance?', 'Once the policy is in place, we issue certificates for your clients and landlords quickly. Call the office when a job is waiting.'],
    ['Do I need professional liability?', 'If clients pay you for advice, design or professional services, a mistake can cause a claim that general liability does not cover. We check it with you.'],
    ['Can you help in Spanish or Turkish?', 'Yes. Many family businesses go through their coverage with us in Spanish or Turkish.'],
  ],
  related: [['Insurance agency for all of Illinois', '/insurance-agency-illinois'], ['Insurance agent for Chicago', '/insurance-agent-chicago'], ['Get a quote', '/get-a-quote']],
});

const boat = productPage({
  id: 'boat', path: '/insurance/boat', crumb: 'Boat insurance',
  title: 'Boat Insurance in Mundelein, IL | Calderwood Insurance',
  desc: 'Boat insurance for Lake County lakes, the Chain O’Lakes and Lake Michigan. Physical damage, liability and trailer coverage.',
  h1: 'Boat insurance in Mundelein, IL',
  lead: 'Lake County is full of water, from the Chain O’Lakes to Lake Michigan. We insure fishing boats, pontoons, runabouts and personal watercraft on the water, on the trailer and in winter storage.',
  cta: 'Get a boat quote',
  coverH: 'What boat insurance covers', coverI: 'A boat is not covered by most home policies beyond a small amount.',
  cover: [
    ['Physical damage', 'Damage to the boat, motor and equipment from a collision, storm, fire or theft.'],
    ['Liability', 'Injuries to others and damage to other boats, docks and property.'],
    ['Uninsured boater', 'Your injuries when another boater without insurance causes them.'],
    ['Trailer and storage', 'The trailer, and the boat while it is stored for the winter.'],
  ],
  more: ['Before the season starts', 'A short checklist we go through with boat owners.', '<p><strong>Where the boat is used.</strong> Inland lakes and Lake Michigan can be priced differently, and some policies limit how far from shore you can go.</p><p><strong>Who drives it.</strong> List everyone who operates the boat, including teenagers, and ask us about boater safety courses.</p><p><strong>Towing and fuel spill.</strong> On-water towing and fuel spill liability are small additions that cost a lot to pay for yourself.</p><p><strong>Winter storage.</strong> Keep physical damage coverage while the boat is stored. Fire, theft and a collapsed storage roof happen in winter too.</p>'],
  ask: 'We ask the boat’s year, make, length, engine size and where you keep and use it.',
  faq: [
    ['Does my home insurance cover my boat?', 'Usually only small boats and only up to a low limit. Most boats need their own policy.'],
    ['Is boat insurance required in Illinois?', 'State law does not require it for most boats, but marinas and lenders often do.'],
    ['Can I lower the premium in winter?', 'Many policies account for the months the boat is out of the water. We set it up for your season.'],
    ['What is agreed value versus actual cash value?', 'Agreed value pays a set amount you and the company agree on when the policy starts. Actual cash value pays what the boat is worth at the time of the loss, after depreciation. Agreed value usually costs more and pays more.'],
    ['Does boat insurance cover the trailer?', 'Many policies include the trailer or let you add it. Damage while towing on the road can also involve your auto policy, so we look at both.'],
    ['Are personal watercraft covered the same way?', 'Jet skis and other personal watercraft are insured much like boats, with liability, physical damage and uninsured boater coverage.'],
    ['Can I insure my boat with my home and car?', 'Yes, and keeping them together can make claims simpler and sometimes lowers the price.'],
  ],
  related: [['Umbrella insurance', '/insurance/umbrella'], ['Motorcycle insurance', '/insurance/motorcycle'], ['Home insurance', '/insurance/home']],
});

const moto = productPage({
  id: 'motorcycle', path: '/insurance/motorcycle', crumb: 'Motorcycle insurance',
  title: 'Motorcycle Insurance in Mundelein, IL | Calderwood',
  desc: 'Motorcycle insurance for Illinois and Wisconsin riders: liability, collision, comprehensive and gear coverage. Call (224) 475-0195.',
  h1: 'Motorcycle insurance in Mundelein, IL',
  lead: 'Illinois requires liability insurance on motorcycles just like cars. We set up coverage for the riding season and the months the bike spends in the garage, including your helmet and gear.',
  cta: 'Get a motorcycle quote',
  coverH: 'What motorcycle insurance covers', coverI: 'The same building blocks as a car policy, sized for a bike.',
  cover: [
    ['Liability', 'Required in Illinois. Pays for injuries and damage you cause to others.'],
    ['Uninsured motorist', 'Your injuries when a driver with no or too little insurance hits you.'],
    ['Collision and comprehensive', 'Damage to the bike from a crash, theft, fire, hail or vandalism, including in storage.'],
    ['Gear and accessories', 'Helmet, riding gear and custom parts, which basic policies cover only up to a low amount.'],
  ],
  more: ['Before you ride this season', 'Things to check when the bike comes out of the garage.', '<p><strong>Limits that match your car.</strong> Many riders carry high liability on their car and the minimum on the bike. An injury claim from a motorcycle crash can be just as large.</p><p><strong>Passengers.</strong> If you ride with a passenger, make sure their injuries are covered the way you expect.</p><p><strong>Custom parts.</strong> Exhausts, seats, paint and electronics added after purchase may need extra coverage to be paid in full.</p><p><strong>Storage months.</strong> Keep comprehensive through the winter. Dropping it saves little and leaves the bike unprotected against theft or a garage fire.</p>'],
  ask: 'We ask the bike’s year, make and model, your riding experience and any safety courses you have taken.',
  faq: [
    ['Is motorcycle insurance required in Illinois?', 'Yes. Motorcycles need liability coverage at the state minimums, the same 25/50/20 as cars.'],
    ['Does a safety course lower my premium?', 'With many companies, yes. Tell us about any approved rider course you have completed.'],
    ['What about winter?', 'Keeping comprehensive while the bike is stored protects it from theft, fire and damage in the garage.'],
    ['Is a passenger covered?', 'Passenger injury coverage depends on the policy. We check it with you if you ride two-up.'],
    ['Does my car insurance cover my motorcycle?', 'No. A motorcycle needs its own policy, even if the same company insures your car.'],
    ['How much liability should a rider carry?', 'The state minimum is 25/50/20, but a crash with injuries can cost far more. Many riders match the limits they carry on their car.'],
    ['Can I insure a scooter or moped?', 'Usually, yes. Tell us the engine size and we will find the right policy.'],
  ],
  related: [['Auto insurance', '/insurance/auto'], ['Illinois car insurance requirements', '/blog/illinois-car-insurance-requirements'], ['Boat insurance', '/insurance/boat']],
});

export default [auto, home, renters, condo, life, umbrella, business, boat, moto];
