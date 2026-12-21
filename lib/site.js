import { CATS } from './data';

export const SITE = {
  name: 'جواهری صدف',
  nameEn: 'SADAF JEWELRY',
  tagline: 'ظرافتی برای هر روز، درخششی برای همیشه',
};

/** نرخ نمونه — به API قیمت لحظه‌ای وصل شود */
export const GOLD_TICKER = {
  k18: 4890000,
  k24: 6520000,
  change: '۰٫۸٪ ▲',
  updated: 'نرخ نمونه',
};

const cat = (k) => ({ label: CATS[k], href: `/products?category=${k}` });

/** منوی دسکتاپ */
export const NAV_LINKS = [
  cat('earring'),
  cat('ring'),
  cat('bracelet'),
  cat('necklace'),
  { label: 'پیشنهادهای ویژه', href: '/products?sort=popular' },
];

/** منوی کشویی موبایل */
export const MOBILE_MENU = [
  {
    links: [
      { label: 'صفحه اصلی', href: '/' },
      { label: 'همه محصولات', href: '/products' },
    ],
  },
  {
    title: 'دسته‌بندی محصولات',
    links: ['earring', 'ring', 'bracelet', 'necklace', 'half-set', 'bangle'].map(cat),
  },
  {
    title: 'خرید از صدف',
    links: [
      { label: 'جدیدترین‌ها', href: '/products?sort=newest' },
      { label: 'پرفروش‌ها', href: '/products?sort=popular' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'خرید طلا',
    links: [
      ...['ring', 'necklace', 'bracelet', 'earring', 'half-set', 'bangle'].map(cat),
      { label: 'همه محصولات', href: '/products' },
    ],
  },
  {
    title: 'راهنمای خرید',
    links: [
      { label: 'نحوه ثبت سفارش', href: '/buying-guide' },
      { label: 'راهنمای سایز', href: '/size-guide' },
      { label: 'روش‌های ارسال', href: '/shipping' },
      { label: 'پرسش‌های متداول', href: '/faq' },
      { label: 'نگهداری از طلا', href: '/care' },
    ],
  },
  {
    title: 'درباره صدف',
    links: [
      { label: 'درباره‌ما', href: '/about' },
      { label: 'تماس با‌ما', href: '/contact' },
      { label: 'قوانین و مقررات', href: '/terms' },
      { label: 'حریم خصوصی', href: '/privacy' },
    ],
  },
];

/** صفحه‌هایی که در فایل‌های اصلی نبودند — فعلاً صفحه «به‌زودی» نشان می‌دهند */
export const STATIC_PAGES = {
  shipping: 'روش‌های ارسال',
  'size-guide': 'راهنمای سایز',
  'buying-guide': 'نحوه ثبت سفارش',
  care: 'نگهداری از طلا',
  'payment-guide': 'راهنمای پرداخت',
};
