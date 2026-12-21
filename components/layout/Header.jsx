'use client';

import Link from 'next/link';
import Brand from '../extra/Brand';
import { useSelector } from 'react-redux';
import { ChevronDown, Handbag, UserRound } from "lucide-react"
import MobileMenu from './MobileMenu';
import HeaderSearch from './HeaderSearch';

export default function Header() {
  const count = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.q, 0)
  );

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const iconLink = 'relative grid h-11 w-[42px] place-items-center md:w-[38px]';

    const menuItem = [
      {
        label: "زنانه",
        href: "/products?gender=women",
        columns: [
          {
            links: [
              { label: "انگشتر", href: "/products?gender=women&category=ring" },
              { label: "گردنبند", href: "/products?gender=women&category=necklace" },
              { label: "گوشواره", href: "/products?gender=women&category=earring" },
              { label: "دستبند", href: "/products?gender=women&category=bracelet" },
            ]
          }
        ],
      },
      {
        label: "مردانه",
        href: "/products?gender=men",
        columns: [
          {
            links: [
              { label: "انگشتر", href: "/products?gender=men&category=ring" },
              { label: "دستبند", href: "/products?gender=men&category=bracelet" },
              { label: "گردنبند", href: "/products?gender=men&category=necklace" },
            ],
          }
        ]
      },
      {
        label: "بچگانه",
        href: "/products?gender=kids",
        columns: [
          {
            links: [
              { label: "دستبند", href: "/products?gender=kids&category=bracelet" },
              { label: "گرنبند", href: "/products?gender=kids&category=necklace" },
              { label: "گوشواره", href: "/products?gender=kids&category=earring" },
            ],
          },
        ]
      },
      { label: "پیشنهادهای ویژه", href: "/products?sort=popular" },
      { label: "بلاگ", href: "/blog" }
    ];

  return (
    <>
      <header className="grid grid-cols-[84px_minmax(0,1fr)_84px] grid-rows-[auto_44px] items-center gap-y-2.5 px-[4%] pb-4 pt-3
        max-sm:sticky max-sm:top-0 max-sm:z-40 max-sm:bg-cream
        md:flex md:min-h-[110px] md:flex-wrap md:gap-x-5 md:gap-y-3 md:px-[5%] md:py-6
        2xl:flex-nowrap 2xl:gap-x-[clamp(12px,2vw,30px)]"
      >
        <MobileMenu></MobileMenu>

        <Brand className="col-start-2 row-start-1 min-w-0 md:col-auto md:row-auto md:min-w-[120px] 2xl:min-w-[155px]" />

        <nav className="hidden items-center justify-center gap-[clamp(10px,1.35vw,24px)] whitespace-nowrap border-t border-pale pt-3 text-[13px] md:order-3 md:flex md:basis-full 2xl:order-none 2xl:flex-1 2xl:basis-auto 2xl:justify-start 2xl:border-0 2xl:pt-0 2xl:text-[clamp(13px,.9vw,21px)]">
          <ul className="flex h-full items-center gap-9">
            {menuItem.map((item) => (
              <li key={item.href} className="relative group/item flex h-full items-center">
                <Link href={item.href} className="flex items-center text-sm text-ink transition-color cursor-pointer gap-1.5">
                  {item.label}

                  {item.columns && (
                    <ChevronDown
                      size={14}
                      className="transition-transform duration-500 group-hover/item:rotate-180 group-focus-within/item:rotate-180"
                    />
                  )}
                </Link>

                {/* منوی بزرگ */}
                {item.columns && (
                  <div className="invisible absolute inset-s-0 top-8 w-max min-w-48 z-50 bg-surface opacity-0 shadow-2xl transition-all duration-300
                    group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100
                    group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 rounded-md"
                  >
                    <div className="mx-auto  max-w-350 flex px-3 py-4">
                        {item.columns.map((col,index) => (
                          <div key={index}>
                              <ul className="space-y-4">
                                {col.links.map((link) => (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      className="text-sm text-chocolate transition-colors hover:text-ink"
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* در موبایل display:contents است تا آیتم‌ها در گرید هدر بنشینند */}
        <div className="contents md:ms-auto md:flex md:items-center md:gap-1.5 xl:gap-[15px] 2xl:ms-0">
          <HeaderSearch />

          {
            isAuthenticated ? (
              <Link href="/profile" aria-label="حساب کاربری" className={`${iconLink} col-start-3 row-start-1 justify-self-start`}>
                <UserRound size={20} strokeWidth={1.5}/>
              </Link>
            )
            :
            (
              <Link href="/login" aria-label="ورود" className={`${iconLink} col-start-3 row-start-1 justify-self-start`}>
                <UserRound size={20} strokeWidth={1.5}/>
              </Link>
            )
          }

          <Link href="/cart" aria-label={`سبد خرید، ${count} محصول`} className={`${iconLink} col-start-3 row-start-1 justify-self-end`}>
            <Handbag size={20} strokeWidth={1.5} />
            {
              count ?
                <span className="absolute left-px top-[3px] size-4 rounded-full bg-chocolate text-center text-[10px] leading-4 text-cream md:left-0 md:top-0">
                  {count}
                </span>
              : ''
            }
          </Link>
        </div>
      </header>
    </>
  );
}
