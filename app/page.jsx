import SmartLink from '@/components/SmartLink';
import { Section } from '@/components/Sections';
import { ModelTabs, CostCalculator, ProcessTabs, ProjectGrid } from '@/components/HomeClient';
import { getPage } from '@/lib/content';

const S3 = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/';
const page = getPage('/');

export const metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: '/' },
  openGraph: { title: page.title, description: page.description, images: page.ogImage ? [page.ogImage] : [] },
};

const MODELS = [
  { name: 'Model A1', sq: 462, beds: 1, baths: 1, img: S3 + '2025/12/02044449/Luxury-ADU-Visualization-Mar-10-2026.webp', href: '/models/model-a1/' },
  { name: 'Model A2', sq: 494, beds: 1, baths: 1, img: S3 + '2025/12/02044728/Luxury-ADU-Visualization-Mar-10-2026-1.webp', href: '/models/model-a2-494-sqft-adu-1br-1ba/' },
  { name: 'Model A3', sq: 600, beds: 1, baths: 1, img: S3 + '2026/05/13071816/MODEL-A3.webp', href: '/models/model-a3/' },
  { name: 'Model A4', sq: 730, beds: 1, baths: 1, img: S3 + '2026/05/13072852/MODEL-A4.webp', href: '/models/model-a4/' },
  { name: 'Model B1', sq: 748, beds: 2, baths: 2, img: S3 + '2025/12/05074616/MODEL-B1-1.webp', href: '/models/model-b1/' },
  { name: 'Model B2', sq: 692, beds: 2, baths: 1, img: S3 + '2026/02/13074527/MODEL-B2.webp', href: '/models/model-b2/' },
];

const FLOORPLANS = [
  ['Model A1', '21″0′ x 22’0′', '2025/12/05061033/ModelA1-floor-bg-remove.webp', '/models/model-a1/'],
  ['Model A2', '23’10” x 22’3″', '2025/12/05061212/A2-Classic-bg-remove.webp', '/models/model-a2-494-sqft-adu-1br-1ba/'],
  ['Model A3', '22’0″ x 30’0″', '2026/02/05075547/A3-Classic-763x1024-1.webp', '/models/model-a3/'],
  ['Model A4', '33’5.5″ x 25’10”', '2026/02/05075543/A4-Classic-818x1024-1.webp', '/models/model-a4/'],
  ['Model B1', '36’11.5 x 27’9.5″', '2025/12/01061220/B1-Classic-1-bg-remove.png', '/models/model-b1/'],
  ['Model B2', '26’00” x 26’11.5″', '2026/02/05075540/B2-Classic-1-1024x860-1.webp', '/models/model-b2/'],
  ['Model B3', '16’0″ x 44’0″', '2026/02/05075537/B3-Classic-1024x422-1.webp', '/models/b-3-model/'],
  ['Model C1', '40’6″ x 32’0″', '2026/01/01061229/C1-Classic-bg-remove.png', '/models/model-c1/'],
  ['Model C2', '33’6″ x 32’00”', '2025/12/01061226/C2-Classic-bg-remove.png', '/models/model-c2/'],
  ['Model L-1', '31’0″ x 29’11”', '2026/02/05075532/L1-Classic-1024x873-1.webp', '/models/l-1-model/'],
  ['Model R1', '36’9″ x 25’0″', '2026/02/05075524/R1-Classic-887x1024-1.webp', '/models/model-r1/'],
  ['Model R2', '39’0″ x 23’0″', '2026/02/05075519/R2-Classic-796x1024-1.webp', '/models/model-r2/'],
  ['Model Y-1', '20’10” x 28’10”', '2026/01/01061234/Y1-Classic-First-floor-bg.png', '/models/y-1-model/'],
  ['Model R3', '30″0′ x 33″2′', '2026/02/05075516/R3-Classic-1002x1024-1.webp', '/models/model-r3/'],
  ['Model S1', '20’6″ x 16’00”', '2026/02/05075511/S1-Classic-1-1-1024x860-1.webp', '/models/model-s1/'],
];

const PROJECTS = [
  { name: 'Attached ADU', city: 'Elk Grove', sq: '600', beds: '1 Bedroom', baths: '1 Bathroom', img: S3 + '2026/12/09092659/Deepdale-Drone-2.png', href: '/project/attached-adu-2/' },
  { name: '736 SQFT ADU', city: 'Rocklin', sq: '736', beds: '1 Bedroom', baths: '1 Bathroom', img: S3 + '2026/12/09085221/F02A9093.jpg', href: '/project/736-sqft-adu/' },
  { name: 'Burnett Duplex ADU', city: 'Sacramento', sq: '1,150', beds: '2 Bedroom', baths: '2 Bathrooms', img: S3 + '2026/12/09064831/dji_fly_20261109_163320_0002_1794428308074_photo.jpg', href: '/project/burnett-duplex-adu/' },
  { name: 'Orchard ADU', city: 'Alamo', sq: '500', beds: '1 Bedroom', baths: '1 Bathroom', img: S3 + '2026/12/09062506/F02A9853.jpg', href: '/project/orchard-adu/' },
  { name: '943 SQFT Spanish ADU', city: 'Elk Grove', sq: '943', beds: '2 Bedroom', baths: '2 Bathrooms', img: S3 + '2026/09/03045529/penion-ct-adu_3.jpg', href: '/project/943-sqft-spanish-adu/' },
  { name: 'Auburn ADU', city: 'Citrus Heights', sq: '700', beds: '1 Bedroom', baths: '1 Bathroom', img: S3 + '2026/08/26015035/Auburn-Blvd-Ext.png', href: '/project/auburn-adu-2/' },
];

const PROCESS = [
  { tab: 'Consultation', title: '1- Consultation', text: "We start with a free consultation to understand your goals, property layout, and budget. Whether you're planning a rental unit or space for family, we'll walk you through the possibilities and local ADU requirements." },
  { tab: 'Pre-Construction', title: '2- Pre-Construction', text: 'Our team handles everything needed before building begins — site measurements, architectural design, structural engineering, Title 24, and full permit submissions. We coordinate directly with the city to secure approvals and remove delays.' },
  { tab: 'Construction', title: '3- Construction', text: 'Once permits are approved, your ADU moves into construction. We manage the entire build with clear timelines, quality materials, and consistent progress updates. Every phase — foundation, framing, interiors, and finishes — follows strict standards for durability and efficiency.' },
  { tab: 'Key Handover', title: '4- Key Handover', text: 'After final inspections, your ADU is cleaned, completed, and ready for move-in. We walk you through the finished space, share maintenance guidelines, deliver warranty information, and officially hand over the keys.' },
];

const CITIES = ['Alameda', 'American Canyon', 'Antelope', 'Antioch', 'Arden Arcade', 'Auburn', 'Benicia', 'Berkeley', 'Brentwood', 'Campbell', 'Carmichael', 'Castro Valley', 'Citrus Heights', 'Concord', 'Cupertino', 'Daly City', 'Danville', 'Davis', 'Dixon', 'Dublin', 'El Dorado Hills', 'Elk Grove', 'Fair Oaks', 'Fairfield', 'Folsom', 'Fremont', 'Gilroy', 'Gold River', 'Granite Bay', 'Grass valley', 'Hayward', 'Lafayette', 'Land Park', 'Lincoln', 'Livermore', 'Loomis', 'Los Altos', 'Los Gatos', 'Martinez', 'Mill Valley', 'Milpitas', 'Morgan Hill', 'Mountain View', 'Napa', 'Natomas', 'North Highlands', 'Novato', 'Oakland', 'Orangevale', 'Pacifica', 'Palo Alto', 'Penryn', 'Placerville', 'Pleasant Hill', 'Pleasanton', 'Rancho Cordova', 'Redwood City', 'Richmond', 'Rio Linda', 'Rocklin', 'Roseville', 'Sacramento', 'San Francisco', 'San Jose', 'San Leandro', 'San Mateo', 'San Rafael', 'San Ramon', 'Santa Clara', 'Santa Rosa', 'Saratoga', 'Sebastopol', 'Sonoma', 'Sunnyvale', 'Vacaville', 'Vallejo', 'Vineyard', 'Walnut Creek', 'West Sacramento', 'Woodland'];
const citySlug = (c) => {
  const s = c.toLowerCase().replace(/\s+/g, '-');
  return ['fremont', 'rocklin', 'saratoga'].includes(s) ? `/cities/${s}/` : `/cities/${s}-adu-builder/`;
};

const POSTS = [
  { title: 'City of Sacramento vs Sacramento County: Which ADU Rules Apply to You', img: S3 + '2026/10/29004520/1-City-of-Sacramento-vs-Sacramento-County-ADU-Rules-Which-One-Applies-to-You-1024x572.webp', href: '/city-of-sacramento-vs-sacramento-county-adu-rules/' },
  { title: 'Owner-Builder ADU in California: What You Save and What You Risk', img: S3 + '2026/10/29004511/1-Owner-Builder-ADU-Risks-and-Real-Savings-1024x572.webp', href: '/owner-builder-adu-california/' },
  { title: 'Soundproofing and Fire Separation for Attached ADUs and JADUs', img: S3 + '2026/10/29004500/1-Soundproofing-Fire-Separation-for-ADUs-1024x572.webp', href: '/adu-soundproofing-fire-separation/' },
];

const faqSection = page.sections.find((s) => s.some((b) => b[0] === 'h2' && /Frequently/.test(b[1])));

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="home-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(15,15,15,.72) 0%,rgba(15,15,15,.25) 65%),url("${S3}2026/11/27135049/Fairway-DJI-0377-hero-2400.webp")` }}>
        <div className="container home-hero-inner">
          <p className="eyebrow light">Trusted by Homeowners</p>
          <h1>Building custom ADUs across Sacramento and the Bay Area</h1>
          <p className="lead">A Full Service ADU Builder in Sacramento and Bay Area Giving Homeowners a Clear, Simple Path to Building an ADU</p>
          <div className="btn-row">
            <SmartLink href="#estimate" className="btn btn-light">Get an Estimate <span aria-hidden>↗</span></SmartLink>
            <SmartLink href="/adu-projects/" className="btn btn-ghost">View Latest Projects</SmartLink>
          </div>
          <div className="hero-proof">
            <img src={S3 + '2026/03/05074628/social-frames.webp'} alt="social-frames" width="96" height="32" />
            <ul><li>4.9 Google</li><li>100+ Reviews</li></ul>
          </div>
          <div className="hero-chips"><span>1 Bedroom</span><span>2 Bedroom</span><span>3 Bedroom</span></div>
        </div>
      </section>

      {/* ADU TYPES */}
      <section className="section tone-light types">
        <div className="container types-inner">
          <h2>Types of ADUs<br />We Build For You.</h2>
          {[
            ['Attached ADUs', 'Expand your home with a connected custom ADU addition that blends perfectly with your main house.', '/attached-adu/'],
            ['Detached ADUs', 'Standalone backyard ADUs offering privacy, flexibility, and full living comfort ideal for rentals or family.', '/detached-adu/'],
            ['Garage Conversions', 'Turn your existing garage into a turnkey livable ADU perfect for guests, tenants, or a home office.', '/garage-conversion-cost-%d1%81alifornia/'],
          ].map(([t, d, h]) => (
            <SmartLink key={t} href={h} className="type-item"><h3>{t}</h3><p>{d}</p></SmartLink>
          ))}
        </div>
      </section>

      {/* INTRO + TRUST */}
      <section className="section tone-light">
        <div className="container narrow center">
          <h2 className="display">From <span className="gold">Backyard ADUs</span> to <span className="gold">Custom Builds</span> Expand Your Living Space Without the Hassle of Moving or Major Renovation.</h2>
          <div className="logos">
            {['2026/05/04105342/BBB-Accredited-Business-logo.webp', '2026/05/04105512/Home-advisor-top-rated.webp', '2026/05/04105733/Google-rating.webp', '2026/05/04105803/srbx-logo.webp'].map((s, k) => (
              <img key={s} src={S3 + s} alt={['BBB Accredited Business logo', 'Home advisor top rated', 'Google rating', 'srbx logo'][k]} loading="lazy" />
            ))}
          </div>
          <p>IMKAT builds premium ADUs designed to match your lifestyle and property. Whether you’re adding a rental unit, creating a guest house, or planning a quiet workspace, we make it easy with modern design, clear communication, and a process built on trust. From your first call to the day you move in, we handle it all.</p>
        </div>
        <div className="container stats-gallery">
          {['2025/12/05075849/Slideshow.webp', '2025/12/05075848/Slideshow-1.webp', '2025/12/05075848/Slideshow-2.webp', '2025/12/05075846/Slideshow-3.webp'].map((s) => (
            <img key={s} src={S3 + s} alt="ADU sample" loading="lazy" />
          ))}
          <div className="stat"><strong>10+</strong><span>Years of Combined Building Experience</span></div>
          <div className="stat"><strong>250+</strong><span>ADUs Designed &amp; Built</span></div>
        </div>
      </section>

      {/* MODELS */}
      <section className="section tone-cream">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">ADU MODELS</p>
            <h2>Explore Our Most-Loved ADU Models.</h2>
            <p className="muted">Whether you’re expanding space, creating a rental unit, or planning for family, IMKAT makes the process simple and stress-free.</p>
          </div>
          <ModelTabs models={MODELS} />
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="section tone-light"><div className="container"><CostCalculator /></div></section>

      {/* ULTIMATE ADUs */}
      <section className="section tone-dark ultimate">
        <div className="container">
          <h2 className="ultimate-title">We Build the Ultimate <span className="gold">ADUs</span></h2>
          <div className="grid gallery">
            {['2025/12/05075849/01.webp', '2025/12/05075849/Slideshow.webp', '2025/12/05075848/Slideshow-1.webp', '2025/12/05075848/Slideshow-2.webp', '2025/12/05075846/Slideshow-3.webp'].map((s, k) => (
              <img key={s} src={S3 + s} alt={k === 0 ? '3707 ADU sample' : 'ADU sample'} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (heading only, same as live site) */}
      <section className="section tone-light">
        <div className="container narrow center">
          <p className="eyebrow">Testimonials</p>
          <h2>Homeowners Love Building With IMKAT.</h2>
          <p className="muted">With hundreds of successful ADU projects completed, we’re proud to be one of the most trusted ADU builders across California. See what real homeowners have to say about working with our team.</p>
        </div>
      </section>

      {/* SIX WAYS */}
      <section className="section tone-cream">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">WHY ADU</p>
            <h2>One backyard. Six ways it pays off.</h2>
            <p className="muted">An ADU can be an income source, a retirement plan or room for family, all without moving.</p>
          </div>
          <div className="bento">
            <div className="tile tile-dark"><p className="eyebrow light">EARN PASSIVE INCOME</p><p className="big">$2,500<small> / month</small></p><p>Rent your ADU long-term and let your backyard help pay the mortgage.</p><p className="chip">Up to $2,500/mo</p></div>
            <div className="tile"><p className="eyebrow">INCREASE PROPERTY VALUE</p><p className="big">+25–35%</p><p>Boost your home's value with a quality-built ADU.</p><p className="chip">Before → After ADU</p></div>
            <div className="tile"><p className="chip">Single-level · Low-maintenance</p><h3>The Perfect Retirement Plan</h3><p>Downsize without leaving the property you love, and rent the main house.</p></div>
            <div className="tile"><p className="eyebrow">EXPAND LIVING SPACE</p><p className="big">1,200<small> sq ft</small></p><p>of extra living space, for guests, family or work-from-home.</p></div>
            <div className="tile tile-img" style={{ backgroundImage: `url("${S3}2026/11/28142345/model-b1-render-1.webp")` }} />
            <div className="tile tile-gold"><h3>Simplify the Entire Process</h3><p>IMKAT handles design, permits and construction, start to finish.</p><div className="chips"><span>Design</span><span>Permits</span><span>Build</span></div></div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="section tone-light">
        <div className="container split">
          <div>
            <p className="eyebrow">EVENTS</p>
            <h2>Join Our Open House</h2>
            <p>See the quality of IMKAT craftsmanship up close. Walk through real completed ADUs, meet our design experts, and get a firsthand look at how your dream unit can come to life.</p>
            <ul className="checks">
              <li><strong>See Real Projects:</strong> Tour our finished ADUs in person.</li>
              <li><strong>Meet Our Team:</strong> Get expert answers about design, pricing, and permits.</li>
              <li><strong>Learn What’s Possible:</strong> Discover how to start your own ADU build confidently.</li>
            </ul>
            <SmartLink href="/open-event/" className="btn btn-gold">View Events</SmartLink>
          </div>
          <div className="split-media"><img src={S3 + '2026/09/26140828/Penion-Ct-IMKAT-Marketing-1.webp'} alt="IMKAT open house" loading="lazy" /></div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section tone-cream">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Our Projects</p>
            <h2>Over 200 ADUs Built for Families Like Yours</h2>
            <p className="muted">From Sacramento to the Bay Area – every IMKAT project reflects craftsmanship, trust, and long-term value.</p>
          </div>
          <ProjectGrid projects={PROJECTS} />
        </div>
      </section>

      {/* INTERIOR PACKAGES */}
      <section className="section tone-dark">
        <div className="container split">
          <div>
            <h2>Explore Our Interior Design Packages</h2>
            <p>Choose from modern, classic, or premium finish packages — curated to make your ADU look stunning inside and out. Download our brochure to explore materials, color palettes, and design styles.</p>
            <SmartLink href="#brochure" className="btn btn-gold">Download Full Brochure</SmartLink>
          </div>
          <div className="split-media duo">
            <img src={S3 + '2025/12/05075836/image-7.webp'} alt="Imkat printbook" loading="lazy" />
            <img src={S3 + '2025/12/05075836/image-7-1.webp'} alt="Imkat printbook" loading="lazy" />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section tone-light"><div className="container"><ProcessTabs steps={PROCESS} /></div></section>

      {/* FLOOR PLANS */}
      <section className="section tone-cream">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Our Projects</p>
            <h2>Explore Our ADU Models</h2>
            <p className="muted">Discover IMKAT’s expertly designed ADU floor plans from compact studios to spacious two-bedroom backyard homes. Each model is built for comfort, efficiency, and lasting value.</p>
          </div>
          <div className="floor-scroll">
            {FLOORPLANS.map(([n, dim, img, href]) => (
              <SmartLink key={n} href={href} className="floor-card">
                <img src={S3 + img} alt={n} loading="lazy" />
                <h3>{n}</h3>
                <p className="muted">{dim}</p>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCE */}
      <section className="section tone-dark">
        <div className="container narrow">
          <p className="eyebrow light">WHY adu</p>
          <h2>Finance Your ADU with Flexible Options</h2>
          <p>Build your dream ADU without the financial stress. IMKAT partners with trusted lenders to make your project affordable, fast, and worry-free.</p>
          <ul className="checks light">
            <li>Low monthly payment plans that fit your budget</li>
            <li>Fast pre-approval process with minimal paperwork</li>
            <li>Flexible terms for homeowners and investors</li>
            <li>Transparent financing with zero hidden fees</li>
          </ul>
          <SmartLink href="/adu-finance/" className="btn btn-gold">Check Financing Eligibility</SmartLink>
        </div>
      </section>

      {/* CITIES */}
      <section className="section tone-light">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">CITIES</p>
            <h2>Areas We Serve</h2>
            <p className="muted">We build ADUs across the Bay Area and Sacramento region. Click your city to learn more</p>
          </div>
          <div className="city-grid">
            {CITIES.map((c) => <SmartLink key={c} href={citySlug(c)}><h3>{c}</h3></SmartLink>)}
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="section tone-cream">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">RESOURCES</p>
            <h2>Smart Building Starts Here</h2>
            <p className="muted">Discover strategies, inspiration, and practical guidance for ADUs, remodeling, and property investment.</p>
          </div>
          <div className="grid cols-3">
            {POSTS.map((p) => (
              <SmartLink key={p.title} href={p.href} className="card post-card">
                <img src={p.img} alt="" loading="lazy" />
                <div className="card-body"><p className="t">Uncategorized</p><h3>{p.title}</h3><p className="muted">October 29, 2026</p></div>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (word for word from live page) */}
      {faqSection && <Section blocks={faqSection} index={1} path="/" />}

      {page.schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: s }} />
      ))}
    </>
  );
}
