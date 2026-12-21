import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import { OutlineLink } from './SectionHeading';
import { Gem } from 'lucide-react';

const articles = [
  { id: 'buying-gold', img: 'bracelet', alt: 'دستبند ظریف طلا', title: 'راهنمای خرید طلا', text: 'قبل از خرید طلا به چه نکاتی توجه کنیم؟' },
  { id: 'gold-gift', img: 'jewelry', alt: 'گوشواره طلایی', title: 'چگونه طلای مناسب برای هدیه انتخاب کنیم؟', text: 'انتخابی ماندگار برای عزیزان شما' },
];

const TOPICS = [
  { id: 'gold-purity', label: 'تفاوت طلای ۱۸ و ۲۴ عیار' },
  { id: 'making-charge', label: 'اجرت ساخت طلا چیست؟' },
  { id: 'gold-price', label: 'روش محاسبه قیمت طلا' },
  { id: 'gold-care', label: 'اصول نگهداری از طلا' },
];

export default function Journal() {
  return (
    <section
      aria-labelledby="journal-title"
      className="mb-2 grid grid-cols-2 items-center gap-x-3 gap-y-[18px] bg-journal-fade px-[5%] py-6
        [border-radius:30px_30px_0_0] xs:gap-6 xs:[border-radius:48px_48px_0_0] sm:py-7
        lg:grid-cols-[1fr_1.12fr_1.12fr_.92fr] lg:gap-[clamp(16px,2.2vw,36px)] lg:px-[6%] lg:py-[clamp(24px,2.6vw,42px)] lg:[border-radius:85px_65px_0_0]"
    >
      <Reveal className="col-span-full lg:col-span-1">
        <p className="mb-[7px] text-[10px] tracking-[.5px] text-chocolate">دانستنی‌های دنیای طلا</p>
        <h2 id="journal-title" className="my-2 text-[clamp(25px,2.4vw,38px)] font-normal leading-[1.5]">مجله صدف</h2>
        <p className="mb-[22px] text-[13px] leading-[1.9] text-muted">زیبایی در انتخاب آگاهانه</p>
        <OutlineLink href="/blog">مشاهده همه مقالات <span>←</span></OutlineLink>
      </Reveal>

      {articles.map((a, i) => (
        <Reveal as="article" key={a.id} delay={(i + 1) * 120} className="group min-w-0 self-start text-center">
          <Link
            href={`/blog/${a.id}`}
            className="relative block h-[125px] w-full overflow-hidden rounded-xl bg-pale xs:h-[190px] xs:rounded-[15px] lg:h-[clamp(125px,11vw,185px)] 2xl:h-auto 2xl:aspect-[1.65/1]"
          >
            <Image
              src={`/images/${a.img}.jpg`}
              alt={a.alt}
              fill
              sizes="(min-width:1000px) 25vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.035]"
            />
          </Link>
          <h3 className="mb-[3px] mt-2.5 text-xs font-medium leading-[1.8] xs:text-sm">
            <Link href={`/blog/${a.id}`}>{a.title}</Link>
          </h3>
          <p className="mb-[5px] text-[10px] leading-[1.8] text-muted xs:text-[11px]">{a.text}</p>
          <Link
            href={`/blog/${a.id}`}
            className="inline-block border-b border-transparent py-[3px] text-[10px] text-chocolate transition-colors hover:border-current xs:text-[11px]"
          >
            ادامه مطلب ←
          </Link>
        </Reveal>
      ))}

      <Reveal
        as="aside"
        delay={360}
        aria-labelledby="journal-topics-title"
        className="col-span-full flex min-w-0 flex-col justify-center self-stretch rounded-[20px] bg-chocolate px-[15px] py-5 text-cream xs:rounded-3xl lg:col-span-1 lg:px-[clamp(15px,1.6vw,26px)]"
      >
        <Gem size={18} className="text-milk" />
        <h3 id="journal-topics-title" className="mb-2.5 mt-2 text-[17px] font-medium">دانستنی‌های طلا</h3>
        <nav aria-label="مقالات کاربردی طلا" className="grid xs:grid-cols-2 xs:gap-x-6 lg:grid-cols-1">
          {TOPICS.map((t) => (
            <Link
              key={t.id}
              href={`/blog/${t.id}`}
              className="flex items-center justify-between gap-2 border-b border-white/10 py-[7px] text-[11px] leading-[1.8] transition-colors last:border-b-0 xs:last:border-b hover:text-milk lg:last:border-b-0"
            >
              {t.label} <span>←</span>
            </Link>
          ))}
        </nav>
      </Reveal>
    </section>
  );
}
