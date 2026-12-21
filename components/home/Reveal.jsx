'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * ظاهر شدن آرام المان هنگام ورود به صفحه نمایش.
 * variant: 'up' (پیش‌فرض) | 'zoom' | 'slide'  —  delay: به میلی‌ثانیه
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [state, setState] = useState('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight - 60) return;

    setState('hidden');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -60px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const anim = state === 'hidden' ? 'opacity-0' : state === 'shown' ? `reveal-${variant}` : '';

  return (
    <Tag ref={ref} style={{ '--reveal-delay': `${delay}ms` }} className={`${className} ${anim}`} {...rest}>
      {children}
    </Tag>
  );
}
