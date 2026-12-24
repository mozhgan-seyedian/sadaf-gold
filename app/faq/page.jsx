import Link from 'next/link';
import FaqExplorer from '@/components/faq/FaqExplorer';
import Breadcrumbs from '@/components/extra/Breadcrumbs';
import { fetchFaqItems } from '@/app/api/faqApi';

export const metadata = {
  title: 'پرسش‌های متداول | صدف',
  description:
    'پاسخ پرسش‌های متداول درباره خرید طلا، ثبت سفارش، ارسال، عیار طلا، تعویض و خدمات فروشگاه صدف.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    title: 'پرسش‌های متداول | صدف',
    description:
      'پاسخ سؤالات شما درباره خرید، ارسال، عیار طلا و تعویض در فروشگاه صدف.',
    type: 'website',
    locale: 'fa_IR',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function FaqPage() {
  const faqItems = (await fetchFaqItems()) || [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: (item.answerHtml || '')
          .replace(/<[^>]*>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim(),
      },
    })),
  };

  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      {faqItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
      )}

      <Breadcrumbs items={[{ label: 'خانه', href: '/' }, { label: 'پرسش‌های متداول' }]}/>

      <h1 id="faq-title" className="mb-3 py-8 text-center text-3xl font-normal text-chocolate">
        پرسش‌های متداول
      </h1>

      <FaqExplorer initialItems={faqItems} />

      <section className="mx-auto mt-16 max-w-[1100px] rounded-[32px] bg-chocolate px-6 py-10 text-center text-cream sm:px-14 sm:py-14">
        <h2 className="mb-2 text-[22px] font-normal sm:text-[30px]">
          هنوز سؤال دارید؟
        </h2>

        <p className="mb-7 text-[13px] leading-[2] text-pale sm:text-[15px]">
          تیم صدف هر روز پاسخ‌گوی شماست.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-[40px] bg-cream px-8 text-[13px] text-chocolate transition-colors hover:bg-pale">
            تماس با ما
          </Link>

          <Link href="/blog" className="inline-flex min-h-12 items-center rounded-[40px] border border-cream/30 px-8 text-[13px] text-cream transition-colors hover:bg-cream/10">
            بلاگ
          </Link>
        </div>
      </section>
    </main>
  );
}