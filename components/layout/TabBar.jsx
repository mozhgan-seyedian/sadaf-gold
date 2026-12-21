'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { House, Search, Handbag, UserRound } from 'lucide-react';

const tabs = [
  { href: '/', Icon: House, label: 'خانه' },
  { href: '#search', Icon: Search, label: 'جست‌وجو' },
  { href: '/cart', Icon: Handbag, label: 'سبد' },
  { href: '/account', Icon: UserRound, label: 'حساب' },
];

/** نوار ناوبری شناور پایین — فقط موبایل (در صفحه محصول مخفی است) */
export default function TabBar() {
  const pathname = usePathname();
  const count = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.q, 0)
  );

  if (pathname.startsWith('/product/')) return null;

  const isCurrent = (href) => (href === '/' ? pathname === '/' : !href.startsWith('#') && pathname.startsWith(href));

  const focusSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => document.getElementById('header-search')?.focus(), 250);
  };

  const cls = (current) =>
    `relative grid min-h-[50px] content-center justify-items-center gap-0.5 rounded-[22px] text-[10px] transition-colors ${
      current ? 'bg-cream text-chocolate' : 'text-pale'
    }`;

  return (
    <nav
      aria-label="ناوبری سریع"
      className="fixed inset-x-3 bottom-[calc(10px+env(safe-area-inset-bottom))] z-1 grid grid-cols-4 gap-0.5 rounded-[28px] bg-chocolate p-1.5 shadow-[0_14px_34px_rgb(var(--color-ink)/.33)] sm:hidden"
    >
      {tabs.map(({ href, Icon, label }) =>
        href.startsWith('#') ? (
          <button key={href} type="button" onClick={focusSearch} className={cls(false)}>
            <Icon size={22} strokeWidth={1.75} />
            {label}
          </button>
        ) : (
          <Link
            key={href}
            href={href}
            aria-current={isCurrent(href) ? 'page' : undefined}
            className={cls(isCurrent(href))}
          >
            <Icon size={22} strokeWidth={1.75} />
            {label}
            {href === '/cart' && count > 0 && (
              <b className="absolute right-1/2 top-[3px] -mr-5 grid h-4 min-w-4 place-items-center rounded-lg bg-milk px-[3px] text-[9px] font-normal text-cream">
                {count}
              </b>
            )}
          </Link>
        )
      )}
    </nav>
  );
}