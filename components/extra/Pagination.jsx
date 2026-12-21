import Link from 'next/link';
import { fa } from '@/lib/format';
import { getPageRange } from '@/lib/paginate';
 
/**
 * صفحه‌بندی قابل استفاده در همه‌جا — دو حالت:
 *
 * ۱) حالت لینک (صفحه‌های سرور؛ آدرس قابل اشتراک‌گذاری، مثل /blog?page=2)
 *    <Pagination page={2} totalPages={8} basePath="/blog" query={{ category }} />
 *
 * ۲) حالت دکمه (لیست‌های کلاینتی که state دارند)
 *    <Pagination page={page} totalPages={n} onChange={setPage} />
 *
 * props:
 *   page        شماره‌ی صفحه‌ی فعلی (از ۱)
 *   totalPages  تعداد کل صفحه‌ها (اگر ≤ ۱ باشد چیزی نمایش داده نمی‌شود)
 *   onChange    اگر بدهید، به‌جای لینک از دکمه استفاده می‌شود
 *   basePath    آدرس صفحه (فقط حالت لینک)، مثلاً '/blog'
 *   query       پارامترهای دیگر که باید حفظ شوند، مثلاً { category: 'آموزش' }
 *   pageParam   نام پارامتر صفحه در آدرس (پیش‌فرض 'page')
 *   siblings    تعداد شماره‌ی دو طرف صفحه‌ی فعلی (پیش‌فرض ۱)
 */
export default function Pagination({
  page = 1,
  totalPages,
  onChange,
  basePath = '/',
  query = {},
  pageParam = 'page',
  siblings = 1,
  className = '',
}) {
  if (!totalPages || totalPages <= 1) return null;
  const current = Math.min(Math.max(1, page), totalPages);
 
  const href = (p) => {
    const sp = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') sp.set(k, String(v));
    });
    if (p > 1) sp.set(pageParam, String(p)); // صفحه‌ی ۱ در آدرس نمی‌آید
    const s = sp.toString();
    return s ? `${basePath}?${s}` : basePath;
  };
 
  const base =
    'inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border px-3 text-xs transition-colors';
  const idle = 'border-chocolate/[.22] text-chocolate hover:bg-pale';
  const active = 'border-chocolate bg-chocolate text-cream';
  const disabled = 'pointer-events-none border-chocolate/10 text-muted/50';
 
  // یک آیتم: لینک یا دکمه (بسته به حالت)
  const Item = ({ p, label, cls, children, isDisabled }) => {
    if (isDisabled) {
      return <span aria-disabled="true" className={`${base} ${disabled}`}>{children}</span>;
    }
    return onChange ? (
      <button type="button" onClick={() => onChange(p)} aria-label={label} className={`${base} ${cls}`}>
        {children}
      </button>
    ) : (
      <Link href={href(p)} aria-label={label} className={`${base} ${cls}`}>
        {children}
      </Link>
    );
  };
 
  return (
    <nav aria-label="صفحه‌بندی" className={`flex items-center justify-center gap-1.5 sm:gap-2 ${className}`}>
      {/* در RTL «قبلی» سمت راست است */}
      <Item p={current - 1} label="صفحه‌ی قبلی" cls={idle} isDisabled={current === 1}>
        <span aria-hidden="true" className="me-1.5">→</span> قبلی
      </Item>
 
      {/* موبایل: متن فشرده */}
      <span className="px-2 text-xs text-muted sm:hidden" aria-live="polite">
        صفحه {fa(current)} از {fa(totalPages)}
      </span>
 
      {/* تبلت و دسکتاپ: شماره‌ها */}
      <ul className="hidden items-center gap-2 sm:flex">
        {getPageRange(current, totalPages, siblings).map((p, i) =>
          p === '…' ? (
            <li key={`dots-${i}`} aria-hidden="true" className="px-1 text-muted">…</li>
          ) : (
            <li key={p}>
              <Item p={p} label={`صفحه‌ی ${fa(p)}`} cls={p === current ? `${active} pointer-events-none` : idle}>
                <span aria-current={p === current ? 'page' : undefined}>{fa(p)}</span>
              </Item>
            </li>
          )
        )}
      </ul>
 
      <Item p={current + 1} label="صفحه‌ی بعدی" cls={idle} isDisabled={current === totalPages}>
        بعدی <span aria-hidden="true" className="ms-1.5">←</span>
      </Item>
    </nav>
  );
}