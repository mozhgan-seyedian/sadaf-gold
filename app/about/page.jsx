import { Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
 
export const metadata = {
  title: 'درباره ما',
  description: 'جواهری صدف؛ طلای ظریف، قیمت شفاف و ضمانت اصالت.',
};
 
const PROMISES = [
  { title: 'شفافیت در قیمت', text: 'ارزش طلا، اجرت، سود و مالیات را جدا می‌نویسیم.' },
  { title: 'اصالت در هر قطعه', text: 'همه‌ی قطعه‌ها با فاکتور رسمی و ضمانت عیار ارائه می‌شوند.' },
  { title: 'همراهی بعد از خرید', text: 'تعویض سایز، مشاوره و راهنمای نگهداری، همیشه در دسترس است.' },
];
 
export default function AboutPage() {
  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      <nav aria-label="مسیر صفحه" className="mb-4 mt-0.5 flex gap-2 text-[10px] text-muted sm:mb-6 sm:text-[11px]">
        <Link href="/" className="hover:text-chocolate hover:underline">خانه</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-chocolate">درباره ما</span>
      </nav>
 
      {/* معرفی */}
      <section aria-labelledby="about-title" className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div>
          <h1 id="about-title" className="mb-5 text-[34px] font-normal leading-[1.5] text-chocolate sm:text-[clamp(42px,4.4vw,64px)]">
            درباره‌ی جواهری صدف
          </h1>
          <p className="mb-4 text-[16px] leading-[2.2] text-chocolate sm:text-[19px]">
            صدف برای کسانی ساخته شد که می‌خواهند طلا بخرند و دلشان قرص باشد.
          </p>
          <p className="mb-7 max-w-[34em] text-[14px] leading-[2.2] text-muted sm:text-[15px]">
            از انگشتر و گردنبند تا نیم‌ست و النگو، طرح‌هایی ظریف برای هر روز و هدیه‌هایی ماندگار می‌سازیم؛
            با عیار و وزن روشن و بدون هیچ نکته‌ی پنهان.
          </p>
          <Link href="/products" className="inline-flex min-h-12 items-center rounded-[40px] bg-chocolate px-8 text-[13px] text-cream transition hover:bg-ink active:scale-[.98]">
            مشاهده محصولات
          </Link>
        </div>
 
        <div className="relative aspect-[5/4] overflow-hidden bg-pale [border-radius:28px_110px_28px_28px] md:[border-radius:32px_160px_32px_32px]">
          <Image src="/images/necklace.jpg" alt="گردنبند طلا با نگین سبز" fill priority sizes="(min-width:768px) 45vw, 90vw" className="object-cover" />
        </div>
      </section>

      <section aria-labelledby="promise-title" className="mt-16 grid gap-10 rounded-[32px] bg-chocolate px-6 py-12 text-cream sm:mt-24 sm:px-14 sm:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20 sm:[border-radius:32px_32px_32px_120px]">
        <div>
          <h2 id="promise-title" className="mb-4 text-[28px] font-normal leading-[1.6] sm:text-[40px]">سه قولی که می‌دهیم</h2>
          <p className="max-w-[24em] text-[14px] leading-[2.2] text-pale sm:text-[15px]">
            این‌ها شعار نیست؛ شیوه‌ی کار روزمره‌ی ماست.
          </p>
        </div>
        <ul className="divide-y divide-cream/15">
          {PROMISES.map((p) => (
            <li key={p.title} className="flex gap-5 py-6 first:pt-0 last:pb-0">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-chocolate">
                <Check size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-1.5 text-[19px] font-normal">{p.title}</h3>
                <p className="text-[14px] leading-[2.1] text-pale">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
 