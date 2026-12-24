'use client';

import { useEffect, useRef, useState } from 'react';

/** نوار باریک پیشرفت مطالعه بالای صفحه (از راست به چپ پر می‌شود) */
export function ReadingProgress({ targetId = 'article-body' }) {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.getElementById(targetId);
      if (!el || !bar.current) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      const done = Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / Math.max(total, 1)));
      bar.current.style.transform = `scaleX(${done})`;
    };
    const onScroll = () => !raf && (raf = requestAnimationFrame(update));
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]">
      <div ref={bar} className="h-full origin-right scale-x-0 bg-milk" />
    </div>
  );
}

/** فهرست مطالب بازشونده؛ بخشی که الان می‌خوانید مشخص می‌شود */
export function TableOfContents({ items }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  const list = (
    <ol className="grid gap-1">
      {items.map((it) => (
        <li key={it.id}>
          <a
            href={`#${it.id}`}
            aria-current={active === it.id ? 'location' : undefined}
            className={`block border-r-2 py-1.5 pe-2 ps-3.5 text-[13px] leading-[1.9] transition-colors ${
              active === it.id ? 'border-chocolate text-chocolate' : 'border-pale text-muted hover:text-chocolate'
            }`}
          >
            {it.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <details className="mb-9 rounded-2xl bg-surface px-5 py-1">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-[13px] text-chocolate [&::-webkit-details-marker]:hidden after:content-['⌄']">
        در این مقاله
      </summary>
      <div className="pb-3">{list}</div>
    </details>
  );
}

/** کپی لینک مقاله */
export function CopyLinkButton({ className = '' }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-10 items-center rounded-[30px] border border-chocolate/[.22] px-4 text-xs text-chocolate transition-colors hover:bg-pale ${className}`}
    >
      <span aria-live="polite">{done ? 'لینک کپی شد' : 'کپی لینک مقاله'}</span>
    </button>
  );
}
