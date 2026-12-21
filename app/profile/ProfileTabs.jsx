'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { LayoutList, LogOut, MapPinHouse, UserRound } from 'lucide-react';
import ConfirmBox from '@/components/extra/ConfirmBox';
import { logOut } from '../redux/features/auth/authSlice'

// کاربر نمونه — با اطلاعات واقعی کاربر لاگین‌شده جایگزین شود
const USER = { name: 'سارا احمدی', phone: '۰۹۱۲۳۴۵۶۷۸۹' };

const Tabs = [
  { href: '/profile/orders', label: 'سفارش‌ها', Icon: LayoutList },
  { href: '/profile/addresses', label: 'آدرس‌ها', Icon: MapPinHouse },
  { href: '/profile', label: 'اطلاعات کاربری', Icon: UserRound },
];

export default function ProfileTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const [confirm, setConfirm] = useState(false);
  const isActive = (href) => (href === '/profile' ? pathname === '/profile' : pathname.startsWith(href));

  useEffect(() => {
    if (!confirm) return;
    const onKey = (e) => e.key === 'Escape' && setConfirm(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirm]);

  const logout = async () => {
    // TODO: درخواست خروج از حساب را به بک‌اند بزنید و توکن/کوکی را پاک کنید
    // await fetch('/api/auth/logout', { method: 'POST' });
    localStorage.removeItem('authentication');
    dispatch(logOut());
    setConfirm(false);
    router.push('/login');
  };

  const item = 'flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-[30px] border px-4 text-xs transition-colors tab:w-full tab:rounded-2xl tab:border-transparent tab:px-4 tab:text-[13px]';

  return (
    <aside className="min-w-0 tab:sticky tab:top-4 tab:rounded-[26px] tab:bg-surface tab:p-4">
      {/* کارت کاربر */}
      <div className="mb-4 flex items-center gap-3 tab:mb-3 tab:border-b tab:border-chocolate/[.13] tab:pb-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-chocolate text-lg text-cream">
          {USER.name[0]}
        </span>
        <div className="min-w-0">
          <strong className="block truncate text-sm font-normal text-chocolate">{USER.name}</strong>
          <span className="text-[11px] text-muted">{USER.phone}</span>
        </div>
      </div>

      {/* تب‌ها: موبایل = چیپ‌های اسکرول‌شونده، دسکتاپ = منوی عمودی */}
      <nav
        aria-label="منوی پروفایل"
        className="no-scrollbar -mx-[5%] flex gap-2 overflow-x-auto px-[5%] pb-1 sm:mx-0 sm:px-0 tab:flex-col tab:gap-1 tab:overflow-visible tab:pb-0"
      >
        {Tabs.map(({href, label, Icon}) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? 'page' : undefined}
            className={`${item} ${
              isActive(href)
                ? 'border-chocolate bg-chocolate text-cream'
                : 'border-chocolate/[.22] text-chocolate hover:bg-pale'
            }`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => setConfirm(true)}
          className={`${item} text-red-800 hover:bg-pale tab:mt-2`}
        >
          <LogOut size={18} />
          خروج از حساب
        </button>
      </nav>

      {/* تأیید خروج */}
      {confirm && (
        <ConfirmBox
          title="از حساب خارج می‌شوید؟"
          successBtn="خروج"
          cancelBtn="انصراف"
          onCancel={() => setConfirm(false)}
          onConfirm={logout}
        />
      )}
    </aside>
  );
}
