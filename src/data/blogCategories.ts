// Blog categories: one page per category and language at /blog/category/<slug> and
// /ar/blog/category/<slug>. A post belongs to a category when its category label (EN or AR)
// is listed in `labelsEn` / `labelsAr` (labels come from scripts/build-articles.mjs and the CMS).
// A category page exists in a language only while it has posts in that language.

export interface BlogCategory {
  slug: string;
  nameEn: string;
  nameAr: string;
  labelsEn: string[];
  labelsAr: string[];
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  introEn: string;
  introAr: string;
  /** Matching service page per language. */
  serviceEn: { path: string; label: string };
  serviceAr: { path: string; label: string };
}

export const blogCategories: BlogCategory[] = [
  {
    slug: 'web-design',
    nameEn: 'Web Design & Development', nameAr: 'تصميم وتطوير المواقع',
    labelsEn: ['Web Design & Dev'], labelsAr: ['تصميم وتطوير المواقع'],
    titleEn: 'Web Design & Development Articles | Webwork Blog',
    titleAr: 'مقالات تصميم وتطوير المواقع | مدونة ويب وورك',
    descriptionEn: 'Guides on website design in Egypt: costs, timelines, platforms, UX and what to ask before you hire a web design company.',
    descriptionAr: 'مقالات عن تصميم المواقع في مصر: التكلفة والمدة والمنصات وتجربة المستخدم، وإزاي تختار شركة تصميم مواقع.',
    introEn: 'Practical guides for companies planning a new website or a redesign: what it costs, how long it takes, which platform fits, and how to judge the work.',
    introAr: 'أدلة عملية للشركات اللي بتخطط لموقع جديد أو لإعادة تصميم موقعها: التكلفة، والمدة، والمنصة المناسبة، وإزاي تقيّم الشغل.',
    serviceEn: { path: '/services/web-design', label: 'Web design service' },
    serviceAr: { path: '/ar/services/web-design', label: 'خدمة تصميم المواقع' },
  },
  {
    slug: 'ecommerce',
    nameEn: 'E-commerce', nameAr: 'المتاجر الإلكترونية',
    labelsEn: ['E-commerce & Web Design'], labelsAr: ['المتاجر الإلكترونية'],
    titleEn: 'E-commerce Articles | Webwork Blog',
    titleAr: 'مقالات المتاجر الإلكترونية | مدونة ويب وورك',
    descriptionEn: 'Articles on building and growing an online store in Egypt: platforms, payments, shipping and conversion.',
    descriptionAr: 'مقالات عن إنشاء المتجر الإلكتروني وتطويره في مصر: المنصات، وبوابات الدفع، والشحن، وزيادة المبيعات.',
    introEn: 'Everything about selling online in Egypt, from choosing a platform to payments, shipping and getting more orders.',
    introAr: 'كل اللي محتاج تعرفه عن البيع أونلاين في مصر: من اختيار المنصة لحد الدفع والشحن وزيادة الطلبات.',
    serviceEn: { path: '/services/web-design', label: 'Web design service' },
    serviceAr: { path: '/ar/تصميم-متجر-الكتروني', label: 'تصميم متجر إلكتروني' },
  },
  {
    slug: 'seo',
    nameEn: 'SEO', nameAr: 'السيو والظهور في البحث',
    labelsEn: ['SEO & Growth'], labelsAr: ['السيو والظهور في البحث', 'تحسين محركات البحث SEO'],
    titleEn: 'SEO Articles: Rankings, Content & AI Search | Webwork Blog',
    titleAr: 'مقالات السيو والظهور في جوجل | مدونة ويب وورك',
    descriptionEn: 'SEO guides for businesses in Egypt: technical SEO, content, local SEO, Search Console and visibility in AI search.',
    descriptionAr: 'مقالات سيو للشركات في مصر: السيو التقني، والمحتوى، والسيو المحلي، وSearch Console، والظهور في البحث بالذكاء الاصطناعي.',
    introEn: 'How search works for a business site in Egypt, and what to do about it: technical fixes, content, local SEO, measurement and AI search.',
    introAr: 'إزاي البحث بيشتغل لموقع شركتك في مصر، وتعمل إيه علشان تظهر: إصلاحات تقنية، ومحتوى، وسيو محلي، وقياس، وبحث بالذكاء الاصطناعي.',
    serviceEn: { path: '/services/seo-optimization', label: 'SEO service' },
    serviceAr: { path: '/ar/services/seo-optimization', label: 'خدمة السيو' },
  },
  {
    slug: 'digital-marketing',
    nameEn: 'Digital Marketing', nameAr: 'التسويق الرقمي',
    labelsEn: ['Digital Marketing'], labelsAr: ['التسويق الرقمي'],
    titleEn: 'Digital Marketing & Ads Articles | Webwork Blog',
    titleAr: 'مقالات التسويق الرقمي والإعلانات | مدونة ويب وورك',
    descriptionEn: 'Articles on digital marketing in Egypt: Facebook, Google, TikTok and LinkedIn ads, budgets, tracking and strategy.',
    descriptionAr: 'مقالات عن التسويق الرقمي في مصر: إعلانات فيسبوك وجوجل وتيك توك ولينكد إن، والميزانيات، والتتبع، والاستراتيجية.',
    introEn: 'Planning and running paid and organic marketing in Egypt: which channel to use, how to budget, and how to measure what works.',
    introAr: 'تخطيط وإدارة التسويق المدفوع والمجاني في مصر: تختار أنهي قناة، وتحط الميزانية إزاي، وتقيس اللي شغال.',
    serviceEn: { path: '/services/digital-marketing', label: 'Digital marketing service' },
    serviceAr: { path: '/ar/services/digital-marketing', label: 'خدمة التسويق الرقمي' },
  },
  {
    slug: 'app-development',
    nameEn: 'App Development', nameAr: 'برمجة التطبيقات',
    labelsEn: ['Apps & Web Development'], labelsAr: ['برمجة التطبيقات'],
    titleEn: 'Mobile App Development Articles | Webwork Blog',
    titleAr: 'مقالات برمجة وتصميم التطبيقات | مدونة ويب وورك',
    descriptionEn: 'Guides on building a mobile app in Egypt: cost, Flutter vs native, MVPs, PWAs and launching on the app stores.',
    descriptionAr: 'مقالات عن برمجة تطبيقات الموبايل في مصر: التكلفة، وFlutter ولا Native، والـ MVP، والنشر على المتاجر.',
    introEn: 'What to decide before you build an app: scope, technology, cost and how to launch it.',
    introAr: 'القرارات اللي لازم تاخدها قبل ما تبني تطبيق: المزايا، والتقنية، والتكلفة، وإزاي تطلقه.',
    serviceEn: { path: '/services/mobile-apps', label: 'App development service' },
    serviceAr: { path: '/ar/services/mobile-apps', label: 'خدمة برمجة التطبيقات' },
  },
  {
    slug: 'branding',
    nameEn: 'Branding & Design', nameAr: 'التصميم والهوية البصرية',
    labelsEn: ['Branding & Design'], labelsAr: ['التصميم والهوية البصرية'],
    titleEn: 'Branding & Design Articles | Webwork Blog',
    titleAr: 'مقالات الهوية البصرية والتصميم | مدونة ويب وورك',
    descriptionEn: 'Articles on logos, brand identity, brand guidelines and motion graphics for businesses.',
    descriptionAr: 'مقالات عن تصميم اللوجو والهوية البصرية ودليل استخدام العلامة والموشن جرافيك للشركات.',
    introEn: 'How to build a brand people recognise: logo, identity, guidelines and motion.',
    introAr: 'إزاي تبني علامة تجارية الناس تفتكرها: اللوجو، والهوية، ودليل الاستخدام، والموشن.',
    serviceEn: { path: '/services/branding', label: 'Branding service' },
    serviceAr: { path: '/ar/services/branding', label: 'خدمة الهوية البصرية' },
  },
  {
    slug: 'content-creation',
    nameEn: 'Content Creation', nameAr: 'صناعة المحتوى',
    labelsEn: ['Content Creation'], labelsAr: ['صناعة المحتوى'],
    titleEn: 'Content Creation Articles | Webwork Blog',
    titleAr: 'مقالات صناعة المحتوى | مدونة ويب وورك',
    descriptionEn: 'Articles on writing and planning content for websites and social media: copy, articles and content calendars.',
    descriptionAr: 'مقالات عن كتابة وتخطيط المحتوى للمواقع والسوشيال ميديا: النصوص، والمقالات، وخطة المحتوى.',
    introEn: 'Writing and planning content that brings in customers, for your site and your social channels.',
    introAr: 'كتابة وتخطيط محتوى بيجيب عملاء، لموقعك ولصفحاتك على السوشيال ميديا.',
    serviceEn: { path: '/services/content-creation', label: 'Content creation service' },
    serviceAr: { path: '/ar/services/content-creation', label: 'خدمة صناعة المحتوى' },
  },
  {
    slug: 'email-marketing',
    nameEn: 'Email Marketing', nameAr: 'التسويق بالبريد الإلكتروني',
    labelsEn: ['Email Marketing'], labelsAr: ['التسويق بالبريد الإلكتروني'],
    titleEn: 'Email Marketing Articles | Webwork Blog',
    titleAr: 'مقالات التسويق بالبريد الإلكتروني | مدونة ويب وورك',
    descriptionEn: 'Articles on email marketing for businesses: building a list, campaigns and automation.',
    descriptionAr: 'مقالات عن التسويق بالإيميل للشركات: بناء القائمة، والحملات، والرسائل الآلية.',
    introEn: 'Using email to keep customers coming back: lists, campaigns and automation.',
    introAr: 'إزاي تستخدم الإيميل علشان العملاء يرجعوا لك: القوائم، والحملات، والرسائل الآلية.',
    serviceEn: { path: '/services/email-marketing', label: 'Email marketing service' },
    serviceAr: { path: '/ar/services/email-marketing', label: 'خدمة التسويق بالإيميل' },
  },
  {
    slug: '360-virtual-tours',
    nameEn: '360° Virtual Tours', nameAr: 'الجولات الافتراضية 360',
    labelsEn: ['360° VR'], labelsAr: ['الجولات الافتراضية 360'],
    titleEn: '360° Virtual Tour Articles | Webwork Blog',
    titleAr: 'مقالات الجولات الافتراضية 360 | مدونة ويب وورك',
    descriptionEn: 'Articles on 360° virtual tours for showrooms, hotels and real estate: when they help and how they are made.',
    descriptionAr: 'مقالات عن الجولات الافتراضية 360 للمعارض والفنادق والعقارات: إمتى تفيد وإزاي بتتعمل.',
    introEn: 'When a 360° tour helps sell a place, and what goes into making one.',
    introAr: 'إمتى الجولة الافتراضية 360 بتساعد تبيع مكان، وإزاي بتتعمل.',
    serviceEn: { path: '/services/360-vr', label: '360° virtual tour service' },
    serviceAr: { path: '/ar/services/360-vr', label: 'خدمة الجولات الافتراضية' },
  },
];

export const blogCategoryPath = (slug: string, lang: 'en' | 'ar') => (lang === 'ar' ? `/ar/blog/category/${slug}` : `/blog/category/${slug}`);
