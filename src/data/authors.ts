// Blog authors. Each author has a page at /blog/author/<slug> and /ar/blog/author/<slug>.
// A post names its author with `author: <slug>` in the article front matter
// (content/articles/batch-*/*.md); posts without one use DEFAULT_AUTHOR.
//
// TODO (owner): add the real people who write and review the articles, e.g.
// {
//   slug: 'firstname-lastname', type: 'Person',
//   nameEn: 'TODO Full name', nameAr: 'TODO الاسم',
//   roleEn: 'TODO e.g. SEO Lead', roleAr: 'TODO مثال: مسؤول السيو',
//   bioEn: 'TODO two or three sentences: experience, what they work on.',
//   bioAr: 'TODO نفس النبذة بالعربي.',
//   photo: '/authors/TODO.webp',            // square photo, at least 400x400
//   linkedin: 'https://www.linkedin.com/in/TODO',
// },
// then set `author: firstname-lastname` in the articles they wrote.

export interface Author {
  slug: string;
  /** 'Person' for a named writer; 'Organization' for the team fallback. Used in JSON-LD. */
  type: 'Person' | 'Organization';
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  bioEn: string;
  bioAr: string;
  photo: string;
  linkedin: string;
}

export const DEFAULT_AUTHOR = 'webwork-team';

export const authors: Author[] = [
  {
    slug: 'webwork-team',
    type: 'Organization',
    nameEn: 'Webwork Team',
    nameAr: 'فريق ويب وورك',
    roleEn: 'Web design, SEO and digital marketing team in Cairo',
    roleAr: 'فريق تصميم المواقع والسيو والتسويق الرقمي في القاهرة',
    // Facts confirmed by the owner (content/articles/verified-facts.md).
    bioEn: 'The Webwork team designs websites and online stores and runs SEO and advertising for companies in Egypt. More than 10 years of experience and 148 delivered projects.',
    bioAr: 'فريق ويب وورك بيصمم المواقع والمتاجر الإلكترونية وبيدير السيو والإعلانات للشركات في مصر. خبرة أكتر من 10 سنين و148 مشروع اتسلّم.',
    photo: '/logo-224.webp', // small copy of /logo.png (shown at most 112px)
    linkedin: '',
  },
];

export const authorPath = (slug: string, lang: 'en' | 'ar') => (lang === 'ar' ? `/ar/blog/author/${slug}` : `/blog/author/${slug}`);
