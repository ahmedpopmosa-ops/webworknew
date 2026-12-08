export interface PortfolioItem {
  slug: string;
  name: string;
  cat: string;
  url: string;
  img: string;
}

const images = import.meta.glob('../assets/portfolio/*.{webp,png,jpg,jpeg}', { query: '?url', import: 'default', eager: true }) as Record<string, any>;
const getImage = (name: string) => {
  const key = Object.keys(images).find(k => k.includes(name));
  if (!key) return '';
  const match = images[key];
  return typeof match === 'string' ? match : (match.default || match);
};

export const portfolioData: PortfolioItem[] = [
  // Web Design & SEO — latest work
  { slug: 'folkoro', name: 'Folkoro', cat: 'Interior & Furniture', url: 'https://folkoro.it/', img: getImage('folkoro.webp') },
  { slug: 'catchy-adv', name: 'Catchy Adv', cat: 'Corporate / Agency', url: 'https://catchy-adv.com/', img: getImage('catchyadv.webp') },
  { slug: 'saudisoft-localization', name: 'Saudisoft Localization', cat: 'Localization & Translation', url: 'https://localization.saudisoft.com/', img: getImage('saudisoft.webp') },
  { slug: 'happymotorhomes', name: 'Happy Motorhomes', cat: 'Travel & Vehicles', url: 'https://happymotorhomes.net/', img: getImage('happymotorhomes.webp') },
  { slug: 'verdanza', name: 'Verdanza', cat: 'Corporate', url: 'https://verdanza.net', img: getImage('verdanza.webp') },
  { slug: 'true-for-training', name: 'True for Training', cat: 'Education', url: 'https://truefortraining.com', img: getImage('truefortraining.webp') },
  { slug: 'hp-clinics', name: 'HP Clinics', cat: 'Healthcare', url: 'https://hp-clinics.com/', img: getImage('hpclinics.webp') },
  { slug: 'softprimes', name: 'SoftPrimes', cat: 'Tech & Software', url: 'https://softprimes.com/', img: getImage('softprimes.webp') },
  { slug: 'galala-challenge', name: 'Galala Challenge', cat: 'Sports & Events', url: 'https://galalachallenge.com/', img: getImage('galalachallenge.webp') },
  { slug: 'ironstar-egypt', name: 'Ironstar Egypt', cat: 'Sports & Events', url: 'https://ironstaregypt.powerridesports.com/', img: getImage('ironstaregypt.webp') },
  { slug: 'nexara', name: 'Nexara', cat: 'Corporate', url: 'https://nexara-sa.com/', img: getImage('nexara.webp') },
  { slug: 'saraya-marketing', name: 'Saraya Marketing', cat: 'Marketing', url: 'https://sarayamarketing.com/', img: getImage('sarayamarketing.webp') },
  { slug: 'xpert', name: 'Xpert', cat: 'Corporate', url: 'https://xperteg.com/', img: getImage('xpert.webp') },
  { slug: 'control-tech-sa', name: 'Control Tech SA', cat: 'Engineering & Tech', url: 'https://controltech-sa.com/', img: getImage('controltechsa.webp') },
  { slug: 'power-ride-sports', name: 'Power Ride Sports', cat: 'Sports & Fitness', url: 'http://powerridesports.com/', img: getImage('powerridesports.webp') },
  { slug: 'control-tech-ent', name: 'Control Tech ENT', cat: 'Engineering', url: 'https://controltech-ent.com/', img: getImage('controltechent.webp') },
  { slug: 'discover-egypt-tour', name: 'Discover Egypt Tour', cat: 'Tourism', url: 'http://discoveregypttour.com/', img: getImage('discoveregypttour.webp') },
  { slug: 'cepurity', name: 'Cepurity', cat: 'Corporate', url: 'https://cepurity.com/', img: getImage('cepurity.webp') },
  { slug: 'etqan', name: 'Etqan', cat: 'NGO / Corporate', url: 'https://etqan.org/', img: getImage('etqan.webp') },
  { slug: 'qapool', name: 'QaPool', cat: 'Tech & Service', url: 'https://qapool.com/', img: getImage('qapool.webp') },
  { slug: 'wow-me-clinics', name: 'Wow Me Clinics', cat: 'Healthcare', url: 'https://www.wowmeclinics.com/', img: getImage('wowmeclinics.webp') },
  { slug: 'taqa-noor', name: 'Taqa Noor', cat: 'Energy', url: 'https://taqanoor.com/', img: getImage('taqanoor.webp') },
  { slug: 'egyptian-spanish', name: 'Egyptian Spanish SEO', cat: 'SEO & Marketing', url: 'https://egyptianspanish.com/', img: getImage('egyptianspanish.webp') },
  { slug: 'bremco', name: 'Bremco', cat: 'Engineering / Construction', url: 'https://bremcoeg.com/', img: getImage('bremco.webp') },
  { slug: 'sun-laser-cnc', name: 'Sun Laser CNC', cat: 'Industrial', url: 'https://sunlasercnc.com/', img: getImage('sunlasercnc.webp') },
  { slug: 'tti-eg', name: 'TTI EG', cat: 'Tech / Corporate', url: 'http://ttieg.com/', img: getImage('ttieg.webp') },

  // E-Commerce
  { slug: 'clh-egypt', name: 'CLH Egypt', cat: 'E-Commerce', url: 'https://clh-eg.com/', img: getImage('clh.webp') },
  { slug: 'safa-lighting', name: 'Safa Lighting', cat: 'E-Commerce', url: 'https://safalighting.com', img: getImage('safalighting.webp') },
  { slug: 'seraj-bright', name: 'Seraj Bright', cat: 'E-Commerce', url: 'https://serajbright.com/', img: getImage('serajbright.webp') },
  { slug: 'elsafainc', name: 'El Safa Inc', cat: 'E-Commerce', url: 'https://elsafainc.com/', img: getImage('elsafainc.webp') },
  { slug: 'jolie-gold', name: 'Jolie Gold', cat: 'E-Commerce', url: 'https://joliegoldeg.com/', img: getImage('joliegold.webp') },
  { slug: 'chongwei-electric', name: 'Chongwei Electric', cat: 'E-Commerce', url: 'https://chongwei-electric.com/', img: getImage('chongwei.webp') },

  // Earlier work
  { slug: 'different-mep', name: 'Different MEP', cat: 'Engineering', url: 'https://different-mep.com/', img: getImage('differentmep.webp') },
];
