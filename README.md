# جواهری صدف — پروژه Next.js

تبدیل‌شده از نسخه‌ی HTML/CSS به **Next.js (App Router) + JSX + Tailwind CSS**، راست‌چین (RTL)، ریسپانسیو و mobile-first.

## اجرا

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## 🎨 تغییر رنگ‌ها

همه‌ی رنگ‌ها فقط در **یک جا** تعریف شده‌اند: بلوک `:root` در فایل `app/globals.css`.
مقدار هر رنگ به‌صورت `R G B` (با فاصله) نوشته می‌شود؛ مثلاً `#4B3028` ⟵ `75 48 40`.

| متغیر | کاربرد | مقدار فعلی |
|---|---|---|
| `--color-cream` | پس‌زمینه اصلی | `#FAF6F1` |
| `--color-pale` | پس‌زمینه روشن، حاشیه‌ها | `#EADDD1` |
| `--color-milk` | رنگ تأکیدی (آیکن‌ها) | `#B58E75` |
| `--color-chocolate` | رنگ اصلی برند (دکمه‌ها، بخش‌های تیره) | `#4B3028` |
| `--color-ink` | متن، هاور دکمه‌ها | `#30221D` |
| `--color-muted` | متن‌های کم‌رنگ | `#746055` |
| `--color-surface` | کارت‌ها، فیلترها، ژورنال | `#F0E9E1` |
| `--color-card` | کارت محصول | `#F8F5F1` |
| `--color-gold` / `--color-success` | قیمت و درصد تغییر در نوار طلا | `#DBB791` / `#A4C8AA` |
| `--color-newsletter` | پس‌زمینه خبرنامه | `#986C53` |
| `--color-promo-*` | بنر تبلیغاتی | — |

در کلاس‌ها از نام رنگ استفاده می‌شود: `bg-chocolate`، `text-muted`، `border-pale`،
و شفافیت هم کار می‌کند: `bg-chocolate/20`.

## ساختار

```
app/
  globals.css           ← رنگ‌ها (:root) + انیمیشن‌ها
  layout.jsx            ← فونت، هدر، فوتر، نوار پایین موبایل
  page.jsx              ← صفحه اصلی
  products/page.jsx     ← لیست محصولات + فیلتر (همان products.html)
  product/[id]/page.jsx ← جزئیات محصول (همان product.html)
  [slug]/page.jsx       ← صفحه‌های «به‌زودی» (سبد، حساب، مجله، ...)
components/             ← Header, Hero, DiscoverStrip, ProductCard, Footer, ...
lib/data.js             ← محصولات و دسته‌ها (نمونه) — با API جایگزین کنید
lib/site.js             ← منوها، لینک‌های فوتر، نرخ نمونه طلا
public/images/          ← تصاویر
```

## نقطه‌های شکست (tailwind.config.js)

`xs 500` · `sm 600` · `md 768` (موبایل ⟵ دسکتاپ) · `tab 900` (فیلتر) · `lg 1000` · `xl 1100` · `2xl 1200` · `3xl 1600`

## نکته‌ها

- آدرس‌ها از `products.html?id=…` به `/products` و `/product/[id]` تغییر کرده‌اند.
- فایل‌های cart/account/blog/… در زیپ نبودند؛ فعلاً صفحه‌ی «به‌زودی» نشان می‌دهند (`lib/site.js` ⟵ `STATIC_PAGES`).
- فرم خبرنامه مثل طرح اصلی غیرفعال است.
- فونت وزیرمتن (OFL) در `app/fonts` قرار دارد.
