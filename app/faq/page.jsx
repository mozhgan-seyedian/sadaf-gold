import Link from 'next/link';
import FaqExplorer from '@/components/faq/FaqExplorer';
import { GROUPS } from '@/lib/faq';

export const metadata = {
  title: 'پرسش‌های متداول',
  description: 'پاسخ رایج‌ترین پرسش‌ها درباره‌ی خرید، ارسال، عیار طلا و تعویض.',
};

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GROUPS.flatMap((g) =>
      g.items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } }))
    ),
  };

  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="مسیر صفحه" className="mb-4 mt-0.5 flex gap-2 text-[10px] text-muted sm:mb-6 sm:text-[11px]">
        <Link href="/" className="hover:text-chocolate hover:underline">خانه</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-chocolate">پرسش‌های متداول</span>
      </nav>

      <h1 id="faq-title" className="mb-3 text-3xl font-normal text-chocolate text-center py-8">
        پرسش‌های متداول
      </h1>

      <FaqExplorer />

      <section className="mx-auto mt-16 max-w-[1100px] rounded-[32px] bg-chocolate px-6 py-10 text-center text-cream sm:px-14 sm:py-14">
        <h2 className="mb-2 text-[22px] font-normal sm:text-[30px]">هنوز سؤال دارید؟</h2>
        <p className="mb-7 text-[13px] leading-[2] text-pale sm:text-[15px]">تیم صدف هر روز پاسخ‌گوی شماست.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-[40px] bg-cream px-8 text-[13px] text-chocolate transition-colors hover:bg-pale">تماس با ما</Link>
          <Link href="/blog" className="inline-flex min-h-12 items-center rounded-[40px] border border-cream/30 px-8 text-[13px] text-cream transition-colors hover:bg-cream/10">مطالعه‌ی مجله</Link>
        </div>
      </section>
    </main>
  );
}
