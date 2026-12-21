'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CATS, PRODUCTS } from '@/lib/data';
import { fa } from '@/lib/format';
import { Search } from 'lucide-react';

const MAX_RESULTS = 5; // حداکثر تعداد نتیجه در باکس
// یکسان‌سازی حروف عربی/فارسی و ارقام برای جست‌وجوی دقیق‌تر
const normalize = (s) =>
  s
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .trim();

export default function HeaderSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [q, setQ] = useState('');
  const params = useSearchParams();

  // نتایج — فعلاً از داده نمونه؛ برای API واقعی اینجا fetch کنید (بهتر است با debounce)
  const results = useMemo(() => {
    const term = normalize(q);
    if (!term) return [];
    return PRODUCTS.filter((p) => normalize(p.n + ' ' + CATS[p.c]).includes(term));
  }, [q]);

  const shown = results.slice(0, MAX_RESULTS);
  const showBox = open && q.trim().length > 0;


  // بستن با کلیک بیرون و تغییر صفحه
  useEffect(() => {
    const onDown = (e) => root.current && !root.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    setQ(params.get('q') || '');
  }, [params]);

  const goAll = () => {
    setOpen(false);
    router.push(`/products?q=${encodeURIComponent(q.trim())}`);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (active >= 0 && shown[active]) {
      setOpen(false);
      router.push(`/product/${shown[active].id}`);
    } else if (q.trim()) {
      goAll();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') return setOpen(false);
    if (!shown.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % shown.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i <= 0 ? shown.length - 1 : i - 1));
    }
  };

  return (
    // کلاس‌های جای‌گیری در گرید هدر موبایل و دسکتاپ روی همین div هستند
    <div
      ref={root}
      className="relative col-span-full row-start-2 w-full md:w-80 md:shrink 3xl:w-[clamp(225px,17vw,420px)]"
    >
      <form
        onSubmit={onSubmit}
        role="search"
        className="flex h-11 w-full items-center rounded-[30px] border border-chocolate/[.22] bg-cream pe-[3px] ps-[13px] md:h-auto md:py-[3px] md:pe-1 md:ps-2.5"
      >
        <input
          id="header-search"
          name="q"
          type="search"
          value={q}
          autoComplete="off"
          role="combobox"
          aria-expanded={showBox}
          aria-controls="search-results"
          aria-label="جست‌وجوی طلا"
          placeholder="دنبال چه طلایی هستید؟"
          onChange={(e) => {
            setQ(e.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="w-full min-w-0 bg-transparent p-2 text-[13px] text-ink outline-none placeholder:text-muted/70 md:text-[11px]"
        />
        <button aria-label="جست‌وجو" className="grid min-h-[42px] min-w-[42px] place-items-center text-chocolate md:min-h-9 md:min-w-9">
          <Search size={20} strokeWidth={1.5} />
        </button>
      </form>

      {/* باکس نتایج */}
      {showBox && (
        <div
          id="search-results"
          role="listbox"
          className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-2xl border border-pale bg-cream shadow-[0_15px_35px_rgb(var(--color-ink)/.12)] md:w-80"
        >
          {shown.length ? (
            <>
              <ul className="max-h-[60vh] overflow-y-auto p-2">
                {shown.map((p, i) => (
                  <li key={p.id} role="option" aria-selected={active === i}>
                    <Link
                      href={`/product/${p.id}`}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setActive(i)}
                      className={`flex items-center gap-3 rounded-xl p-2 transition-colors ${active === i ? 'bg-pale' : 'hover:bg-pale'}`}
                    >
                      <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-pale">
                        <Image src={`/images/${p.img}.jpg`} alt="" fill sizes="56px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] text-ink">{p.n}</span>
                        <span className="block text-[10px] text-muted">{CATS[p.c]} · {fa(p.k)} عیار</span>
                        <span className="mt-0.5 block text-xs text-chocolate">
                          {fa(p.p)} <small className="text-[10px]">تومان</small>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={goAll}
                className="flex w-full items-center justify-between border-t border-pale bg-surface px-4 py-3 text-xs text-chocolate transition-colors hover:bg-pale"
              >
                مشاهده همه {fa(results.length)} نتیجه <span aria-hidden="true">←</span>
              </button>
            </>
          ) : (
            <p className="px-4 py-6 text-center text-xs text-muted">محصولی با این عبارت پیدا نشد.</p>
          )}
        </div>
      )}
    </div>
  );
}