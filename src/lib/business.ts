// Business facts used by structured data, llms.txt and contact links.
// Anything marked TODO is intentionally left empty: fill it in with real data.
// Empty values are omitted from JSON-LD so the markup stays valid.

export const BUSINESS = {
  nameEn: 'Webwork',
  nameAr: 'ويب وورك',
  legalNameEn: 'Webwork Digital Agency',
  email: 'info@webwork-eg.com',
  logoPath: '/logo.png',
  address: {
    locality: 'Cairo',
    region: 'Cairo Governorate',
    country: 'EG',
    // TODO: street address and postal code
    street: '',
    postalCode: '',
  },
  // TODO: exact coordinates of the office, e.g. { latitude: 30.0444, longitude: 31.2357 }
  geo: null as null | { latitude: number; longitude: number },
  // TODO: opening hours, e.g. [{ days: ['Sunday','Monday','Tuesday','Wednesday','Thursday'], opens: '10:00', closes: '18:00' }]
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  // TODO: price range shown in search results, e.g. '$$' or 'EGP 10,000 - 100,000'
  priceRange: '',
  // TODO: social profile URLs (Facebook, Instagram, LinkedIn, Behance, X ...)
  sameAs: [] as string[],
  // Cities served. Only Cairo / Egypt are stated on the current site. TODO: add more cities if relevant.
  citiesEn: ['Cairo'],
  citiesAr: ['القاهرة'],
  countryEn: 'Egypt',
  countryAr: 'مصر',
  // Confirmed by the owner (see content/articles/verified-facts.md). Used in llms.txt.
  yearsExperience: 10,
  projectsDelivered: 148,
  // Topics the company works in, for Organization.knowsAbout (helps search and AI engines connect the brand to them).
  knowsAbout: ['Web design', 'Web development', 'E-commerce websites', 'Search engine optimization', 'Digital marketing', 'Social media marketing', 'Google Ads', 'Meta Ads', 'Mobile app development', 'Branding', 'Motion graphics', 'Email marketing', '360 virtual tours'],
};

/** Treats empty strings and the literal TODO marker as "not set". */
export const isSet = (v?: string | null) => !!v && v.trim() !== '' && v.trim().toUpperCase() !== 'TODO';
