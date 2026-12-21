'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { fa } from '@/lib/format';

/**
 * داستان مرحله‌به‌مرحله: متن مرحله‌ها اسکرول می‌شود و عکس چسبان (فقط دسکتاپ)
 * با مرحله‌ی فعال عوض می‌شود. در موبایل هر مرحله عکس خودش را زیر متن دارد.
 */
export default function AboutStory({ chapters }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const els = refs.current.filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index)));
      },
      { rootMargin: '-45% 0px -45% 0px' } // مرحله‌ای که از وسط صفحه رد می‌شود فعال است
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const frame = '[border-radius:32px_32px_32px_110px]';

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-20">
      {/* متن مرحله‌ها */}
      <ol>
        {chapters.map((c, i) => (
          <li
            key={c.n}
            ref={(el) => (refs.current[i] = el)}
            data-index={i}
            className={`flex flex-col justify-center py-10 transition-opacity duration-500 lg:min-h-[78vh] lg:py-0 ${
              active === i ? 'lg:opacity-100' : 'lg:opacity-35'
            }`}
          >
            <p className="mb-3 text-[14px] text-accent">مرحله‌ی {fa(i + 1)}</p>
            <h3 className="mb-4 text-[28px] font-normal leading-[1.6] text-chocolate sm:text-[clamp(32px,3.2vw,48px)]">{c.title}</h3>
            <p className="max-w-[28em] text-[15px] leading-[2.3] text-muted sm:text-[16px]">{c.text}</p>

            {/* عکس مخصوص موبایل */}
            <div className={`relative mt-7 aspect-[4/3] overflow-hidden bg-pale lg:hidden ${frame}`}>
              <Image src={`/images/${c.img}.jpg`} alt={c.alt} fill sizes="90vw" className="object-cover" />
            </div>
          </li>
        ))}
      </ol>

      {/* عکس چسبان دسکتاپ */}
      <div className="sticky top-8 hidden lg:block" aria-hidden="false">
        <div className={`relative h-[min(640px,calc(100vh-4rem))] overflow-hidden bg-pale ${frame}`}>
          {chapters.map((c, i) => (
            <Image
              key={c.img + i}
              src={`/images/${c.img}.jpg`}
              alt={c.alt}
              fill
              sizes="500px"
              data-active={active === i}
              className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${active === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          <p className="absolute right-5 top-5 rounded-full bg-cream/90 px-4 py-1.5 text-[12px] text-chocolate">
            {fa(active + 1)} از {fa(chapters.length)}
          </p>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent pe-7 ps-24 pb-6 pt-16 text-cream">
            <p className="text-[18px]">{chapters[active].title}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
