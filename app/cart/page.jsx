'use client';

import { Check, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setQty, remove } from '../redux/features/cart/cartSlice';
import { showMessage } from '../redux/features/message/messageSlice';
import { getProduct } from '@/lib/data';
import { fa } from '@/lib/format';

/* ---------- تنظیمات (اینجا عوض کنید) ---------- */
const FREE_SHIPPING_FROM = 20_000_000; // ارسال رایگان از این مبلغ به بالا (تومان)
const SHIPPING_FEE = 150_000; // هزینه ارسال زیر آن
// کدهای تخفیف نمونه — TODO: اعتبارسنجی را به بک‌اند بسپارید
const COUPONS = { SADAF10: 10, GOLD5: 5 }; // درصد تخفیف

const money = (n) => fa(n);

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const ready = useSelector((state) => state.cart.ready);

  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState(null); // { code, percent }
  const [couponError, setCouponError] = useState('');

  // آیتم‌های سبد + اطلاعات محصول (محصول حذف‌شده نادیده گرفته می‌شود)
  const rows = items
    .map((i) => ({ ...i, p: getProduct(i.id) }))
    .filter((r) => r.p);

  const subtotal = rows.reduce((s, r) => s + r.p.p * r.q, 0);
  const discount = coupon ? Math.round((subtotal * coupon.percent) / 100 / 1000) * 1000 : 0;
  const freeShipping = subtotal >= FREE_SHIPPING_FROM;
  const shipping = rows.length === 0 || freeShipping ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_FROM) * 100));

  const applyCoupon = (e) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) return setCouponError('کد تخفیف را وارد کنید.');
    if (!COUPONS[c]) return setCouponError('این کد تخفیف معتبر نیست.');
    setCoupon({ code: c, percent: COUPONS[c] });
    setCouponError('');
    setCode('');
    dispatch(showMessage(`کد تخفیف ${fa(COUPONS[c])}٪ اعمال شد`));
  };

  const removeRow = (r) => {
    dispatch(remove({ id: r.id, size: r.s }));
    dispatch(showMessage('از سبد خرید حذف شد'));
  };

  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      <nav aria-label="مسیر صفحه" className="mb-4 mt-0.5 flex gap-2 text-[10px] text-muted sm:mb-6 sm:text-[11px]">
        <Link href="/" className="hover:text-chocolate hover:underline">خانه</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-chocolate">سبد خرید</span>
      </nav>

      <header className="mb-6 flex flex-wrap items-end gap-x-4 gap-y-1 sm:mb-4">
        <h1 className="text-[30px] font-normal leading-[1.4] text-chocolate sm:text-[clamp(34px,3.4vw,48px)]">سبد خرید</h1>
      </header>

      {/* در حال خواندن سبد از حافظه */}
      {!ready && <div className="min-h-[40vh]" aria-busy="true" />}

      {/* سبد خالی */}
      {ready && rows.length === 0 && (
        <div className="mx-auto max-w-[520px] bg-surface px-6 py-16 text-center [border-radius:32px_32px_32px_90px]">
          <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full border border-chocolate/[.22] text-milk">
            <ShoppingBag size={28} strokeWidth={1.4} />
          </span>
          <h2 className="mb-2 text-[22px] font-normal text-chocolate">سبد خرید شما خالی است</h2>
          <p className="mb-6 text-[13px] leading-[2] text-muted">محصولات دلخواه‌تان را به سبد اضافه کنید.</p>
          <Link
            href="/products"
            className="inline-flex min-h-12 items-center justify-center rounded-[40px] bg-chocolate px-8 text-[13px] text-cream transition hover:bg-ink active:scale-[.98]"
          >
            مشاهده محصولات
          </Link>
        </div>
      )}

      {/* سبد پر */}
      {ready && rows.length > 0 && (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
          {/* لیست کالاها */}
          <section aria-label="کالاهای سبد خرید" className="min-w-0 rounded-[28px] border border-chocolate/[.12] bg-card px-4 sm:px-7">
            {/* وضعیت ارسال رایگان */}
            <div className="flex items-center gap-3 border-b border-pale py-5">
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-full ${freeShipping ? 'bg-success/50 text-chocolate' : 'bg-pale text-chocolate'}`}
              >
                <Check size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-chocolate sm:text-[14px]">
                  {freeShipping
                    ? 'ارسال سفارش شما رایگان است'
                    : `با ${money(remaining)} تومان خرید دیگر، ارسال رایگان می‌شود`}
                </p>
                {!freeShipping && (
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-pale" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full origin-right rounded-full bg-milk transition-[width] duration-500" style={{ width: `${progress}%` }} />
                  </div>
                )}
              </div>
            </div>

            <ul className="divide-y divide-pale">
              {rows.map((r) => (
                <li
                  key={`${r.id}-${r.s ?? ''}`}
                  className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 gap-y-4 py-5 sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6"
                >
                  <Link
                    href={`/product/${r.p.id}`}
                    className="relative block size-[88px] overflow-hidden bg-pale rounded-2xl sm:size-[104px]"
                  >
                    <Image src={`/images/${r.p.img}.jpg`} alt={r.p.n} fill sizes="104px" className="object-cover" />
                  </Link>

                  <div className="min-w-0 self-center">
                    <h2 className="mb-1.5 text-[15px] font-normal leading-[1.7] text-chocolate sm:text-[17px]">
                      <Link href={`/product/${r.p.id}`} className="hover:underline hover:decoration-milk hover:underline-offset-8">
                        {r.p.n}
                      </Link>
                    </h2>
                    <p className="flex flex-wrap gap-x-3 text-[12px] leading-[1.9] text-muted">
                      <span>{fa(r.p.k)} عیار</span>
                      <span>{fa(r.p.w, 2)} گرم</span>
                      {r.s && <span>سایز {r.s}</span>}
                    </p>
                  </div>

                  {/* تعداد، قیمت، حذف */}
                  <div className="col-span-full flex items-center justify-between gap-3 sm:col-span-1 sm:justify-end sm:gap-6">
                    <div className="inline-flex items-center rounded-[30px] border border-chocolate/[.22] bg-cream">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(setQty({
                            id: r.id,
                            size: r.s,
                            q: r.q + 1,
                          }))
                        }
                        disabled={r.q >= 9}
                        aria-label={`افزایش تعداد ${r.p.n}`}
                        className="grid size-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-pale disabled:opacity-35 disabled:hover:bg-transparent"
                      >
                        <Plus size={16} />
                      </button>
                      <output aria-live="polite" className="min-w-7 text-center text-[14px]">{fa(r.q)}</output>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(setQty({
                            id: r.id,
                            size: r.s,
                            q: r.q - 1,
                          }))
                        }
                        disabled={r.q <= 1}
                        aria-label={`کاهش تعداد ${r.p.n}`}
                        className="grid size-10 place-items-center rounded-full text-chocolate transition-colors hover:bg-pale disabled:opacity-35 disabled:hover:bg-transparent"
                      >
                        <Minus size={16} />
                      </button>
                    </div>

                    <p className="min-w-[110px] text-start text-[15px] text-chocolate sm:text-end">
                      {money(r.p.p * r.q)} <small className="text-[10px] text-muted">تومان</small>
                      {r.q > 1 && <span className="block text-[11px] text-muted">{fa(r.q)} × {money(r.p.p)}</span>}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeRow(r)}
                      aria-label={`حذف ${r.p.n} از سبد خرید`}
                      className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-red-50 hover:text-red-800"
                    >
                      <Trash2 size={18} strokeWidth={1.5} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* خلاصه سفارش */}
          <aside aria-labelledby="summary-title" className="rounded-2xl bg-surface p-6 sm:p-8 lg:sticky lg:top-6 sm:[border-radius:28px_28px_28px_80px]">
            <h2 id="summary-title" className="mb-6 text-[22px] font-normal text-chocolate">خلاصه سفارش</h2>

            <dl className="grid gap-4 text-[14px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">جمع کالاها</dt>
                <dd className="text-chocolate">{money(subtotal)} <small className="text-[10px] text-muted">تومان</small></dd>
              </div>
              {coupon && (
                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted">
                    تخفیف
                    <button
                      type="button"
                      onClick={() => setCoupon(null)}
                      aria-label="حذف کد تخفیف"
                      className="inline-flex items-center gap-1 rounded-full bg-pale px-2.5 py-0.5 text-[10px] text-chocolate hover:bg-pale/70"
                    >
                      {coupon.code} <X size={11} />
                    </button>
                  </dt>
                  <dd className="text-chocolate">− {money(discount)} <small className="text-[10px] text-muted">تومان</small></dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-muted">هزینه ارسال</dt>
                <dd className="text-chocolate">{shipping === 0 ? 'رایگان' : <>{money(shipping)} <small className="text-[10px] text-muted">تومان</small></>}</dd>
              </div>
            </dl>

            <div className="my-6 flex items-baseline justify-between gap-4 border-t border-chocolate/[.13] pt-6">
              <span className="text-[15px] text-chocolate">قابل پرداخت</span>
              <strong className="text-[22px] font-normal text-chocolate">
                {money(total)} <small className="text-[11px] text-muted">تومان</small>
              </strong>
            </div>

            {/* کد تخفیف */}
            {!coupon && (
              <form onSubmit={applyCoupon} className="mb-6">
                <label htmlFor="coupon" className="mb-2 flex items-center gap-1.5 text-[12px] text-chocolate">
                  <Tag size={14} strokeWidth={1.5} /> کد تخفیف دارید؟
                </label>
                <div className={`flex rounded-[30px] border bg-cream p-1 transition-colors focus-within:border-chocolate ${couponError ? 'border-red-700/60' : 'border-chocolate/[.22]'}`}>
                  <input
                    id="coupon"
                    value={code}
                    onChange={(e) => { setCode(e.target.value); setCouponError(''); }}
                    dir="ltr"
                    autoComplete="off"
                    placeholder="SADAF10"
                    aria-invalid={!!couponError}
                    className="w-full min-w-0 bg-transparent px-4 text-start text-[13px] uppercase tracking-[1px] text-ink outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/50"
                  />
                  <button type="submit" className="min-h-10 shrink-0 rounded-[26px] bg-chocolate px-5 text-[12px] text-cream transition-colors hover:bg-ink">
                    ثبت
                  </button>
                </div>
                {couponError && <p role="alert" className="mt-1.5 px-3 text-[11px] text-red-800">{couponError}</p>}
              </form>
            )}

            <Link
              href="/checkout"
              className="flex min-h-14 w-full items-center justify-center rounded-[40px] bg-chocolate px-7 text-[14px] text-cream transition hover:bg-ink active:scale-[.98]"
            >
              ادامه و پرداخت
            </Link>
            <Link href="/products" className="mt-4 block text-center text-[12px] text-chocolate hover:underline hover:underline-offset-8">
              ادامه‌ی خرید
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}