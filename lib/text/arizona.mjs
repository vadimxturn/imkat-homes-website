// Words of the main site's shared pieces (reviews, calls to action, header and footer) that only fit California, as
// they read on the Phoenix office site (owner, 2026-12-31). Plain Node: lib/localSites.js uses it for every page,
// header and footer of an office site in Arizona, and the city and post templates for their Arizona pages.

const PAIRS = [
  ['one of the most trusted ADU builders across California', 'one of the most trusted ADU builders in California, now building across the Phoenix Valley'],
  ['Licensed &amp; insured Sacramento ADU builders', 'Design, permits &amp; construction in-house'],
  ['Licensed & insured Sacramento ADU builders', 'Design, permits & construction in-house'],
  ['code-approved ADUs for Sacramento homeowners', 'code-approved ADUs for Phoenix-area homeowners'],
  ['help Sacramento homeowners make informed', 'help Phoenix-area homeowners make informed'],
  ['250+ ADUs built across California', '250+ ADUs built in California'],
  ['Building custom ADUs across Sacramento and the Bay Area', 'Building custom ADUs across the Phoenix Valley'],
  ['Sacramento &amp; Bay Area ADU Builder', 'Phoenix Valley ADU Builder'],
  // the licence: IMKAT's California licence does not cover Arizona work, and the Arizona ROC number is still to come
  ['Licensed CA Contractor #1094866 · ', ''],
  ['Licensed CA Contractor #1094866', 'Now Building in the Phoenix Valley'],
  ['Title 24 energy compliance', 'energy code compliance'],
  // the home page's intro badge keeps its title and text in two fields
  ['#1094866 · Design, Permits & Build', 'Design, Permits & Build In-House'],
  ['Fully licensed and insured team. ', ''],
  ['Licensed &amp; Insured Professionals:', 'Experienced Professionals:'],
  ['Licensed, bonded &amp; insured, CSLB #1094866', 'Now building across the Phoenix Valley'],
  ['Licensed, bonded & insured, CSLB #1094866', 'Now building across the Phoenix Valley'],
  ['250+ ADUs Built Across California', '250+ ADUs Built in California'],
  ['full California code compliance', 'code compliance in your city'],
  ['construction updates from across California', 'construction updates from our team'],
];

// the common questions (the FAQ blocks of the main pages): a California question's answer in Arizona terms, or null to drop it
const QUESTIONS = {
  'How much does it cost to build an ADU in California?': ['How much does it cost to build an ADU in the Phoenix area?', 'Cost depends on the unit type, size, finishes and your lot. A garage conversion usually costs least and a new detached casita most, and city fees, utility work such as a separate meter, and HOA requirements also matter. We give you a fixed price after looking at your property.'],
  'What permits are required for an ADU in California?': ['What permits are required for an ADU in Arizona?', 'A building permit is required, and some cities start with a zoning review or clearance letter. Under Arizona law, cities of more than 75,000 people must treat an ADU that meets their rules as a permitted use, with no public hearing, variance or special permit. Smaller towns and unincorporated Maricopa County have their own processes.'],
  'Can I rent out my ADU?': ['Can I rent out my ADU?', 'Yes. Arizona law requires cities of more than 75,000 people to allow long-term rental of the house or the ADU. For short-term rentals, a city may require the owner to live on the property when the ADU was approved after September 13, 2024, and many cities require a short-term rental permit.'],
  'What are California’s size limits for ADUs?': ['What are Arizona’s size limits for ADUs?', 'Cities of more than 75,000 people must allow an ADU of at least 75% of the house’s floor area or 1,000 sq. ft., whichever is less, and cannot set side or rear setbacks of more than 5 ft. Some cities allow more: Phoenix allows up to 3,000 sq. ft. on lots over 10,000 sq. ft., within its other limits.'],
  'Can I sell an ADU separately from my home?': ['Can I sell an ADU separately from my home?', 'Generally, no. An ADU is part of the property, and some cities, such as Glendale, say so in their code. Check with your city before planning a separate sale.'],
  'How do ADUs impact property taxes?': null,
  'Do you provide financing?': null,
};
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const questionsInArizona = (html) =>
  html.replace(/<details class="imk-faq__item"([^>]*)><summary><span>([^<]*)<\/span>([\s\S]*?)<div class="imk-faq__a">[\s\S]*?<\/details>/g, (all, attrs, q, icon) => {
    const key = q.trim();
    if (!(key in QUESTIONS)) return all;
    const own = QUESTIONS[key];
    return own ? `<details class="imk-faq__item"${attrs}><summary><span>${escText(own[0])}</span>${icon}<div class="imk-faq__a"><p>${escText(own[1])}</p></div></details>` : '';
  });

/** The text with the California-only phrases and questions of the shared pieces in their Arizona wording */
export function arizonaCopy(html) {
  if (typeof html !== 'string') return html;
  let out = html;
  for (const [from, to] of PAIRS) out = out.split(from).join(to);
  return out.includes('imk-faq__item') ? questionsInArizona(out) : out;
}

/** The same for every string of a piece of data (an office home's or city list's sections) */
const FIELDS = { 'Licensed CA Contractor': 'Now Building in Phoenix' };
export function arizonaCopyDeep(value) {
  if (typeof value === 'string') return FIELDS[value] ?? arizonaCopy(value);
  if (Array.isArray(value)) return value.map(arizonaCopyDeep);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, arizonaCopyDeep(v)]));
  return value;
}
