import Link from 'next/link';
import { Gem } from 'lucide-react';

export default function Brand({ name = '', logo = '', className = '' }) {
  return (
    <Link href="/" aria-label={`${name}، صفحه اصلی`} className={`grid justify-items-center text-center ${className}`}>
      { !logo ?
        <Gem
          size={30}
          className="mb-2 text-milk"
          strokeWidth={1.5}
        />
        :
        <Image
          src={logo}
          fill
          />
      }
      <strong className="whitespace-nowrap text-[clamp(16px,4.5vw,21px)] font-normal leading-[1.4] md:text-[22px] md:leading-normal 2xl:text-2xl">
        {name}
      </strong>
      {/* <span dir="ltr" className="mt-[3px] block font-display text-[8px] tracking-[1.8px] md:mt-1 md:text-[9px] md:tracking-[4px]">
        {SITE.nameEn}
      </span> */}
    </Link>
  );
}
