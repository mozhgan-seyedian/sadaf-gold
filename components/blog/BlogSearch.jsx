'use client';

import { Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { blogHref } from '@/lib/blogUrl';

/**
 * جست‌وجوی بلاگ
 *  - live: با تایپ، آدرس (و نتایج) با کمی تأخیر به‌روز می‌شود (صفحه‌ی لیست)
 *  - غیر live: با Enter به /blog?q=... می‌رود (صفحه‌ی مقاله)
 * category و tag: فیلترهای فعال که باید حفظ شوند (فقط در حالت live)
 */
export default function BlogSearch({ defaultValue = '', category = '', tag = '', live = false, className = '' }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);
  const sent = useRef(defaultValue); // آخرین مقداری که به آدرس نوشتیم
  const first = useRef(true);

  const href = (q) => blogHref({ category, tag, q });

  // جست‌وجوی زنده با تأخیر ۳۵۰ میلی‌ثانیه
  useEffect(() => {
    if (!live) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const t = setTimeout(() => {
      sent.current = value.trim();
      router.replace(href(value), { scroll: false });
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // اگر آدرس از بیرون عوض شد (مثلاً «حذف همه»)، کادر هم هماهنگ شود
  useEffect(() => {
    if (defaultValue !== sent.current) {
      sent.current = defaultValue;
      setValue(defaultValue);
    }
  }, [defaultValue]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (live) router.replace(href(value), { scroll: false });
    else router.push(blogHref({ q: value }));
  };

  return (
    <form role="search" onSubmit={onSubmit} className={`relative ${className}`}>
      <label htmlFor="blog-search" className="sr-only">جست‌وجو در مقاله‌ها</label>
      <Search size={18} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-milk" />
      <input
        id="blog-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="جست‌وجو در مقاله‌ها…"
        autoComplete="off"
        className="h-12 w-full rounded-full border border-chocolate/[.22] bg-cream pe-12 ps-12 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-chocolate [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            setValue('');
            if (!live) return;
            sent.current = '';
            router.replace(href(''), { scroll: false });
          }}
          aria-label="پاک‌کردن جست‌وجو"
          className="absolute left-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-pale hover:text-chocolate"
        >
          <X size={16} />
        </button>
      )}
    </form>
  );
}