import Link from 'next/link';

/** items: [{label, href?}] — آخرین مورد صفحه‌ی جاری است */
export default function Breadcrumbs({ items }) {
  return (
    <nav
      aria-label="مسیر صفحه"
      className="no-scrollbar mb-3 mt-0.5 flex gap-2 overflow-x-auto whitespace-nowrap text-[10px] text-muted sm:my-1.5 sm:mb-[18px] sm:flex-wrap sm:overflow-visible sm:text-[13px]"
    >
      {items.map((it, i) => (
        <span key={i} className="flex gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {it.href ? (
            <Link href={it.href} className="hover:text-chocolate hover:underline">{it.label}</Link>
          ) : (
            <span aria-current="page" className="text-chocolate">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
