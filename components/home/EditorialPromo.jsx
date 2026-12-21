import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import { MoveLeft } from 'lucide-react';

/** بنر تبلیغاتی میان‌صفحه — برای هر کمپین تصویر، متن و لینک را عوض کنید */
export default function EditorialPromo() {
  return (
    <Reveal
      as="section"
      className="relative isolate mb-[30px] mt-1 flex flex-col overflow-hidden bg-promo-mobile text-chocolate
        md:mb-[42px] md:mt-2 md:grid md:min-h-[clamp(245px,22vw,370px)] md:grid-cols-[1fr_1.08fr] md:items-stretch
        md:bg-promo-desktop md:[border-radius:0_90px_0_70px]"
      aria-labelledby="promo-title"
    >
      <div className="relative h-[clamp(155px,47vw,290px)] overflow-hidden [clip-path:ellipse(110%_100%_at_48%_0%)] md:col-start-2 md:row-start-1 md:h-auto md:[clip-path:ellipse(100%_125%_at_0%_50%)]">
        <Image
          src="/images/bracelet.jpg"
          alt="دستبند طلایی ظریف با جزئیات درخشان"
          fill
          sizes="(min-width:768px) 52vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="w-full px-[6%] pb-[34px] pt-[18px] text-center md:col-start-1 md:row-start-1 md:self-center md:py-[clamp(28px,4vw,65px)] md:pe-[4%] md:ps-[12%] md:text-start">
        <p className="mb-2 text-[11px] tracking-[.2px] md:mb-[13px] md:text-xs">
          <span aria-hidden="true" className="me-1.5 text-accent">✦</span> جلوه‌ای از ظرافت صدف
        </p>
        <h2 id="promo-title" className="mb-2 text-[clamp(22px,5.7vw,32px)] font-normal leading-[1.55] md:mb-3 md:text-[clamp(26px,2.5vw,48px)]">
          زیبایی، در کوچک‌ترین جزئیات
        </h2>
        <p className="mb-4 text-xs leading-[1.9] md:mb-5 md:text-sm">درخششی برای لحظه‌هایی که ماندگار می‌شوند.</p>
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[40px] border border-chocolate px-6 py-2.5 text-[13px] transition-colors hover:bg-chocolate hover:text-cream"
        > مشاهده محصولات <span aria-hidden="true"><MoveLeft size={14} strokeWidth={2}></MoveLeft></span>
        </Link>
      </div>
    </Reveal>
  );
}
