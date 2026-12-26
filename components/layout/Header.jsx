import Link from 'next/link';
import Brand from '../extra/Brand';
import { ChevronDown } from "lucide-react"
import MobileMenu from './MobileMenu';
import HeaderSearch from './HeaderSearch';
import { fetchCategories } from '@/app/api/categoryApi';
import AuthCheck from './AuthCheck';
import Cart from './Cart';

export default async function Header({siteInfo}) {
  const categories = await fetchCategories();

  return (
    <>
      <header className="grid grid-cols-[84px_minmax(0,1fr)_84px] grid-rows-[auto_44px] items-center gap-y-2.5 px-[4%] pb-4 pt-3
        max-sm:sticky max-sm:top-0 max-sm:z-40 max-sm:bg-cream
        md:flex md:min-h-[110px] md:flex-wrap md:gap-x-5 md:gap-y-3 md:px-[5%] md:py-6
        2xl:flex-nowrap 2xl:gap-x-[clamp(12px,2vw,30px)]"
      >
        <MobileMenu categories={categories}></MobileMenu>

        <Brand name={siteInfo?.shopName} logo={siteInfo?.logo} className="col-start-2 row-start-1 min-w-0 md:col-auto md:row-auto md:min-w-[120px] 2xl:min-w-[155px]" />

        <nav className="hidden items-center justify-center gap-[clamp(10px,1.35vw,24px)] whitespace-nowrap border-t border-pale pt-3 text-[13px] md:order-3 md:flex md:basis-full 2xl:order-none 2xl:flex-1 2xl:basis-auto 2xl:justify-start 2xl:border-0 2xl:pt-0 2xl:text-[clamp(13px,.9vw,21px)]">
          <ul className="flex h-full items-center gap-9">
            {categories.map((item) => (
              <li key={item.id} className="relative group/item flex h-full items-center">
                <Link href={`products?gender=${item.slug}`} className="flex items-center text-sm text-ink transition-color cursor-pointer gap-1.5">
                  {item.name}

                  {item.children && (
                    <ChevronDown
                      size={14}
                      className="transition-transform duration-500 group-hover/item:rotate-180 group-focus-within/item:rotate-180"
                    />
                  )}
                </Link>

                {/* منوی بزرگ */}
                {item.children && (
                  <div className="invisible absolute inset-s-0 top-8 w-max min-w-48 z-50 bg-surface opacity-0 shadow-2xl transition-all duration-300
                    group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100
                    group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 rounded-md"
                  >
                    <ul className="flex flex-col space-y-4 p-3">
                        {item.children.map((child) => (
                            <li key={child.id}>
                                <Link href={`products?gender=${item.slug}&category=${child.slug}`} className="text-sm text-chocolate transition-colors hover:text-ink">
                                    {child.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}

            <Link href="/products?sort=popular" className="flex items-center text-sm text-ink transition-color cursor-pointer gap-1.5">
              پیشنهادهای ویژه
            </Link>

            <Link href="/blog" className="flex items-center text-sm text-ink transition-color cursor-pointer gap-1.5">
              بلاگ
            </Link>
          </ul>
        </nav>

        {/* در موبایل display:contents است تا آیتم‌ها در گرید هدر بنشینند */}
        <div className="contents md:ms-auto md:flex md:items-center md:gap-1.5 xl:gap-[15px] 2xl:ms-0">
          <HeaderSearch />

          <AuthCheck></AuthCheck>

          <Cart></Cart>
        </div>
      </header>
    </>
  );
}
