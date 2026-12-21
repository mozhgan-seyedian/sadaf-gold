import Link from 'next/link';
import { SITE } from '@/lib/site';
import { Gem } from 'lucide-react';

export default function Brand({ className = '' }) {
  return (
    <Link href="/" aria-label={`${SITE.name}، صفحه اصلی`} className={`grid justify-items-center text-center ${className}`}>
      <Gem name="gem" className="size-[19px] text-milk md:size-6" />
      <strong className="whitespace-nowrap text-[clamp(16px,4.5vw,21px)] font-normal leading-[1.4] md:text-[22px] md:leading-normal 2xl:text-2xl">
        {SITE.name}
      </strong>
      <span dir="ltr" className="mt-[3px] block font-display text-[8px] tracking-[1.8px] md:mt-1 md:text-[9px] md:tracking-[4px]">
        {SITE.nameEn}
      </span>
    </Link>
  );
}
