/**
 * رنگ‌ها اینجا «نام‌گذاری» می‌شوند و مقدار واقعی‌شان در app/globals.css (بلوک :root) است.
 * برای تغییر رنگ سایت فقط همان بلوک :root را ویرایش کنید.
 */
const color = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '500px',
      sm: '600px',
      md: '768px', // موبایل ⟵ دسکتاپ (هدر، هیرو، ...)
      tab: '900px', // فیلتر محصولات: پنل کناری ⟵ شیت پایین
      lg: '1000px',
      xl: '1100px',
      '2xl': '1200px', // هدر تک‌ردیفه
      '3xl': '1600px', // صفحه‌های خیلی بزرگ
    },
    extend: {
      colors: {
        cream: color('cream'), // پس‌زمینه اصلی
        pale: color('pale'), // پس‌زمینه‌های روشن‌تر، حاشیه‌ها
        milk: color('milk'), // رنگ تأکیدی (آیکن‌ها، نقطه‌ها)
        chocolate: color('chocolate'), // رنگ اصلی برند (دکمه‌ها، بخش‌های تیره)
        ink: color('ink'), // رنگ متن و هاور دکمه‌ها
        muted: color('muted'), // متن‌های کم‌رنگ
        'muted-strong': color('muted-strong'),
        surface: color('surface'), // کارت‌ها / فیلترها / ژورنال
        card: color('card'), // پس‌زمینه کارت محصول
        gold: color('gold'), // قیمت در نوار طلا
        success: color('success'), // درصد تغییر قیمت
        accent: color('accent'), // ستاره‌ی بنر
        newsletter: color('newsletter'),
        'newsletter-text': color('newsletter-text'),
        'footer-text': color('footer-text'),
        'promo-from': color('promo-from'),
        'promo-to': color('promo-to'),
        'promo-mobile-top': color('promo-mobile-top'),
        'gold-light': color('gold-light'),
        'gold-mid': color('gold-mid'),
        'gold-deep': color('gold-deep'),
        'gold-end': color('gold-end'),
        'gold-soft': color('gold-soft'),
      },
      fontFamily: {
        sans: ['var(--font-vazirmatn)', 'Tahoma', 'sans-serif'],
        display: ['Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-panel':
          'linear-gradient(115deg, rgb(var(--color-pale)), rgb(var(--color-cream)))',
        'promo-desktop':
          'linear-gradient(120deg, rgb(var(--color-promo-from)), rgb(var(--color-promo-to)))',
        'promo-mobile':
          'linear-gradient(180deg, rgb(var(--color-promo-mobile-top)) 0%, rgb(var(--color-promo-from)) 68%, rgb(var(--color-cream)) 100%)',
        'journal-fade':
          'linear-gradient(to bottom, rgb(var(--color-surface)) 0%, rgb(var(--color-surface)) 48%, rgb(var(--color-surface) / .82) 68%, rgb(var(--color-surface) / .35) 86%, rgb(var(--color-surface) / 0) 100%)',
      },
    },
  },
  plugins: [],
};
