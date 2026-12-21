/**
 * داده نمونه — با داده واقعی بک‌اند / API جایگزین شود.
 * img: نام فایل داخل public/images (بدون پسوند)
 */
export const CATS = {
  ring: 'انگشتر',
  necklace: 'گردنبند',
  bracelet: 'دستبند',
  earring: 'گوشواره',
  'half-set': 'نیم‌ست',
  bangle: 'النگو',
};

export const GENDERS = {
  women: 'زنانه',
  men: 'مردانه',
  kids: 'بچگانه',
};

export const PRODUCTS = [
  { id: 'demo-1', n: 'انگشتر نگین‌دار صدف', c: 'ring', w: 2.45, p: 18400000, k: 18, img: 'ring', b: 'محبوب', pop: 9 },
  { id: 'demo-2', n: 'گردنبند آویز سبز', c: 'necklace', w: 3.2, p: 24800000, k: 18, img: 'necklace', pop: 7 },
  { id: 'demo-3', n: 'دستبند ظریف نگین‌دار', c: 'bracelet', w: 4.1, p: 31200000, k: 18, img: 'bracelet', pop: 6 },
  { id: 'demo-4', n: 'گوشواره حلقه‌ای پیچ', c: 'earring', w: 2.8, p: 21600000, k: 18, img: 'jewelry', b: 'جدید', pop: 8 },
  { id: 'demo-5', n: 'انگشتر ظریف نگین‌دار', c: 'ring', w: 1.9, p: 14900000, k: 18, img: 'ring', pop: 5 },
  { id: 'demo-6', n: 'نیم‌ست آویز مرواریدی', c: 'half-set', w: 8.5, p: 62000000, k: 18, img: 'necklace', b: 'جدید', pop: 4 },
  { id: 'demo-7', n: 'النگو طرح دست‌ساز', c: 'bangle', w: 9.8, p: 71500000, k: 18, img: 'bracelet', pop: 3 },
  { id: 'demo-8', n: 'گوشواره میخی کلاسیک', c: 'earring', w: 1.6, p: 12800000, k: 18, img: 'jewelry', pop: 10 },
  { id: 'demo-9', n: 'انگشتر سولیتر', c: 'ring', w: 3.4, p: 25900000, k: 18, img: 'ring', pop: 2 },
  { id: 'demo-10', n: 'دستبند زنجیری ماهی', c: 'bracelet', w: 3.0, p: 22400000, k: 18, img: 'bracelet', pop: 1 },
];

/** قیمت هر گرم طلای ۱۸ عیار (تومان) — برای محاسبه جزئیات قیمت */
export const GOLD18 = 4890000;

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
