import Link from 'next/link';
import Brand from '../extra/Brand';
import { FOOTER_COLUMNS } from '@/lib/site';
import { Shield, UserRound, Box } from 'lucide-react';

const Help = [
  { Icon: Box, title: 'ارسال سفارش', label: 'مشاهده شرایط و زمان ارسال', href: '/shipping' },
  { Icon: Shield, title: 'راهنمای پرداخت', label: 'آشنایی با روش‌های پرداخت', href: '/payment-guide' },
  { Icon: UserRound, title: 'پاسخ‌گویی به شما', label: 'راه‌های ارتباط با گالری', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="px-[5%] sm:px-[6%] border-t border-t-pale mt-10 pt-10">
      <div
        className="grid grid-cols-3 gap-x-[15px] gap-y-7 pb-[35px] sm:gap-[20px]
          md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-[clamp(12px,2vw,30px)] xl:grid-cols-[1.5fr_1fr_1fr_1fr_1.35fr]
          [&>*]:min-w-0"
      >
        <div className="col-span-full flex flex-wrap items-center gap-[15px] sm:gap-[25px] md:col-span-1 md:block">
          <Brand className="w-max !justify-items-start text-start" />
          <p className="text-[10px] leading-[2.2] text-muted sm:text-[11px] md:my-[18px]">
            ظرافتی برای هر روز، درخششی برای همیشه.<br />طلای دلخواهتان را با صدف پیدا کنید.
          </p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2.5">
            <h3 className="mb-2.5 mt-[7px] text-xs font-normal sm:text-[13px]">{col.title}</h3>
            {col.links.map((l) => (
              <Link key={l.label} href={l.href} className="text-[10px] text-muted hover:text-chocolate hover:underline sm:text-[11px]">
                {l.label}
              </Link>
            ))}
          </nav>
        ))}

        <div className="col-span-full grid gap-[17px] self-start rounded-[22px] border border-pale p-4 sm:grid-cols-3 sm:gap-5 sm:p-[19px] md:col-span-full xl:col-span-1 xl:grid-cols-1">
          {Help.map(({title, href, label, Icon}) => (
            <div key={title} className="flex items-center gap-3">
              <Icon size={18} className="text-[#85664e]" />
              <span>
                <strong className="mb-[5px] block text-[11px] font-normal">{title}</strong>
                <Link href={href} className="text-[9px] text-muted">{label}</Link>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* نوار تیره‌ی پایین — تمام‌عرض با box-shadow و clip-path */}
      <div className="flex flex-wrap justify-center gap-5 bg-chocolate py-[19px] text-center text-[9px] text-footer-text shadow-[0_0_0_100vmax_rgb(var(--color-chocolate))] [clip-path:inset(0_-100vmax)] sm:justify-between sm:text-start sm:text-[10px]">
        <span>تمام حقوق این وب‌سایت متعلق به جواهری صدف است.</span>
        <span lang="en" dir="ltr" className="text-[8px] tracking-[1px] sm:text-[9px]">
          SADAF JEWELRY · A little everyday sparkle
        </span>
      </div>
    </footer>
  );
}
