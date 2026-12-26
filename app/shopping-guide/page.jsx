import Link from "next/link";
import { fetchShoppingGuide } from "../api/pageApi";
import dayjs from "dayjs";
import jalaliday from "jalaliday";
dayjs.extend(jalaliday);

export const metadata = {
  title: "قوانین و مقررات",
  description: "شرایط استفاده از سایت، ثبت سفارش، پرداخت، ارسال و تعویض در جواهری صدف.",
};

// حذف تگ‌های HTML برای استخراج عنوان بخش‌ها
function getText(html) {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .trim();
}

// تشخیص پاراگراف‌هایی که نقش عنوان بخش را دارند
function isHeading(html) {
  const text = getText(html);

  if (!text) return false;

  // عنوان‌هایی که داخل strong قرار دارند
  if (/<strong\b/i.test(html)) return true;

  // عنوان‌های بدون strong مثل سیاست‌های رعایت حریم شخصی
  return (
    text.length <= 55 &&
    !/[.!؟؛،]/.test(text)
  );
}

// تبدیل HTML دریافتی به بخش‌های مستقل
function parseSections(contentHtml) {
  if (!contentHtml) return [];

  const blocks =
    contentHtml.match(
      /<(p|h[1-6]|ul|ol|blockquote)\b[^>]*>[\s\S]*?<\/\1>/gi
    ) || [];

  if (!blocks.length) {
    return [
      {
        id: "section-1",
        title: "قوانین و مقررات",
        body: contentHtml,
      },
    ];
  }

  const sections = [];
  let currentSection = null;

  blocks.forEach((block) => {
    const heading = /^<h[1-6]\b/i.test(block) || isHeading(block);

    if (heading) {
      if (currentSection) {
        sections.push(currentSection);
      }

      currentSection = {
        id: `section-${sections.length + 1}`,
        title: getText(block).replace(/[:：]\s*$/, ""),
        body: "",
      };
    } else {
      if (!currentSection) {
        currentSection = {
          id: "section-1",
          title: "مقدمه",
          body: "",
        };
      }

      currentSection.body += block;
    }
  });

  if (currentSection) {
    sections.push(currentSection);
  }

  return sections;
}

export default async function ShoppingGuide() {
  const page      = await fetchShoppingGuide();
  const sections  = parseSections(page.contentHtml);

  return (
    <main dir="rtl" className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      {/* عنوان صفحه */}
      <header className="mb-8 max-w-[40em] sm:mb-12">
        <h1 className="mb-3 text-[32px] font-normal leading-[1.4] text-chocolate sm:text-[clamp(40px,4.2vw,60px)]">
          {page.title || "قوانین و مقررات"}
        </h1>

        <p className="mb-2 text-[14px] leading-[2.1] text-muted sm:text-[16px]">
          شرایط استفاده از سایت و خرید از جواهری صدف. لطفاً پیش از ثبت سفارش آن را بخوانید.
        </p>

        {page.updatedAt && (
          <p className="text-[12px] text-muted">
            آخرین به‌روزرسانی: 
            {
              dayjs(page.updatedAt)
                .calendar("jalali")
                .locale("fa")
                .format("YYYY/MM/DD")
            }
          </p>
        )}
      </header>

      {!sections.length ? (
        <div className="rounded-2xl bg-surface p-6 text-[14px] text-muted">
          دریافت اطلاعات قوانین و مقررات با مشکل مواجه شد.
        </div>
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">

          {/* فهرست بخش‌ها */}
          <aside className="lg:sticky lg:top-6">
            {/* موبایل: فهرست بازشونده */}
            <details className="rounded-2xl bg-surface px-5 py-1 lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-[13px] text-chocolate [&::-webkit-details-marker]:hidden after:content-['⌄']">
                فهرست بخش‌ها
              </summary>

              <ol className="grid gap-1 pb-3">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="block py-1.5 text-[13px] text-muted transition-colors hover:text-chocolate">
                      {index + 1} . {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            {/* دسکتاپ: فهرست چسبان */}
            <nav aria-label="فهرست بخش‌ها" className="hidden lg:block">
              <p className="mb-3 text-[13px] text-chocolate">
                فهرست بخش‌ها
              </p>

              <ol className="grid gap-1">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="block border-r-2 border-pale py-1.5 pe-2 ps-4 text-[13px] leading-[1.9] text-muted transition-colors hover:border-chocolate hover:text-chocolate">
                      {index + 1} . {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* محتوای قوانین */}
          <article className="min-w-0 max-w-[740px]">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-t`}
                className="mb-10 scroll-mt-6 border-t border-chocolate/[.12] pt-6 first:border-0 first:pt-0"
              >
                <h2 id={`${section.id}-t`} className="mb-4 flex items-baseline gap-3 text-[20px] font-normal leading-[1.7] text-chocolate sm:text-[24px]">
                  <span className="text-[14px] text-accent">
                    {index + 1} .
                  </span>

                  {section.title}
                </h2>

                <div
                  className="
                    min-w-0
                    text-justify text-[14px] leading-[2.2] text-ink
                    sm:text-[15px]
                    [&_p]:mb-4
                    [&_strong]:font-semibold
                    [&_strong]:text-chocolate
                    [&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:text-chocolate
                    [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:text-chocolate
                    [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pe-6
                    [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pe-6
                    [&_li]:mb-2
                    [&_a]:text-accent [&_a]:underline
                  "
                  dangerouslySetInnerHTML={{
                    __html: section.body,
                  }}
                />
              </section>
            ))}
          </article>
        </div>
      )}

      {/* انتهای صفحه */}
      <div className="mt-12 max-w-[980px] rounded-xl bg-surface p-6 sm:p-8 md:[border-radius:26px_26px_26px_70px]">
        <p className="mb-4 text-[14px] leading-[2] text-chocolate">
          سؤالی درباره‌ی این متن دارید؟
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-[30px] bg-chocolate px-6 text-[12px] text-cream transition hover:bg-ink active:scale-[.98]"
          >
            تماس با ما
          </Link>
        </div>
      </div>
    </main>
  );
}
