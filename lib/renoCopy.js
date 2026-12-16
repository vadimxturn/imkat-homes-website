// Fixes for the Nevada copy (lines that name the wrong place, British spelling, licence claims). Used by every
// Reno page, captured or built from a template. The licence and both phone numbers come from content/settings/sites.json.
import sites from '@/content/settings/sites.json';
import { phonePatterns } from '@/lib/text/phone';

const { state, number } = sites.reno.license;
const license = `${state} license #${number}`;
const LICENSE = `${state} License #${number}`;
const MAIN_PHONE = phonePatterns(sites.main.phone);
const RENO_COPY = [
  [/Ready to Build Your (?:Attached|Detached) ADU in Sacramento\?/g, 'Ready to Build Your Attached ADU in Reno?'],
  [/Proven expertise across Sacramento and Bay Area\./g, 'Proven experience across Northern California, now in Northern Nevada.'],
  [/Add a floor rather than a postcode\./g, 'Add a floor instead of moving.'],
  [/\bstorey\b/g, 'story'],
  [/\bstoreys\b/g, 'stories'],
  // IMKAT holds a California contractor license and none in Nevada: no line may say or suggest otherwise
  [/Licensed (?:&amp;|and) insured (?:Nevada|Reno) (?:ADU )?builders/g, '250+ ADUs built in California'],
  [/handled by licensed Nevada contractors\./g, 'managed by one project team.'],
  [/Fully licensed, bonded and insured in Nevada, with years/g, `${license}, bonded and insured, with years`],
  [/Fully Licensed, Bonded (?:&amp;|and) Insured in California/g, `${LICENSE}`],
  [/custom ADU builders, licensed in Nevada, rated/g, 'custom ADU builders, rated'],
  [/Licensed, bonded and insured in Nevada\. /g, `${license}. `],
  [/Licensed and insured in Nevada/g, `${license}`],
  [/We are licensed, bonded and insured, and building across Northern Nevada\./g, `We hold ${license} and have built 250+ ADUs.`],
  [/We’re fully licensed, bonded, and insured, giving/g, `We hold ${license} and are bonded and insured, giving`],
  [new RegExp(`Licensed, bonded (?:&amp;|and) insured, (?:CA|${state} license) #${number}`, 'g'), `${license}, bonded and insured`],
  [/Licensed, bonded,? (?:&amp;|and) insured(?=\s*<)/g, `${license}`],
  [/Backed by a fully licensed and insured team/g, 'Backed by 250+ completed ADUs'],
  [/Partner With Licensed ADU Builders/g, 'Partner With Experienced ADU Builders'],
  [/homeowners with a licensed builder\./g, 'homeowners with an experienced builder.'],
  [/Our licensed team manages/g, 'Our team manages'],
  [/Free advice from licensed ADU builders/g, 'Free advice from experienced ADU builders'],
  [/Licensed professionals handle every detail/g, 'Our team handles every detail'],
  [/Certified and bonded experts you can rely on in Northern Nevada\./g, `${license}, bonded and insured.`],
  [/Licensed crews handle every phase, with/g, 'One team handles every phase, with'],
  [/Fully certified and bonded for your peace of mind\./g, `${license}, bonded and insured.`],
  [/with licensed crews and a single/g, 'with a single'],
  [/finishing with licensed builders\./g, 'finishing with a single project manager.'],
  [/Licensed &amp; Insured (Professionals:|Experts|Team)/g, 'Experienced $1'],
  [/(<p>)Licensed(<\/p>)/g, '$1CA licensed$2'],
  [/our licensed crew/g, 'our crew'],
  [/Licensed &amp; Insured(?=<\/h3>)/g, 'Experienced Builders'],
  // the Reno office number, as in the Reno footer and on its contact page
  [MAIN_PHONE.display, sites.reno.phone.display],
  [MAIN_PHONE.tel, `tel:${sites.reno.phone.e164}`],
  [/300\+ Projects Completed:/g, '250+ ADUs Completed:'],
  [/California ADU Engineering Services/g, 'Reno ADU Engineering Services'],
  [/Structural (&amp;|&) Title 24 Engineering/g, 'Structural $1 Energy Code Engineering'],
  [/Title 24 energy (compliance|reports)/g, 'Energy code $1'],
  [/framing plans, Energy code reports/g, 'framing plans, energy code reports'],
  [/structural engineering, Title 24, and/g, 'structural engineering, energy code documents, and'],
  [/Serving Cities Across California/g, 'Serving Northern Nevada'],
  [/From Sacramento to San Francisco, IMKAT Homes/g, 'From Reno and Sparks to Carson City, IMKAT Homes'],
  [/<a href="\/contact\/">contact us<\/a>: we build across all of California\./g, '<a href="/reno/contact-us/">contact us</a>: we build across Northern Nevada.'],
  [/garage conversions across Sacramento and the Bay Area\./g, 'garage conversions across Reno, Sparks and Northern Nevada.'],
  [/code-approved ADUs for Sacramento homeowners/g, 'code-approved ADUs for homeowners'],
  [/Licensed (?:&amp;|&) insured Sacramento ADU builders/g, '250+ ADUs built in California'],
  [/Engineering (&amp;|&) Title 24/g, 'Engineering $1 Energy Code'],
  [/Title 24 Reports/g, 'Energy Code Reports'],
  [/Energy compliance calculations required by California law\./g, 'Energy compliance calculations required by the adopted energy code.'],
  [/energy-efficient systems, and California code compliance\./g, 'energy-efficient systems, and local code compliance.'],
  [/ready for California living\./g, 'ready for everyday living.'],
  // a Sacramento rent range on the phone version of the 2-bedroom comparison
  [/<div class="elementor-element elementor-element-(?:744bb8e4|637202b4) (?:(?!<p>)[\s\S])*<p>Sacramento monthly rent<\/p>\s*<\/div>\s*<\/div>/g, ''],
  // the home page had the attached and detached descriptions the wrong way round
  [/(Attached ADUs[\s\S]{0,200}?elementor-icon-box-description">)([^<]*)([\s\S]*?Detached ADUs[\s\S]{0,200}?elementor-icon-box-description">)([^<]*)/, (all, a, first, b, second) => (/standalone/.test(first) ? a + second + b + first : all)],
];

export const renoCopy = (html) => RENO_COPY.reduce((h, [from, to]) => h.replace(from, to), html);
