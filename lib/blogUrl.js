/**
 * ساخت آدرس صفحه‌ی بلاگ با فیلترها — فقط پارامترهای پر در آدرس می‌آیند.
 *   blogHref({ category: 'آموزش', tag: 'عیار', q: 'طلا', page: 2 })
 *   ⟵ /blog?category=...&tag=...&q=...&page=2
 * (جدا از lib/blog.js تا کامپوننت‌های کلاینتی داده‌ی مقاله‌ها را وارد باندل نکنند)
 */
export function blogHref({ category, tag, q, page } = {}) {
  const sp = new URLSearchParams();
  if (category) sp.set('category', category);
  if (tag) sp.set('tag', tag);
  if (q && q.trim()) sp.set('q', q.trim());
  if (page > 1) sp.set('page', String(page));
  const s = sp.toString();
  return s ? `/blog?${s}` : '/blog';
}