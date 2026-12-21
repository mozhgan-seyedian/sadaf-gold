'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import Breadcrumbs from '../extra/Breadcrumbs';
import { useDispatch, useSelector } from 'react-redux';
import { showMessage } from '../../app/redux/features/message/messageSlice';
import { setQty, add, remove } from '../../app/redux/features/cart/cartSlice';
import ProductCard from './ProductCard';
import { OutlineLink } from '../home/SectionHeading';
import { CATS, GOLD18 } from '@/lib/data';
import { fa } from '@/lib/format';
import { Box, Handbag, ShieldCheck, Truck } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

const SIZES = {
  ring: ['۵', '۶', '۷', '۸', '۹', '۱۰'],
  bracelet: ['۱۶ سانت', '۱۷ سانت', '۱۸ سانت', '۱۹ سانت'],
  bangle: ['کوچک', 'متوسط', 'بزرگ'],
  necklace: ['۴۰ سانت', '۴۵ سانت', '۵۰ سانت'],
};

const btnSolid = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[40px] bg-chocolate px-7 text-[13px] text-cream transition hover:bg-ink active:scale-[.98]';

export default function ProductDetail({ product: p, related }) {
  const dispatch = useDispatch();
  const sizes = SIZES[p.c];
  const [size, setSize]   = useState(sizes?.[0]);
  const [slide, setSlide] = useState(0);
  
  const cartItem = useSelector((state) =>
    state.cart.items.find(
      (item) => item.id === p.id && item.s === size
    )
  );

  const ready = useSelector((state) => state.cart.ready);
  const quantity = cartItem?.q ?? 0;
  const track = useRef(null);

  // محاسبه‌ی نمونه‌ی جزئیات قیمت
  const gold  = Math.round(p.w * GOLD18);
  const rest  = p.p - gold;
  const wage  = Math.round((rest * 0.7) / 1000) * 1000;
  const tax   = Math.round((rest * 0.1) / 1000) * 1000;
  const profit  = rest - wage - tax;

  const images = [
    "necklace.jpg",
    "productg-m-558.jpg",
    "cls-21.jpg",
    "collection-s-28.jpg",
    "productg-m-559.jpg"
  ];

  const go = (i) => {
    const el = track.current;
    if (!el) return;
    const dir = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: dir * i * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  };
  
  const onScroll = (e) => {
    const el = e.currentTarget;
    setSlide(Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
  };

  const addToCart = () => {
    dispatch(
      add({
        id: p.id,
        size,
        q: 1,
      })
    );

    dispatch(showMessage('به سبد خرید اضافه شد'));
  };

  const increaseQuantity = () => {
    if (quantity === 0) {
      addToCart();
      return;
    }

    if (quantity >= 9) return;

    dispatch(
      setQty({
        id: p.id,
        size,
        q: quantity + 1,
      })
    );
  };

  const decreaseQuantity = () => {
    if (quantity <= 1) {
      dispatch(remove({ id: p.id, size }));
      dispatch(showMessage('از سبد خرید حذف شد'));
      return;
    }

    dispatch(
      setQty({
        id: p.id,
        size,
        q: quantity - 1,
      })
    );
  };

  const acc = 'group border-t border-pale last:border-b';
  const accSummary = "flex min-h-[52px] cursor-pointer list-none items-center justify-between text-[13px] [&::-webkit-details-marker]:hidden after:content-['+'] after:text-xl group-open:after:content-['−']";

  return (
    <main className="px-[5%] pb-6 sm:px-[6%] sm:pb-14 sm:pt-1.5">
      <Breadcrumbs
        items={[
          { label: 'خانه', href: '/' },
          { label: 'محصولات', href: '/products' },
          { label: CATS[p.c], href: `/products?category=${p.c}` },
          { label: p.n },
        ]}
      />

      <div className="grid items-start gap-[clamp(24px,4.5vw,72px)] tab:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* گالری */}
        <div className="-mx-[5%] grid grid-cols-1 gap-3.5 sm:mx-0 sm:grid-cols-[76px_minmax(0,1fr)] tab:sticky tab:top-4">
          <div className="hidden flex-col gap-2.5 sm:flex">
            {images.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => go(index)}
                aria-current={slide === index}
                aria-label={`تصویر ${index + 1}`}
                className={`relative size-[76px] overflow-hidden rounded-2xl border-[1.5px] bg-pale p-0 ${
                  slide === index ? 'border-chocolate opacity-100' : 'border-transparent opacity-70'
                }`}
              >
                <Image src={`/images/${item}`} alt="" fill sizes="76px" className="object-cover" />
              </button>
            ))}
          </div>

          <div className="min-w-0">
            <div
              ref={track}
              onScroll={onScroll}
              tabIndex={0}
              aria-label={`گالری تصاویر ${p.n}`}
              className="no-scrollbar flex aspect-square snap-x snap-mandatory overflow-x-auto rounded-lg bg-pale sm:rounded-[28px_100px_28px_28px]"
            >
              {images.map((item, index) => (
                <div key={index} className="relative aspect-square w-full snap-center">
                  <Image
                    src={`/images/${item}`}
                    alt="IMG"
                    fill
                    sizes="(min-width:900px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="mt-3 flex justify-center gap-1.5 sm:hidden">
              {images.map((_, index) => (
                <i key={index} className={`h-1.5 rounded-md transition-all duration-200 ${slide === index ? 'w-5 bg-chocolate' : 'w-1.5 bg-chocolate/25'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* اطلاعات محصول */}
        <div>
          <h1 className="mb-1.5 mt-1 text-[25px] font-normal leading-[1.5] text-chocolate sm:text-[clamp(26px,2.5vw,38px)]">{p.n}</h1>
          <p className="mb-[18px] text-[11px] text-muted">کد محصول: {p.id.toUpperCase()} · موجود در گالری</p>

          <dl className="mb-5 grid grid-cols-3 gap-2 sm:gap-2.5">
            {[
              ['عیار', fa(p.k)],
              ['وزن', `${fa(p.w, 2)} گرم`],
              ['اجرت ساخت', `${fa(Math.round((wage / gold) * 100))}٪`],
            ].map(([t, v]) => (
              <div key={t} className="rounded-[14px] bg-surface p-2.5 sm:rounded-[18px] sm:px-3.5 sm:py-3">
                <dt className="text-[10px] text-muted">{t}</dt>
                <dd className="mt-1 text-[13px] sm:text-sm">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mb-5 border-y border-pale py-4">
            <p className="text-[clamp(26px,2.4vw,34px)]">
              {fa(p.p)} <small className="text-xs">تومان</small>
            </p>
            <details className="mt-2 text-xs">
              <summary className="flex min-h-9 w-[135px] rounded-full cursor-pointer items-center text-ink bg-surface px-3">جزئیات محاسبه قیمت</summary>
              <dl className="mt-1.5">
                <div className="flex justify-between border-b border-dashed border-chocolate/15 py-1.5">
                  <dt className="text-muted">ارزش طلا ({fa(p.w, 2)} گرم × {fa(GOLD18)})</dt>
                  <dd>{fa(gold)}</dd>
                </div>
                <div className="flex justify-between border-b border-dashed border-chocolate/15 py-1.5">
                  <dt className="text-muted">اجرت ساخت</dt>
                  <dd>{fa(wage)}</dd>
                </div>
                <div className="flex justify-between border-b border-dashed border-chocolate/15 py-1.5">
                  <dt className="text-muted">سود فروشنده</dt>
                  <dd>{fa(profit)}</dd>
                </div>
                <div className="flex justify-between border-b border-dashed border-chocolate/15 py-1.5">
                  <dt className="text-muted">مالیات</dt>
                  <dd>{fa(tax)}</dd>
                </div>
              </dl>
            </details>
          </div>

          {sizes && (
            <>
              <div className="mb-2.5 flex justify-between text-xs">
                <span>انتخاب سایز: <b className="font-normal">{size}</b></span>
                <Link href="/size-guide" className="text-[11px] underline">راهنمای سایز</Link>
              </div>
              <div role="group" aria-label="سایز" className="mb-5 flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => setSize(s)}
                    className={`min-h-11 min-w-12 rounded-[30px] border px-3.5 text-[13px] ${
                      size === s ? 'border-chocolate bg-chocolate text-cream' : 'border-chocolate/[.22] text-ink'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}

          {
            ready && (
              <div className="mb-[22px] flex items-center gap-3 max-sm:hidden">
                {quantity > 0  ? (
                  <div className="flex shrink-0 items-center rounded-[30px] border border-chocolate/[.22]">
                    <button
                      type="button"
                      aria-label="کاهش تعداد"
                      onClick={decreaseQuantity}
                      className="h-12 w-11 text-xl text-chocolate"
                    >
                      −
                    </button>

                    <output aria-live="polite" className="min-w-7 text-center text-sm">
                      {quantity}
                    </output>

                    <button
                      type="button"
                      aria-label="افزایش تعداد"
                      onClick={increaseQuantity}
                      disabled={quantity >= 9}
                      className="h-12 w-11 text-xl text-chocolate disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={addToCart}
                    className={`${btnSolid} flex-1`}
                  >
                    افزودن به سبد خرید
                    <Handbag size={18} strokeWidth={2} />
                  </button>
                )}
              </div>
            )
          }
          
          <ul className="mb-5 grid list-none gap-2.5 p-0 max-sm:mt-5">
              <li className="flex items-center gap-3 text-xs">
                <ShieldCheck size={34} strokeWidth={1.5} className="rounded-full border border-chocolate/[.29] p-[7px] text-chocolate" />
                فاکتور رسمی و ضمانت اصالت طلا
              </li>
               <li className="flex items-center gap-3 text-xs">
                <Box size={34} strokeWidth={1.5} className="rounded-full border border-chocolate/[.29] p-[7px] text-chocolate" />
                بسته‌بندی هدیه رایگان
              </li>
               <li className="flex items-center gap-3 text-xs">
                <Truck size={34} strokeWidth={1.5} className="rounded-full border border-chocolate/[.29] p-[7px] text-chocolate" />
                ارسال بیمه‌شده به سراسر کشور
              </li>
          </ul>

          <details className={acc} open>
            <summary className={accSummary}>مشخصات</summary>
            <p className="mb-3.5 text-xs leading-loose text-muted-strong">
              طلای {fa(p.k)} عیار با وزن {fa(p.w, 2)} گرم. ساخت دست‌ساز با نگین و پرداخت براق.
            </p>
          </details>
          <details className={acc}>
            <summary className={accSummary}>ارسال و بسته‌بندی</summary>
            <p className="mb-3.5 text-xs leading-loose text-muted-strong">
              سفارش‌ها با بسته‌بندی ضدضربه و بیمه ارسال می‌شوند. زمان تحویل پس از ثبت سفارش اعلام می‌شود.
            </p>
          </details>
          <details className={acc}>
            <summary className={accSummary}>بازگشت و تعویض</summary>
            <p className="mb-3.5 text-xs leading-loose text-muted-strong">
              در صورت مغایرت سایز یا ایراد ساخت، محصول طبق قوانین گالری قابل تعویض است.
            </p>
          </details>
        </div>
      </div>

      <section aria-labelledby="related-title" className="mt-14">
        <div className="mb-[18px] flex items-center justify-between gap-2.5 sm:mb-6 sm:gap-5">
          <h2 id="related-title" className="text-[23px] font-normal leading-[1.6] sm:text-[26px] 2xl:text-[clamp(29px,2vw,48px)]">شاید بپسندید</h2>
          <OutlineLink href={`/products?category=${p.c}`}>مشاهده همه <span>←</span></OutlineLink>
        </div>
        <div className="min-w-0 w-full flex-1">
          <Swiper
            slidesPerView={5}
            spaceBetween={10}
            breakpoints={{
              380:  { slidesPerView: 2,   spaceBetween: 12 },
              768:  { slidesPerView: 3,   spaceBetween: 14 },
              1024: { slidesPerView: 4, spaceBetween: 14 },
            }}
            className={`w-full transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}
          >
            {related.map((r) => (
              <SwiperSlide key={r.id} className="!h-auto px-1 py-2">
                <ProductCard p={r} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* نوار خرید ثابت پایین (موبایل) */}
      <div className="fixed inset-x-0 bottom-0 z-[60] flex items-center gap-3.5 border-t border-pale bg-cream px-[5%] pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_rgb(var(--color-ink)/.08)] sm:hidden">
        <div className="text-[10px] leading-normal text-muted">
          قیمت
          <b className="block text-base font-normal text-ink">
            {fa(p.p)} تومان
          </b>
        </div>

        {quantity > 0 ? (
          <div className="flex flex-1 items-center justify-between rounded-[30px] border border-chocolate/[.22]">
            <button
              type="button"
              aria-label="کاهش تعداد"
              onClick={decreaseQuantity}
              className="h-12 w-12 text-xl text-chocolate"
            >
              −
            </button>

            <output aria-live="polite" className="text-sm">
              {quantity}
            </output>

            <button
              type="button"
              aria-label="افزایش تعداد"
              onClick={increaseQuantity}
              disabled={quantity >= 9}
              className="h-12 w-12 text-xl text-chocolate disabled:opacity-40"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={addToCart}
            className={`${btnSolid} flex-1`}
          >
            افزودن به سبد
          </button>
        )}
      </div>
    </main>
  );
}
