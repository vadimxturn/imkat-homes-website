// Protective response headers of the website, sent on every address (next.config.mjs, `headers()`). The CMS sets its own
// in cms/next.config.mjs.
//
// The Content-Security-Policy is report-only: the browser names what the list does not cover in its console and blocks
// nothing. When a page starts to load something from another site, add that site here.

const POLICY = {
  'default-src': ["'self'"],
  // the pages are built ahead of time, so their inline scripts cannot carry a one-time code
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    'https://code.jquery.com', // jQuery
    'https://cdn.jsdelivr.net', // slick, Swiper
    'https://cdnjs.cloudflare.com', // Leaflet (maps of the cities and projects)
    'https://cdn.trustindex.io', // Google reviews
  ],
  'style-src': [
    "'self'",
    "'unsafe-inline'",
    'https://cdn.jsdelivr.net',
    'https://cdnjs.cloudflare.com',
    'https://cdn.trustindex.io',
    'https://fonts.googleapis.com',
  ],
  'font-src': ["'self'", 'data:', 'https://fonts.gstatic.com'],
  'img-src': [
    "'self'",
    'data:',
    'https://imkat-media.s3.amazonaws.com', // the site's photos
    'https://imkatconstruction.com',
    'https://cdn.jsdelivr.net', // slick's loading picture
    'https://cdnjs.cloudflare.com', // Leaflet's own icons
    'https://server.arcgisonline.com', // map tiles
    'https://cdn.trustindex.io',
    'https://lh3.googleusercontent.com', // photos of the reviewers
    'https://fast.wistia.com', // first picture of the video on /imkat-meta-landing-page/
  ],
  'media-src': ["'self'", 'https://imkat-media.s3.amazonaws.com', 'https://imkatconstruction.com'],
  'connect-src': [
    "'self'",
    'https://api.zippopotam.us', // ZIP code check of the estimate form
    'https://cdn.trustindex.io',
  ],
  'frame-src': [
    'https://maps.google.com',
    'https://www.google.com', // maps.google.com sends the map on to here
    'https://www.youtube-nocookie.com',
    'https://player.vimeo.com',
  ],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'self'"],
};

export const REPORT_ONLY_POLICY = Object.entries(POLICY).map(([name, from]) => `${name} ${from.join(' ')}`).join('; ');

/** For `headers()` in next.config.mjs. */
export const securityHeaders = () => [
  {
    source: '/:path*',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      { key: 'Content-Security-Policy-Report-Only', value: REPORT_ONLY_POLICY },
    ],
  },
];
