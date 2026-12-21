import Image from 'next/image';
import Link from 'next/link';
import { fa } from '@/lib/format';
import { MoveLeft } from 'lucide-react';

/** کارت محصول — در تمام لیست‌ها استفاده می‌شود */
export default function ProductCard({ p }) {
  const href = `/product/${encodeURIComponent(p.id)}`;
  // وقتی کارت باریک است (@container) فاصله‌ها کمتر می‌شوند
  const narrow = '[@container(max-width:190px)]';

  return (
    <article className={`h-full min-w-0 flex-col [container-type:inline-size] flex rounded-[20px] border border-chocolate/[.12] bg-card transition-colors duration-[250ms] focus-within:border-chocolate/65 motion-reduce:transition-none overflow-hidden`}>
      <Link
        href={href}
        aria-label={`مشاهده ${p.n}`}
        className={`group relative block w-full h-56 shrink-0 overflow-hidden bg-pale ${narrow}:rounded-xl`}
      >
        <Image
          src={`/images/${p.img}.jpg`}
          alt={p.n}
          fill
          sizes="(min-width:1100px) 20vw, (min-width:500px) 33vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
      </Link>

      <div className={`flex flex-1 flex-col px-2.5 pb-2.5 pt-2 text-start ${narrow}:px-[5px] ${narrow}:pb-[7px] ${narrow}:pt-2.5`}>
        <h3 className="my-2 text-md font-normal leading-[1.6] [overflow-wrap:anywhere]">
          <Link href={href}>{p.n}</Link>
        </h3>
        <span className="flex flex-wrap gap-x-1 gap-y-[3px] text-[10px] text-muted/80"><span>{p.w} گرم</span>طلای {p.k}عیار</span>
        <p className="mb-4 mt-2.5 font-semibold text-sm">
          {fa(p.p)} <small className="font-normal text-xs">تومان</small>
        </p>
        {/* <Link
          href={href}
          className={`mt-auto flex min-h-[34px] items-center justify-between gap-1 rounded-[25px] bg-chocolate px-[15px] py-[7px] text-sm text-cream transition-colors hover:bg-ink ${narrow}:px-2`}
        >
          مشاهده <span aria-hidden="true"><MoveLeft size={15}></MoveLeft></span>
        </Link> */}
        {/* <Link
          href={href}
          className={`flex self-end rounded-[25px] bg-chocolate transition-all duration-500 px-[7px] py-[7px] hover:px-[15px] text-sm text-cream hover:bg-ink`}
        >
          <MoveLeft size={15}></MoveLeft>
        </Link> */}
        <Link href={href} className="group w-full flex justify-end rounded-[25px] px-[7px] pb-1 text-pale">
          {/* <MoveLeft size={18} strokeWidth={1.5} className="transition-transform duration-300 ease-out group-hover:-translate-x-1" /> */}
            <div className="flex items-center bg-chocolate rounded-[25px] hover:bg-ink px-3 py-2 gap-2"><span className='text-xs'>مشاهده</span><MoveLeft size={15}></MoveLeft></div>
        </Link>
      </div>
    </article>
  );
}
