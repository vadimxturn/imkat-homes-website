const S3 = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/';

export const PHONE = '(916) 347-5679';
export const PHONE_HREF = 'tel:9163475679';
export const EMAIL = 'contact@imkatconstruction.com';
export const FACEBOOK = 'https://www.facebook.com/p/IMKAT-Construction-100076901971676/';
export const INSTAGRAM = 'https://www.instagram.com/imkat.homes/?hl=en';
export const GOOGLE = 'https://share.google/9baibGlCGS4khrfOt';

// Header mega menu, word for word from imkatconstruction.com
export const MENU = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    panelTitle: 'About',
    cta: { label: 'Learn More About IMKAT', href: '/about-us/' },
    items: [
      { title: 'ADU Process', desc: 'A step-by-step overview of how IMKAT takes your ADU from concept… to permits… to construction.', href: '/adu-process/', img: S3 + '2025/12/04134229/Home-Planning-Icons-1.png' },
      { title: 'Events / Open Houses', desc: 'Visit our build sites, tour completed ADUs, and meet the team in person.', href: '/open-event/', img: S3 + '2026/09/26140828/Penion-Ct-IMKAT-Marketing-1.webp' },
      { title: 'Careers', desc: 'Explore opportunities to grow your career with IMKAT.', href: '/career/', img: S3 + '2025/12/04114443/California-ADU-Plans-Review.png' },
    ],
  },
  {
    label: 'Our Services',
    panelTitle: 'Build Your ADU the Right Way',
    cta: { label: 'Get an Estimate', href: '#estimate' },
    items: [
      { title: 'ADU Retirement Units', desc: 'Comfortable backyard homes for aging loved ones.', href: '/adu-retirement/', img: S3 + '2025/12/29135858/5.webp' },
      { title: 'ADU for Investors', desc: 'Maximize rental income with high-ROI ADUs.', href: '/adus-for-investors/', img: S3 + '2026/03/01050419/DJI_0975-scaled.jpg' },
      { title: 'ADU Financing', desc: 'Flexible financing options to fit your budget.', href: '/adu-finance/', img: S3 + '2025/12/04124416/Backyard-ADU-Financing.png' },
      { title: 'Detached ADUs', desc: 'Private standalone backyard homes for any use.', href: '/detached-adu/', img: S3 + '2026/03/05074651/DSC02751-.webp' },
      { title: 'Pool House ADUs', desc: 'Stylish guest suites or entertainment spaces.', href: '/pool-house-adu-builder-sacramento/', img: S3 + '2026/03/05074630/DJI_0910-min-scaled-1.webp' },
      { title: 'Tiny Home Builder', desc: 'Custom tiny homes built for smart, efficient living.', href: '/tiny-home-builder/', img: S3 + '2025/12/29140942/1-2.webp' },
      { title: 'Garage Conversion ADUs', desc: 'Turn unused garage space into a comfortable, functional ADU.', href: '/garage-conversion-cost-%d1%81alifornia/', img: S3 + '2025/12/29141314/1-5.webp' },
    ],
  },
  {
    label: 'ADU Models',
    panelTitle: 'View All Our Models',
    cta: { label: 'View Models', href: '/adu-models/' },
    items: [
      { title: '1 Bedroom ADU Models', desc: 'Compact, efficient layouts perfect for guests or small rentals.', href: '/1-bedroom-adu-model/', img: S3 + '2025/12/05074617/MODEL-A2-1.webp' },
      { title: '2 Bedroom ADU Models', desc: 'Maximize rental income with high-ROI ADUs.', href: '/2-bedroom-adu-models/', img: S3 + '2025/12/05074616/MODEL-B1-1.webp' },
      { title: '3 Bedroom ADU Models', desc: 'Spacious models ideal for multi-gen living or high-value rentals.', href: '/3-bedroom-adu-models/', img: S3 + '2026/01/05074615/MODEL-C1-1.webp' },
      { title: 'Duplex ADU Models', desc: 'Two independent units under one roof perfect for investors', href: '/duplex-adu-models/', img: S3 + '2026/01/01045155/Luxury-ADU-Rendering-Mar-10-2026-3.png' },
      { title: 'Customize Your ADU', desc: 'Fully personalize layouts, finishes, and features to match your vision.', href: '/customize-adu/', img: S3 + '2025/12/04103554/Custom-ADU-Wireframe.png' },
      { title: 'Retirement ADU Models', desc: 'Senior-friendly plans focused on accessibility, comfort, and peace of mind.', href: '/adu-retirement/', img: S3 + '2026/02/05074612/MODEL-R2-1.webp' },
    ],
  },
  {
    label: 'Pre-Construction',
    panelTitle: 'Start Your Pre-Construction With Confidence',
    cta: { label: 'Learn More About Pre-construction', href: '/pre-construction/' },
    items: [
      { title: 'ADU Design', desc: 'Custom floor plans, layouts, and elevations created to match your property and lifestyle.', href: '/adu-design/', img: S3 + '2025/12/04130730/ADU-Kitchen-Finish-Selection.png' },
      { title: 'ADU Engineering', desc: 'Structural, Title-24, and code-accurate plan sets that ensure safety and faster approvals.', href: '/engineering/', img: S3 + '2025/12/04130742/Architectural-Workspace-ADU-Model.png' },
      { title: 'ADU Permitting', desc: 'Complete permit management — submissions, revisions, resubmittals, and final approval handled for you.', href: '/permits/', img: S3 + '2025/12/04133209/Approved-ADU-Plans-Backyard-View-1.png' },
    ],
  },
  { label: 'Our Projects', href: '/adu-projects/' },
  { label: 'Areas We Serve', href: '/cities/' },
  {
    label: 'Resources',
    panelTitle: 'ADU Models',
    cta: { label: 'Explore ADUs', href: '/adu-models/' },
    items: [
      { title: 'Interior Design Packages', desc: 'Curated design packages to help you style your ADU interior with modern finishes, cohesive themes, and optimized layouts.', href: '/interior/', img: S3 + '2025/12/02160943/Rectangle-18233-2.webp' },
      { title: 'Blogs', desc: 'Insights, guides, and tips to help you plan, build, and optimize your ADU project.', href: '/blog/', img: S3 + '2025/12/29150932/1-15.webp' },
      { title: 'FAQ', desc: 'Quick answers to the most common ADU questions — permitting, costs, timelines, requirements, and more.', href: '/faq/', img: S3 + '2025/12/02161056/Rectangle-18233-3.webp' },
    ],
  },
  { label: 'Contact', href: '/contact-us/' },
];

export const FOOTER_COLS = [
  { title: 'Company', links: [['Home', '/'], ['About Us', '/about-us/'], ['Events', '/open-event/'], ['Careers', '/career/'], ['Refer A Client', '/refer-a-client/']] },
  { title: 'ADU Services', links: [['ADU Financing', '/adu-finance/'], ['Custom Homes', '/customize-adu/'], ['Pool Houses', '/pool-house-adu-builder-sacramento/'], ['ADU Interior Design', '/adu-design/'], ['Design, Engineering & Permits', '/pre-construction/']] },
  { title: 'Connect With Us', links: [['Facebook', FACEBOOK], ['Instagram', INSTAGRAM], ['Google', GOOGLE]] },
  { title: 'Models', links: [['1 Bedroom ADU', '/1-bedroom-adu-model/'], ['2 Bedroom ADU', '/2-bedroom-adu-models/'], ['3 Bedroom ADU', '/3-bedroom-adu-models/'], ['Duplex ADU Models', '/duplex-adu-models/'], ['Retirement ADU', '/adu-retirement/'], ['Customize Your ADU', '/customize-adu/']] },
  { title: 'Resources', links: [['ADU Financing', '/adu-finance/'], ['Blog', '/blog/'], ['Contact', '/contact-us/'], ['Our Projects', '/adu-projects/'], ['Areas We Serve', '/cities/']] },
  { title: 'Legal Pages', links: [['Privacy Policy', '/privacy-policy/'], ['Terms and Conditions', '/terms-and-conditions/'], ['Sitemap', '/sitemap.xml']] },
];
