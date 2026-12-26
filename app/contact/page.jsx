import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import ContactForm from '@/components/contact/ContactForm';
import Breadcrumbs from '@/components/extra/Breadcrumbs';
import { fetchSiteInfo } from '../api/siteApi';

export const metadata = {
  title: 'تماس با ما',
  description: 'راه‌های ارتباط با جواهری صدف؛ تلفن، ایمیل، نشانی و فرم پیام.',
};

export default async function ContactPage() {
  const siteInfo = await fetchSiteInfo();

  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      <Breadcrumbs items={[{ label: 'خانه', href: '/' }, { label: 'تماس با‌ما' }]} />

      <header className="mb-10 max-w-[40em] sm:mb-14">
        <h1 className="mb-3 text-[34px] font-normal leading-[1.4] text-chocolate sm:text-[clamp(42px,4.4vw,64px)]">تماس با ما</h1>
        <p className="text-[14px] leading-[2.1] text-muted sm:text-[16px]">
          سؤال، پیشنهاد یا مشاوره‌ی خرید؟ هر راهی که راحت‌ترید، ما پاسخ‌گو هستیم.
        </p>
      </header>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        {/* راه‌های ارتباطی */}
        <section aria-label="راه‌های ارتباطی">
          <ul className="divide-y divide-chocolate/[.12]">
            {siteInfo?.phone && (
              <li className="flex items-center gap-4 py-5 first:pt-0">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-chocolate/[.22] text-milk">
                  <Phone size={20} strokeWidth={1.4} />
                </span>
                <div className="min-w-0">
                  <p className="mb-0.5 text-[12px] text-muted">تلفن</p>
                    <a href={`tel:${siteInfo?.phone}`} className="block text-[16px] text-chocolate">
                      {siteInfo?.phone}
                    </a>
                </div>
              </li>
            )}

            {siteInfo?.email && (
              <li className="flex items-center gap-4 py-5 first:pt-0">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-chocolate/[.22] text-milk">
                  <Mail size={20} strokeWidth={1.4} />
                </span>
                <div className="min-w-0">
                  <p className="mb-0.5 text-[12px] text-muted">ایمیل</p>
                    <a href={`mailto:${siteInfo?.email}`} className="block text-[16px] text-chocolate">
                      {siteInfo?.email}
                    </a>
                </div>
              </li>
            )}

            {siteInfo?.address && (
              <li className="flex items-center gap-4 py-5 first:pt-0">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-chocolate/[.22] text-milk">
                  <MapPin size={20} strokeWidth={1.4} />
                </span>
                <div className="min-w-0">
                  <p className="mb-0.5 text-[12px] text-muted">نشانی</p>
                  <p className="text-[16px] leading-[1.9] text-chocolate">{siteInfo?.address}</p>
                </div>
              </li>
            )}

            {siteInfo?.workingHours && (
              <li className="flex items-center gap-4 py-5 first:pt-0">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-chocolate/[.22] text-milk">
                  <Clock size={20} strokeWidth={1.4} />
                </span>
                <div className="min-w-0">
                  <p className="mb-0.5 text-[12px] text-muted">ساعت کاری</p>
                  <p className="text-[16px] leading-[1.9] text-chocolate">{siteInfo?.workingHours}</p>
                </div>
              </li>
            )}
          </ul>
          <p className="mt-6 rounded-2xl bg-surface px-5 py-4 text-[12px] leading-[2] text-muted">
            برای پیگیری سفارش، شماره‌ی سفارش را همراه پیام بفرستید تا سریع‌تر پاسخ بگیرید.
            پیش از آن پاسخ سؤال‌های رایج را در <Link href="/faq" className="text-chocolate underline underline-offset-4">پرسش‌های متداول</Link> ببینید.
          </p>
        </section>

        {/* فرم */}
        <section aria-labelledby="form-title" className="rounded-[30px] bg-surface p-6 sm:p-10 sm:[border-radius:30px_30px_30px_90px]">
          <h2 id="form-title" className="mb-6 text-[22px] font-normal text-chocolate">پیام بفرستید</h2>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
