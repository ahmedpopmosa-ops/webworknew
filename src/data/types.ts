export interface ServiceFAQ {
  qEn: string;
  aEn: string;
  qAr: string;
  aAr: string;
}

export interface ServiceFeature {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface ServiceProcess {
  stepEn: string;
  stepAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface ServiceDetail {
  slug: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  h1En: string;
  h1Ar: string;
  introEn: string[];
  introAr: string[];
  features: ServiceFeature[];
  process: ServiceProcess[];
  benefitsEn: string[];
  benefitsAr: string[];
  whyUsEn: string[];
  whyUsAr: string[];
  faqs: ServiceFAQ[];
  img: string;
  /** Optional heading for the intro section (defaults to "What is <title>?"). */
  overviewHeadingEn?: string;
  overviewHeadingAr?: string;
  /** Live examples of this service (e.g. 360 tours) shown embedded on the service page. */
  demos?: ServiceDemo[];
}

export interface ServiceDemo {
  nameEn: string;
  nameAr: string;
  url: string;
  portfolioSlug?: string;
}
