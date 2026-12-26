"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const Chevron = ({ className = '' }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function MobileMenu({categories}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  // بستن با تغییر صفحه
  useEffect(() => setOpen(false), [pathname]);

  // قفل اسکرول + Escape
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      {/* دکمه همبرگری (فقط موبایل) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="باز کردن منو"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="grid size-11 place-items-center rounded-xl text-chocolate md:hidden"
      >
        <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      <div className={`fixed inset-0 z-[90] transition-[visibility] duration-300 md:hidden ${open ? 'visible' : 'invisible'}`}>
        {/* پس‌زمینه تیره */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* پنل: تمام‌قد، چسبیده به راست، گوشه‌ی گرد فقط سمت داخل */}
        <aside
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="منوی اصلی"
          className={`absolute inset-y-0 right-0 flex w-[min(86vw,340px)] flex-col rounded-s-none rounded-e-3xl bg-cream text-chocolate shadow-[-12px_0_40px_rgb(var(--color-ink)/.15)] transition-transform duration-300 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* سربرگ */}
          <div className="flex shrink-0 items-center justify-between border-b border-pale px-5 py-3">
            <strong className="text-[19px] font-normal">جواهری صدف</strong>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن منو"
              className="grid size-11 place-items-center rounded-xl"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {/* لیست */}
          <nav aria-label="منوی موبایل" className="flex-1 overflow-y-auto overscroll-contain px-3 py-3 pb-[calc(20px+env(safe-area-inset-bottom))]">
            {categories.map((item) =>
              <div key={item.id} className="border-b border-pale/70 last:border-0">
                <button
                  type="button"
                  aria-expanded={expanded === item.slug}
                  onClick={() => setExpanded(expanded === item.slug ? null : item.slug)}
                  className="flex min-h-12 w-full items-center justify-between px-3 text-[15px] transition-colors hover:bg-pale focus-visible:bg-pale"
                >
                  {item.name}
                  <Chevron className={`text-milk transition-transform duration-200 ${expanded === item.slug ? 'rotate-180' : ''}`} />
                </button>

                {/* زیرمنوی بازشونده */}
                <div className={`grid transition-[grid-template-rows] duration-300 ${expanded === item.slug ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <div className="mb-2 mr-3 grid border-r-2 border-pale pr-2">
                      <Link href={`/products?gender=${item.slug}`} tabIndex={expanded === item.slug ? 0 : -1} className="flex min-h-11 items-center rounded-lg px-3 text-sm text-chocolate hover:bg-pale">
                        همه‌ی {item.name}
                      </Link>
                      {item.children.map((child) => (
                        <Link
                          key={child.id}
                          href={`/products?gender=${item.slug}&category=${child.slug}`}
                          tabIndex={expanded === item.slug ? 0 : -1}
                          className="flex min-h-11 items-center rounded-lg px-3 text-sm text-muted hover:bg-pale hover:text-chocolate"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            <Link href="/products?sort=popular" className="flex min-h-12 w-full items-center justify-between px-3 text-[15px] transition-colors hover:bg-pale focus-visible:bg-pale border-b border-pale/70 last:border-0">
              پیشنهادهای ویژه
            </Link>

            <Link href="/blog" className="flex min-h-12 w-full items-center justify-between px-3 text-[15px] transition-colors hover:bg-pale focus-visible:bg-pale">
              بلاگ
            </Link>
          </nav>
        </aside>
      </div>
    </>
  );
}