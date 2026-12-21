import Link from 'next/link';
import { fa } from '@/lib/format';

export default function LegalPage({ title, intro, updated, sections }) {
  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      <nav aria-label="مسیر صفحه" className="mb-4 mt-0.5 flex gap-2 text-[10px] text-muted sm:mb-6 sm:text-[11px]">
        <Link href="/" className="hover:text-chocolate hover:underline">خانه</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-chocolate">{title}</span>
      </nav>

      <header className="mb-8 max-w-[40em] sm:mb-12">
        <h1 className="mb-3 text-[32px] font-normal leading-[1.4] text-chocolate sm:text-[clamp(40px,4.2vw,60px)]">{title}</h1>
        <p className="mb-2 text-[14px] leading-[2.1] text-muted sm:text-[16px]">{intro}</p>
        <p className="text-[12px] text-muted">آخرین به‌روزرسانی: {updated}</p>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        {/* فهرست بخش‌ها: موبایل = بازشونده، دسکتاپ = چسبان */}
        <aside className="lg:sticky lg:top-6">
          <details className="rounded-2xl bg-surface px-5 py-1 lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-[13px] text-chocolate [&::-webkit-details-marker]:hidden after:content-['⌄']">
              فهرست بخش‌ها
            </summary>
            <ol className="grid gap-1 pb-3">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block py-1.5 text-[13px] text-muted hover:text-chocolate">{fa(i + 1)}. {s.title}</a>
                </li>
              ))}
            </ol>
          </details>

          <nav aria-label="فهرست بخش‌ها" className="hidden lg:block">
            <p className="mb-3 text-[13px] text-chocolate">فهرست بخش‌ها</p>
            <ol className="grid gap-1">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="block border-r-2 border-pale py-1.5 pe-2 ps-4 text-[13px] leading-[1.9] text-muted transition-colors hover:border-chocolate hover:text-chocolate"
                  >
                    {fa(i + 1)}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 max-w-[740px]">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-t`}
              className="mb-10 scroll-mt-6 border-t border-chocolate/[.12] pt-6 first:border-0 first:pt-0"
            >
              <h2 id={`${s.id}-t`} className="mb-4 flex items-baseline gap-3 text-[20px] font-normal leading-[1.7] text-chocolate sm:text-[24px]">
                <span className="text-[14px] text-accent">{fa(i + 1)}</span>
                {s.title}
              </h2>
              {s.body.map((b, k) =>
                b.p ? (
                  <p key={k} className="mb-4 text-[14px] leading-[2.2] text-ink sm:text-[15px]">{b.p}</p>
                ) : (
                  <ul key={k} className="mb-4 grid gap-2.5">
                    {b.ul.map((li) => (
                      <li key={li} className="flex gap-3.5 text-[14px] leading-[2.1] text-ink sm:text-[15px]">
                        <span aria-hidden="true" className="mt-[14px] size-1.5 shrink-0 rotate-45 bg-milk" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )
              )}
            </section>
          ))}

          {/* پایان صفحه */}
          <div className="mt-12 rounded-xl bg-surface p-6 sm:p-8 md:[border-radius:26px_26px_26px_70px]">
            <p className="mb-4 text-[14px] leading-[2] text-chocolate">سؤالی درباره‌ی این متن دارید؟</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-11 items-center rounded-[30px] bg-chocolate px-6 text-[12px] text-cream transition hover:bg-ink active:scale-[.98]">
                تماس با ما
              </Link>

              <Link href="/terms" className="inline-flex min-h-11 items-center rounded-[30px] border border-chocolate/[.22] px-6 text-[12px] text-chocolate transition-colors hover:bg-pale">
                قوانین و مقررات
              </Link>
              <Link href="/privacy" className="inline-flex min-h-11 items-center rounded-[30px] border border-chocolate/[.22] px-6 text-[12px] text-chocolate transition-colors hover:bg-pale">
                حریم خصوصی
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
