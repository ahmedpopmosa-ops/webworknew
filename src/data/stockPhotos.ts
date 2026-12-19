// Descriptions of the stock (Unsplash) cover photos used by older blog posts, so their hero
// images get a real alt text instead of a copy of the title. Keyed by Unsplash photo id.
// Articles with their own cover set `image_alt` in the front matter instead.
const PHOTO_ALT: Record<string, { en: string; ar: string }> = {
  '1460925895917-afdab827c52f': { en: 'Laptop on a glass desk showing an analytics dashboard with area charts', ar: 'لابتوب على مكتب زجاجي عليه لوحة تحليلات برسوم بيانية' },
  '1499951360447-b19be8fe80f5': { en: 'Wooden desk with a laptop, a desktop monitor, a plant and a mouse', ar: 'مكتب خشب عليه لابتوب وشاشة كمبيوتر ونبتة وماوس' },
  '1507238691740-187a5b1d37b8': { en: 'Laptop screen showing a minimal portfolio website about designing simple experiences', ar: 'شاشة لابتوب عليها موقع بورتفوليو بتصميم بسيط عن تجربة المستخدم' },
  '1555066931-4365d14bab8c': { en: 'Close-up of a laptop screen with colourful source code in a dark editor', ar: 'لقطة قريبة لشاشة لابتوب عليها كود برمجي ملون في محرر داكن' },
  '1547658719-da2b51169166': { en: 'Desktop monitor with code and a landing page design, next to a tablet and a phone', ar: 'شاشة كمبيوتر عليها كود وتصميم صفحة هبوط، وجنبها تابلت وموبايل' },
  '1497366216548-37526070297c': { en: 'Empty modern office corridor with glass meeting rooms and a kitchen area', ar: 'ممر مكتب حديث فاضي فيه غرف اجتماعات زجاج ومطبخ' },
  '1486406146926-c627a92ad1ab': { en: 'Glass office towers seen from street level against a cloudy sky', ar: 'أبراج مكاتب زجاجية من مستوى الشارع وسماء فيها سحاب' },
  '1565043589221-1a6fd9ae45c7': { en: 'Grey apartment building facade with yellow balconies', ar: 'واجهة عمارة رمادية ببلكونات صفرا' },
  '1472851294608-062f824d29cc': { en: 'Blue "Open" sign hanging in a shop window', ar: 'يافطة "Open" زرقا متعلقة في فاترينة محل' },
  '1542744094-3a31f272c490': { en: 'Person working at a desk with two monitors showing code and a web page design', ar: 'شخص شغال على مكتب عليه شاشتين فيهم كود وتصميم صفحة ويب' },
  '1504868584819-f8e8b4b6d7e3': { en: 'Laptop on a sofa showing a dashboard with charts and a world map', ar: 'لابتوب على كنبة عليه لوحة بيانات برسوم وخريطة للعالم' },
  '1551288049-bebda4e38f71': { en: 'Monitor showing website analytics charts for users, sessions and bounce rate', ar: 'شاشة عليها رسوم تحليلات موقع للزوار والجلسات ومعدل الارتداد' },
  '1558494949-ef010cbdcc31': { en: 'Server racks with network cables in a data centre', ar: 'كبائن سيرفرات وكابلات شبكة في داتا سنتر' },
  '1557838923-2985c318be48': { en: 'Letter tiles spelling "Digital Marketing" on a wooden table', ar: 'حروف على قطع صغيرة مكتوب بيها "Digital Marketing" على ترابيزة خشب' },
  '1512941937669-90a1b58e7e9c': { en: 'Smartphone home screen full of app icons', ar: 'شاشة موبايل رئيسية مليانة أيقونات تطبيقات' },
  '1581094794329-c8112a89af12': { en: 'Developer looking at a monitor full of code', ar: 'مبرمج بيبص على شاشة مليانة كود' },
  '1542435503-956c469947f6': { en: 'White desk with a keyboard, a notebook and a pen', ar: 'مكتب أبيض عليه كيبورد وكشكول وقلم' },
  '1513506003901-1e6a229e2d15': { en: 'White pendant lamp against a teal wall', ar: 'لمبة سقف بيضا قدام حيطة لونها أخضر مزرق' },
  '1550745165-9bc0b252726f': { en: 'Retro computers and game consoles lit in pink and blue', ar: 'أجهزة كمبيوتر وألعاب قديمة متنورة بإضاءة بمبي وأزرق' },
};

/** Real description of a known stock cover photo, or '' when the image is not one of them. */
export function stockPhotoAlt(url: string | undefined | null, lang: 'en' | 'ar'): string {
  const id = (url || '').match(/photo-([0-9]+-[0-9a-f]+)/)?.[1];
  return (id && PHOTO_ALT[id]?.[lang]) || '';
}
