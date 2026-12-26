
import Link from 'next/link';
import { FOOTER_COLUMNS } from '@/lib/site';
import {
  Shield,
  UserRound,
  Box,
  MapPin,
  Clock8,
  Phone,
  Smartphone,
  Mail,
} from 'lucide-react';
import Brand from '../extra/Brand';

const Help = [
  { Icon: Box, title: 'ارسال سفارش', label: 'مشاهده شرایط و زمان ارسال', href: '/shipping' },
  { Icon: Shield, title: 'راهنمای پرداخت', label: 'آشنایی با روش‌های پرداخت', href: '/payment-guide' },
  { Icon: UserRound, title: 'پاسخ‌گویی به شما', label: 'راه‌های ارتباط با گالری', href: '/contact' },
];

export default async function Footer({ siteInfo }) {
  return (
    <footer className="mt-10 border-t border-pale px-[5%] pt-8 sm:px-[6%] sm:pt-10">

      {/* بخش اصلی فوتر */}
      <div
        className="
          grid grid-cols-2 gap-x-5 gap-y-8 pb-8
          sm:gap-x-8 sm:gap-y-10
          md:grid-cols-4 md:gap-x-6
          xl:grid-cols-[1.5fr_1fr_1fr_1fr_1.35fr]
          xl:gap-x-[clamp(12px,2vw,30px)]
          [&>*]:min-w-0
        "
      >

        {/* اطلاعات فروشگاه */}
        <div className="col-span-2 flex min-w-0 flex-col gap-y-4 md:col-span-1">
          <Brand name={siteInfo?.shopName} logo={siteInfo?.logo} className="w-max !justify-items-start text-start"/>

          <div className="flex items-start gap-2 text-xs leading-6 text-muted">
            <MapPin size={14} className="mt-1 shrink-0" />
            <span className="min-w-0 break-words">{siteInfo?.address}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <Mail size={14} className="shrink-0" />
            <span className="min-w-0 break-all">{siteInfo?.email}</span>
          </div>

          <div className="flex items-start gap-2 text-xs leading-6 text-muted">
            <Clock8 size={14} className="mt-1 shrink-0" />
            <span>{siteInfo?.workingHours}</span>
          </div>
        </div>

        {/* ستون‌های لینک */}
        {FOOTER_COLUMNS.map((col) => (
          <nav
            key={col.title}
            aria-label={col.title}
            className="flex min-w-0 flex-col gap-3"
          >
            <h3 className="mb-1 mt-[7px] text-[12px] font-normal text-chocolate sm:text-[13px]">
              {col.title}
            </h3>

            {col.links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="w-fit max-w-full text-[10px] leading-6 text-muted transition-colors hover:text-chocolate hover:underline sm:text-[11px]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        ))}

        {/* راهنمای مشتریان */}
        <div
          className="
            col-span-2 grid gap-5 self-start rounded-[22px]
            border border-pale p-4
            sm:grid-cols-3 sm:gap-4 sm:p-5
            md:col-span-4
            xl:col-span-1 xl:grid-cols-1 xl:gap-[17px]
          "
        >
          {Help.map(({ title, href, label, Icon }) => (
            <div key={title} className="flex min-w-0 items-center gap-3">
              <Icon
                size={18}
                className="shrink-0 text-[#85664e]"
              />

              <span className="min-w-0">
                <strong className="mb-[5px] block text-[11px] font-normal">
                  {title}
                </strong>

                <Link
                  href={href}
                  className="text-[9px] leading-5 text-muted transition-colors hover:text-chocolate hover:underline"
                >
                  {label}
                </Link>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* نوار پایانی فوتر */}
      <div
        className="
          flex flex-col items-center justify-center gap-3
          bg-chocolate px-3 py-4 text-center text-footer-text
          shadow-[0_0_0_100vmax_rgb(var(--color-chocolate))]
          [clip-path:inset(0_-100vmax)]
          sm:flex-row sm:justify-between sm:gap-4 sm:py-2
        "
      >

        <span className="text-[10px] leading-6">
          تمام حقوق این وب‌سایت متعلق به {siteInfo?.shopName} است.
        </span>

        <div className="flex flex-row-reverse flex-wrap items-center justify-center gap-1 sm:gap-0">

          {/* شبکه‌های اجتماعی */}
          <div className="flex items-center gap-1">

            {siteInfo?.instagram && (
              <a
                href={siteInfo?.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex size-9 items-center justify-center text-footer-text transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
            )}

            {siteInfo?.telegram && (
              <a
                href={siteInfo?.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
                className="flex size-9 items-center justify-center text-footer-text transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                  <path d="M21.7 4.4 18.5 20c-.24 1.1-.9 1.37-1.83.86l-5.05-3.72-2.44 2.35c-.27.27-.5.5-1.02.5l.36-5.14 9.35-8.45c.4-.36-.09-.56-.62-.2L5.7 13.48.72 11.92c-1.08-.34-1.1-1.08.23-1.6L20.4 2.76c.9-.34 1.7.2 1.3 1.64Z" />
                </svg>
              </a>
            )}

            {siteInfo?.whatsapp && (
              <a
                href={siteInfo?.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="flex size-9 items-center justify-center text-footer-text transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                  <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M8.5 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .3.1.4.4l.8 1.8c.1.2 0 .4-.1.6l-.6.7c-.2.2-.1.4 0 .6.7 1.2 1.6 2.1 2.8 2.7.2.1.4.1.6-.1l.9-1c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.6.5-1.3.7-2.1.5-1.1-.2-2.4-.8-3.9-2.1-1.8-1.6-2.7-3.5-2.9-4.5-.2-.8.1-1.6.5-2Z" fill="currentColor" />
                </svg>
              </a>
            )}

            {siteInfo?.eitaa && (
              <a
                href={siteInfo?.eitaa}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Eitaa"
                title="Eitaa"
                className="flex size-9 items-center justify-center text-footer-text transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                  <path d="M5.968 23.942a6.624 6.624 0 0 1-2.332-.83c-1.62-.929-2.829-2.593-3.217-4.426-.151-.717-.17-1.623-.15-7.207C.288 5.47.274 5.78.56 4.79c.142-.493.537-1.34.823-1.767C2.438 1.453 3.99.445 5.913.08c.384-.073.94-.08 6.056-.08 6.251 0 6.045-.009 7.066.314a6.807 6.807 0 0 1 4.314 4.184c.33.937.346 1.087.369 3.555l.02 2.23-.391.268c-.558.381-1.29 1.06-2.316 2.15-1.182 1.256-2.376 2.42-2.982 2.907-1.309 1.051-2.508 1.651-3.726 1.864-.634.11-1.682.067-2.302-.095-.553-.144-.517-.168-.726.464a6.355 6.355 0 0 0-.318 1.546l-.031.407-.146-.03c-1.215-.241-2.419-1.285-2.884-2.5a3.583 3.583 0 0 1-.26-1.219l-.016-.34-.309-.284c-.644-.59-1.063-1.312-1.195-2.061-.212-1.193.34-2.542 1.538-3.756 1.264-1.283 3.127-2.29 4.953-2.68.658-.14 1.818-.177 2.403-.075 1.138.198 2.067.773 2.645 1.639.182.271.195.31.177.555a.812.812 0 0 1-.183.493c-.465.651-1.848 1.348-3.336 1.68-2.625.585-4.294-.142-4.033-1.759.026-.163.04-.304.031-.313-.032-.032-.293.104-.575.3-.479.334-.903.984-1.05 1.607-.036.156-.05.406-.034.65.02.331.053.454.192.736.092.186.275.45.408.589l.24.251-.096.122a4.845 4.845 0 0 0-.677 1.217 3.635 3.635 0 0 0-.105 1.815c.103.461.421 1.095.739 1.468.242.285.797.764.886.764.024 0 .044-.048.044-.106.001-.23.184-.973.326-1.327.423-1.058 1.351-1.96 2.82-2.74.245-.13.952-.47 1.572-.757 1.36-.63 2.103-1.015 2.511-1.305 1.176-.833 1.903-2.065 2.14-3.625.086-.57.086-1.634 0-2.207-.368-2.438-2.195-4.096-4.818-4.37-2.925-.307-6.648 1.953-8.942 5.427-1.116 1.69-1.87 3.565-2.187 5.443-.123.728-.169 2.08-.093 2.75.193 1.704.822 3.078 1.903 4.156a6.531 6.531 0 0 0 1.87 1.313c2.368 1.13 4.99 1.155 7.295.071.996-.469 1.974-1.196 3.023-2.25 1.02-1.025 1.71-1.88 3.592-4.458 1.04-1.423 1.864-2.368 2.272-2.605l.15-.086-.019 3.091c-.018 2.993-.022 3.107-.123 3.561-.6 2.678-2.54 4.636-5.195 5.242l-.468.107-5.775.01c-4.734.008-5.85-.002-6.19-.056z" />
                </svg>
              </a>
            )}
          </div>

          {/* جداکننده شماره تماس */}
          {(siteInfo?.phone || siteInfo?.mobile) && (
            <span className="mx-2 hidden h-5 border-l border-footer-text/30 sm:block" />
          )}

          {/* تلفن ثابت */}
          {siteInfo?.phone && (
            <a
              href={`tel:${siteInfo?.phone}`}
              aria-label="تلفن ثابت"
              title={siteInfo?.phone}
              className="flex size-9 items-center justify-center text-footer-text transition-all"
            >
              <Phone size={17} />
            </a>
          )}

          {/* تلفن همراه */}
          {siteInfo?.mobile && (
            <a
              href={`tel:${siteInfo?.mobile}`}
              aria-label="تلفن همراه"
              title={siteInfo?.mobile}
              className="flex size-9 items-center justify-center text-footer-text transition-all"
            >
              <Smartphone size={17} />
            </a>
          )}
        </div>
      </div>

      <div className="h-20 sm:hidden" aria-hidden="true" />
    </footer>
  );
}
