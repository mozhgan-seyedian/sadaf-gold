import Link from 'next/link';
import Reveal from './Reveal';
import { MoveLeft } from 'lucide-react';

/** لینک دکمه‌ای با حاشیه‌ی نازک */
export function OutlineLink({ href, children, className = '' }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-[30px] border border-chocolate/[.22] px-[13px] py-2 text-[10px] transition-colors hover:bg-pale sm:gap-2 sm:px-[18px] sm:py-[9px] sm:text-[11px] ${className}`}
    >
      {children}
    </Link>
  );
}

export default function SectionHeading({ id, kicker, title, href, linkLabel }) {
  return (
    <Reveal className="mb-[18px] flex items-center justify-between gap-2.5 sm:mb-6 sm:gap-5">
      <div>
        <h2 id={id} className="text-[23px] font-normal leading-[1.6] sm:text-[26px] 2xl:text-[clamp(29px,2vw,48px)]">
          {title}
        </h2>
      </div>
      <OutlineLink href={href}>
        {linkLabel} 
        <span>
          <MoveLeft strokeWidth={1} size={10}></MoveLeft>
        </span>
      </OutlineLink>
    </Reveal>
  );
}
