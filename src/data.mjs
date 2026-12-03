// Facts used across the site. Sources: calderwoodagency.com (Dec 2026), Allstate agent page, Google profile.
export const SITE = 'https://www.calderwoodagency.com';
export const OFFICE = {
  name: 'Calderwood Insurance Agency',
  street: '529 N Lake St',
  city: 'Mundelein', region: 'IL', zip: '60060',
  phone: '(224) 475-0195', tel: '+12244750195', sms: '+12244750195',
  maps: 'https://www.google.com/maps/search/?api=1&query=529+N+Lake+St+Mundelein+IL+60060',
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=Seyda+Calderwood+Allstate+Insurance+Mundelein',
  rating: '4.9', reviewCount: '384', ratingDate: 'December 2026',
  facebook: 'https://www.facebook.com/CalderwoodAgency/',
  instagram: 'https://www.instagram.com/imwithseyda',
  allstate: 'https://agents.allstate.com/seyda-calderwood-mundelein-il.html',
};

// Real customer reviews, as published on calderwoodagency.com
export const REVIEWS = {
  calsie: { name: 'Calsie C.', staff: 'Bianca', topic: 'auto', text: 'Bianca was absolutely quick and amazing at getting me a new plan after finally getting off of my dad’s. She made this process easy and painless and done all in one day!' },
  aycil: { name: 'Aycil Y.', staff: 'Seyda', topic: 'auto', text: 'Seyda made sure that the process was so easy for me. I think I completed the whole signing up in 10 minutes altogether. She was well prepared and ready with answers to all my questions and gave me different package prices with plusses and minuses.' },
  aycil2: { name: 'Aycil Y.', staff: 'Seyda', topic: 'renters', text: 'She helped me to make the right decisions and also, I saved ton of money with this agency on my Car insurance!!! I now have my renters insurance policy n top of it!' },
  chevy: { name: 'Chevy P.', staff: 'Seyda', topic: 'general', text: 'Seyda and her team have been a pleasure to work with. They’re responsive, knowledgeable, and make the insurance process feel straightforward. Clearly, they care about their clients and take the time to explain options in a way that makes sense.' },
  linda: { name: 'Linda B.', staff: 'Bianca', topic: 'bundle', text: 'Our home, rental property and several cars are bundled together. Over the past 5 years, situations have changed, and we felt comfortable reaching out to a representative for guidance. In particular, Bianca Vargas. She is knowledgeable, offers subtle suggestions, and truly listens to our concerns or questions.' },
  henk: { name: 'Henk B.', staff: 'Heather', topic: 'home', text: 'It was so incredibly easy to work through the details of a new homeowners, auto, and umbrella policies with Heather. What a breath of fresh air in these days when so many of these transactions take place over the internet or with a bot. I would highly recommend this office.' },
};

export const PRODUCTS = [
  { id: 'auto', path: '/insurance/auto', name: 'Auto insurance', short: 'Liability, collision, comprehensive and uninsured motorist coverage for Illinois and Wisconsin drivers.' },
  { id: 'home', path: '/insurance/home', name: 'Home insurance', short: 'Coverage for the house, your belongings and your liability, with the add-ons Lake County homes need.' },
  { id: 'renters', path: '/insurance/renters', name: 'Renters insurance', short: 'Your things and your liability in an apartment or rented house, often at a low monthly cost.' },
  { id: 'condo', path: '/insurance/condo', name: 'Condo insurance', short: 'The walls-in part of your unit that the association’s master policy leaves to you.' },
  { id: 'life', path: '/insurance/life', name: 'Life insurance', short: 'Term and permanent life insurance so the mortgage and the kids are covered if you are not there.' },
  { id: 'umbrella', path: '/insurance/umbrella', name: 'Umbrella insurance', short: 'Extra liability above your home and auto limits, for the lawsuit that is bigger than the policy.' },
  { id: 'business', path: '/insurance/business', name: 'Business insurance', short: 'Liability, property and business auto for small businesses in Lake County and beyond.' },
  { id: 'boat', path: '/insurance/boat', name: 'Boat insurance', short: 'Coverage for your boat on Lake County lakes and Lake Michigan, on the water and on the trailer.' },
  { id: 'motorcycle', path: '/insurance/motorcycle', name: 'Motorcycle insurance', short: 'Liability, physical damage and gear coverage for the riding season and the months in storage.' },
];

export const TOWNS = [
  { path: '/home-insurance-libertyville', town: 'Libertyville', kind: 'Home insurance', x: 362, y: 176 },
  { path: '/auto-insurance-libertyville', town: 'Libertyville', kind: 'Auto insurance', x: 362, y: 176 },
  { path: '/auto-insurance-vernon-hills', town: 'Vernon Hills', kind: 'Auto insurance', x: 352, y: 262 },
  { path: '/auto-insurance-grayslake', town: 'Grayslake', kind: 'Auto insurance', x: 262, y: 70 },
  { path: '/home-insurance-lake-zurich', town: 'Lake Zurich', kind: 'Home insurance', x: 150, y: 278 },
  { path: '/insurance-agent-chicago', town: 'Chicago', kind: 'Insurance agent', x: 0, y: 0 },
  { path: '/insurance-agency-illinois', town: 'Illinois', kind: 'Insurance agency', x: 0, y: 0 },
];

const s = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  auto: s('<path d="M3 15v-3l2-5h14l2 5v3"/><path d="M3 15h18v3H3z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/><path d="M6 11h12"/>'),
  home: s('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  renters: s('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>'),
  condo: s('<path d="M4 21V4h10v17M14 9h6v12"/><path d="M7 8h2M7 12h2M7 16h2M17 13h1M17 17h1"/><path d="M2 21h20"/>'),
  life: s('<path d="M12 20s-8-4.6-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.4-8 10-8 10z"/>'),
  umbrella: s('<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 1-4 0"/><path d="M12 3v0"/>'),
  business: s('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>'),
  boat: s('<path d="M3 16l2 4h14l2-4z"/><path d="M12 3v13M12 4l6 9h-6"/>'),
  motorcycle: s('<circle cx="5" cy="16" r="3"/><circle cx="19" cy="16" r="3"/><path d="M5 16l4-6h5l3 6M14 10l2-3h2"/>'),
  phone: s('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  chat: s('<path d="M4 5h16v11H9l-5 4z"/>'),
  pin: s('<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
  globe: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>'),
  shield: s('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  star: s('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
  arrow: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>',
};
