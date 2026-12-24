'use client';
 
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Breadcrumbs from '../extra/Breadcrumbs';
import ProductCard from './ProductCard';
import { CATS, GENDERS, PRODUCTS } from '@/lib/data';
import { fa } from '@/lib/format';
import { Filter, Gem } from 'lucide-react';
 
const MIN_PRICE = 10e6;
const MAX_PRICE = 80e6;
const PER_PAGE = 8; // تعداد محصول در هر بار بارگذاری
const WEIGHTS = [
  ['light', 'تا ۳ گرم', (w) => w <= 3],
  ['mid', '۳ تا ۶ گرم', (w) => w > 3 && w <= 6],
  ['heavy', 'بیش از ۶ گرم', (w) => w > 6],
];
const SORTERS = {
  newest: (a, b) => b.id.localeCompare(a.id, 'en', { numeric: true }),
  popular: (a, b) => b.pop - a.pop,
  'price-asc': (a, b) => a.p - b.p,
  'price-desc': (a, b) => b.p - a.p,
};
 
const btnBase   = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[40px] px-7 text-[13px] transition active:scale-[.98]';
const btnSolid  = `${btnBase} bg-chocolate text-cream hover:bg-ink`;
const chipBase  = 'inline-flex items-center gap-2 min-h-9 rounded-[30px] border border-chocolate/[.22] px-3.5 text-[11px] text-chocolate transition-colors hover:bg-pale';
 
/**
 * همه‌ی فیلترها در آدرس نگه داشته می‌شوند (آدرس = تنها منبع حقیقت):
 *   /products?category=ring,bracelet&weight=light&max=40000000&sort=popular&q=نگین
 * مقدارهای پیش‌فرض (sort=newest و max=حداکثر) در آدرس نمی‌آیند.
 * محصولات با اسکرول به‌صورت تدریجی بارگذاری می‌شوند (lazy loading).
 */
export default function ProductsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
 
  // ---------- خواندن وضعیت از آدرس ----------
  const list = (k) => (sp.get(k) || '').split(',').filter(Boolean);
  const genders = list('gender').filter((k) => GENDERS[k]);
  const cats = list('category').filter((k) => CATS[k]);
  const weights = list('weight').filter((k) => WEIGHTS.some((w) => w[0] === k));
  const max = Math.min(MAX_PRICE, Math.max(MIN_PRICE, Number(sp.get('max')) || MAX_PRICE));
  const sort = SORTERS[sp.get('sort')] ? sp.get('sort') : '';
  const q = (sp.get('q') || '').trim();
 
  // ---------- نوشتن وضعیت در آدرس ----------
  // مقدار خالی ('' یا آرایه‌ی خالی) یعنی «حذف از آدرس».
  const update = (changes, { push = false } = {}) => {
    const params = new URLSearchParams(window.location.search); // آخرین آدرس (بدون closure کهنه)
    Object.entries(changes).forEach(([k, v]) => {
      const empty = v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length);
      if (empty) params.delete(k);
      else params.set(k, Array.isArray(v) ? v.join(',') : String(v));
    });
    params.delete('page'); // پارامتر قدیمی صفحه‌بندی
    const qs = params.toString();
    router[push ? 'push' : 'replace'](qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
 
  const toggleIn = (key, arr, value, on) => update({ [key]: on ? [...arr, value] : arr.filter((x) => x !== value) });
 
  // ---------- اسلایدر قیمت: مقدار موقت + اعمال با تأخیر (تا با هر پیکسل آدرس عوض نشود) ----------
  const [draft, setDraft] = useState(max);
  useEffect(() => setDraft(max), [max]);
  useEffect(() => {
    if (draft === max) return;
    const t = setTimeout(() => update({ max: draft >= MAX_PRICE ? '' : draft }), 300);
    return () => clearTimeout(t);
  }, [draft]);
 
  // ---------- فیلتر و مرتب‌سازی ----------
  const results = PRODUCTS.filter(
    (p) =>
      (!genders.length || genders.some((g) => p.genders?.includes(g))) &&
      (!cats.length || cats.includes(p.c)) &&
      p.p <= max &&
      (!weights.length || weights.some((k) => WEIGHTS.find((x) => x[0] === k)[2](p.w))) &&
      (!q || (p.n + CATS[p.c]).includes(q))
  ).sort(SORTERS[sort]);
 
  // ---------- lazy loading: با رسیدن به انتهای لیست، دسته‌ی بعدی نمایش داده می‌شود ----------
  const [visible, setVisible] = useState(PER_PAGE);
  const items = results.slice(0, visible);
  const hasMore = visible < results.length;
  const sentinel = useRef(null);
 
  // با تغییر فیلتر یا مرتب‌سازی، از اول شروع کن
  const filterKey = sp.toString();
  useEffect(() => setVisible(PER_PAGE), [filterKey]);
 
  useEffect(() => {
    const el = sentinel.current;
    if (!hasMore || !el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible((v) => v + PER_PAGE),
      { rootMargin: '400px 0px' } // کمی زودتر از رسیدن به انتها شروع کن
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, visible]);
 
  // عنوان صفحه: «انگشتر زنانه» / «طلای زنانه» / «همه طلاهای صدف»
  const gText = genders.length === 1 ? GENDERS[genders[0]] : '';
  const base = cats.length === 1 ? `${CATS[cats[0]]} ${gText}`.trim() : gText ? `طلای ${gText}` : 'همه محصولات';
  const title = q ? `نتیجه جست‌وجو: ${q}` : base;
 
  // پاک‌کردن همه‌ی فیلترها و مرتب‌سازی از آدرس
  const reset = () => {
    update(
      { gender: '', category: '', weight: '', max: '', q: '', sort: '' }
    );
    setSheet(false);
  };

  // ---------- شیت فیلتر موبایل ----------
  const [sheet, setSheet] = useState(false);
  const openBtn = useRef(null);
  const applyBtn = useRef(null);
 
  const group = 'border-t border-chocolate/[.13] group';
  const summary = "flex min-h-12 cursor-pointer list-none items-center justify-between text-[13px] [&::-webkit-details-marker]:hidden after:content-['⌄'] after:transition-transform group-open:after:rotate-180";
 
  return (
    <main className="px-[5%] pb-6 sm:px-[6%] sm:pb-14 sm:pt-1.5">
      <Breadcrumbs items={[{ label: 'خانه', href: '/' }, { label: 'محصولات' }]} />
 
      <div className="mb-[22px] flex items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-normal leading-[1.5] text-chocolate md:text-[clamp(26px,2.6vw,38px)]">{title}</h1>
        </div>
      </div>
 
      {/* دسته‌بندی سریع (فقط موبایل / تبلت) */}
      <div
        role="group"
        aria-label="دسته‌بندی سریع"
        className="no-scrollbar -mx-[5%] mb-1.5 flex gap-2 overflow-x-auto px-[5%] py-0.5 sm:mx-0 sm:px-0 tab:hidden"
      >
        {[['', 'همه'], ...Object.entries(CATS)].map(([k, label]) => {
          const on = k ? cats.length === 1 && cats[0] === k : !cats.length;
          return (
            <button
              key={k || 'all'}
              type="button"
              aria-pressed={on}
              onClick={() => update({ category: k })}
              className={`${chipBase} shrink-0 !min-h-10 !px-[18px] !text-xs ${on ? '!border-chocolate !bg-chocolate !text-cream' : ''}`}
            >
              {label}
            </button>
          );
        })}
      </div>
 
      <div className="grid items-start gap-[clamp(20px,2.5vw,40px)] tab:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)]">
        {/* پس‌زمینه تیره پشت شیت فیلتر (موبایل) */}
        <div
          onClick={() => setSheet(false)}
          className={`fixed inset-0 z-[70] bg-ink/50 transition-opacity duration-[250ms] tab:hidden ${sheet ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        />
 
        <aside
          id="filters"
          aria-label="فیلتر محصولات"
          className={`bg-surface transition-[transform,visibility] duration-300
            max-tab:fixed max-tab:inset-x-0 max-tab:bottom-0 max-tab:z-[80] max-tab:max-h-[88vh] max-tab:overflow-auto max-tab:overscroll-contain max-tab:rounded-t-[30px] max-tab:px-5
            ${sheet ? 'max-tab:visible max-tab:translate-y-0' : 'max-tab:invisible max-tab:translate-y-[105%]'}
            tab:sticky tab:top-4 tab:rounded-[26px_26px_26px_70px] tab:px-5 tab:pb-[22px] tab:pt-1.5`}
        >
          <div className="relative flex items-center justify-between pb-1 pt-[22px] max-tab:sticky max-tab:top-0 max-tab:z-[1] max-tab:bg-surface tab:pt-3">
            <span aria-hidden="true" className="absolute left-1/2 top-2 -ml-5 h-1 w-10 rounded bg-chocolate/25 tab:hidden" />
            <h2 className="text-base font-normal">فیلترها</h2>
            <button type="button" onClick={reset} className="min-h-11 px-1.5 text-[11px] text-chocolate underline">
              پاک‌کردن همه
            </button>
          </div>
 
          <details className={group} open>
            <summary className={summary}>جنسیت</summary>
            <div className="pb-2.5">
              {Object.entries(GENDERS).map(([k, label]) => (
                <label key={k} className="flex min-h-[42px] cursor-pointer items-center gap-2.5 text-xs">
                  <input type="checkbox" className="check" checked={genders.includes(k)} onChange={(e) => toggleIn('gender', genders, k, e.target.checked)} />
                  {label}
                  <em className="ms-auto text-[10px] not-italic text-muted">{fa(PRODUCTS.filter((p) => p.genders?.includes(k)).length)}</em>
                </label>
              ))}
            </div>
          </details>
 
          <details className={group} open>
            <summary className={summary}>دسته‌بندی</summary>
            <div className="pb-2.5">
              {Object.entries(CATS).map(([k, label]) => (
                <label key={k} className="flex min-h-[42px] cursor-pointer items-center gap-2.5 text-xs">
                  <input type="checkbox" className="check" checked={cats.includes(k)} onChange={(e) => toggleIn('category', cats, k, e.target.checked)} />
                  {label}
                  <em className="ms-auto text-[10px] not-italic text-muted">{fa(PRODUCTS.filter((p) => p.c === k).length)}</em>
                </label>
              ))}
            </div>
          </details>
 
          <details className={group} open>
            <summary className={summary}>محدوده قیمت</summary>
            <div className="pb-2.5">
              <div className="flex justify-between text-xs text-muted">
                <span>تا</span>
                <b className="font-normal text-chocolate">{fa(draft)} تومان</b>
              </div>
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step="1000000"
                value={draft}
                onChange={(e) => setDraft(+e.target.value)}
                aria-label="حداکثر قیمت"
                className="min-h-8 w-full accent-chocolate"
              />
            </div>
          </details>
 
          <details className={group} open>
            <summary className={summary}>وزن</summary>
            <div className="pb-2.5">
              {WEIGHTS.map(([k, label, fn]) => (
                <label key={k} className="flex min-h-[42px] cursor-pointer items-center gap-2.5 text-xs">
                  <input type="checkbox" className="check" checked={weights.includes(k)} onChange={(e) => toggleIn('weight', weights, k, e.target.checked)} />
                  {label}
                  <em className="ms-auto text-[10px] not-italic text-muted">{fa(PRODUCTS.filter((p) => fn(p.w)).length)}</em>
                </label>
              ))}
            </div>
          </details>
 
          {/* دکمه اعمال (فقط شیت موبایل) */}
          <div className="sticky bottom-0 -mx-5 border-t border-chocolate/[.13] bg-surface px-5 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 tab:hidden">
            <button ref={applyBtn} type="button" onClick={() => { setSheet(false); openBtn.current?.focus(); }} className={`${btnSolid} w-full`}>
              نمایش {fa(results.length)} محصول
            </button>
          </div>
        </aside>
 
        <section aria-label="لیست محصولات" className="min-w-0 scroll-mt-4">
          <div className="mb-3.5 flex flex-wrap items-center gap-3">
            <button
              ref={openBtn}
              type="button"
              aria-controls="filters"
              aria-expanded={sheet}
              onClick={() => { setSheet(true); setTimeout(() => applyBtn.current?.focus(), 50); }}
              className={`${btnBase} gap-3 border border-chocolate/[.22] text-chocolate hover:bg-pale tab:hidden`}
            >
              <Filter size={18} />
              فیلتر
            </button>
            <label className="sr-only" htmlFor="sort">مرتب‌سازی</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => update({ sort: e.target.value === 'sort' ? '' : e.target.value })}
              className="select-field min-h-11 flex-1 cursor-pointer rounded-[30px] border border-chocolate/[.17] bg-cream py-0 pe-14 ps-4 text-xs text-ink sm:flex-none"
            >
              <option value="sort">انتخاب کنید</option>
              <option value="newest">جدیدترین</option>
              <option value="popular">پرفروش‌ترین</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
            </select>
            <span aria-live="polite" className="order-3 w-full text-[11px] text-muted sm:order-none sm:ms-auto sm:w-auto sm:text-xs">
              {fa(results.length)} محصول
            </span>
          </div>
 
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-3 sm:gap-[clamp(12px,1.4vw,20px)] md:grid-cols-3 tab:grid-cols-2 xl:grid-cols-4">
            {results.length ? (
              items.map((p) => <ProductCard key={p.id} p={p} />)
            ) : (
              <div className="col-span-full rounded-[30px] bg-surface px-5 py-[60px] text-center">
                <Gem size={40} strokeWidth={1} className="mx-auto text-milk" />
                <h2 className="mb-1.5 mt-2.5 text-lg font-normal">محصولی با این فیلترها پیدا نشد</h2>
                <p className="mb-[18px] text-xs text-muted">یکی از فیلترها را بردارید یا قیمت را بالاتر ببرید.</p>
                <button type="button" onClick={reset} className={btnSolid}>پاک‌کردن فیلترها</button>
              </div>
            )}
          </div>
 
          {/* نشانگر انتهای لیست: دیده‌شدنش بارگذاری بعدی را راه می‌اندازد */}
          {hasMore && (
            <div ref={sentinel} aria-live="polite" className="mt-8 flex flex-col items-center gap-4 py-2">
              <span
                aria-hidden="true"
                className="size-6 animate-spin rounded-full border-2 border-pale border-t-chocolate motion-reduce:animate-none"
              />
              {/* راه جایگزین برای کاربرانی که اسکرول خودکار برایشان کار نمی‌کند */}
              <button
                type="button"
                onClick={() => setVisible((v) => v + PER_PAGE)}
                className={`${btnBase} border border-chocolate/[.22] text-chocolate hover:bg-pale`}
              >
                نمایش محصولات بیشتر
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
 