export default function TermsLoading() {
  return (
    <main
      dir="rtl"
      className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5 animate-pulse"
    >
      {/* عنوان صفحه */}
      <header className="mb-8 max-w-[40em] sm:mb-12">
        <div className="mb-4 h-10 w-52 rounded-lg bg-pale sm:h-14 sm:w-72" />

        <div className="mb-3 h-4 w-full max-w-[440px] rounded bg-pale" />

        <div className="h-3 w-36 rounded bg-pale" />
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">

        {/* فهرست بخش‌ها - موبایل */}
        <div className="rounded-2xl bg-surface px-5 py-4 lg:hidden">
          <div className="h-4 w-28 rounded bg-pale" />
        </div>

        {/* فهرست بخش‌ها - دسکتاپ */}
        <aside className="hidden lg:sticky lg:top-6 lg:block">
          <div className="mb-4 h-4 w-28 rounded bg-pale" />

          <div className="grid gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-5 rounded bg-pale"
                style={{ width: `${85 - (i % 3) * 10}%` }}
              />
            ))}
          </div>
        </aside>

        {/* محتوای قوانین */}
        <article className="min-w-0 max-w-[740px] space-y-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <section
              key={i}
              className="border-t border-chocolate/[.12] pt-6 first:border-0 first:pt-0"
            >
              {/* عنوان بخش */}
              <div className="mb-5 flex items-center gap-3">
                <div className="h-4 w-5 rounded bg-pale" />

                <div
                  className="h-6 rounded bg-pale sm:h-7"
                  style={{ width: `${130 + (i % 3) * 35}px` }}
                />
              </div>

              {/* پاراگراف‌ها */}
              <div className="space-y-3">
                <div className="h-4 w-full rounded bg-pale" />
                <div className="h-4 w-full rounded bg-pale" />
                <div className="h-4 w-[92%] rounded bg-pale" />
                <div className="h-4 w-[75%] rounded bg-pale" />
              </div>

              {/* پاراگراف دوم */}
              {i % 2 === 0 && (
                <div className="mt-6 space-y-3">
                  <div className="h-4 w-full rounded bg-pale" />
                  <div className="h-4 w-[85%] rounded bg-pale" />
                </div>
              )}
            </section>
          ))}
        </article>
      </div>

      {/* بخش تماس با ما */}
      <div className="mt-12 max-w-[980px] rounded-xl bg-surface p-6 sm:p-8 md:[border-radius:26px_26px_26px_70px]">
        <div className="mb-5 h-4 w-48 rounded bg-pale" />

        <div className="flex flex-wrap gap-3">
          <div className="h-11 w-28 rounded-[30px] bg-pale" />
          <div className="h-11 w-36 rounded-[30px] bg-pale" />
          <div className="h-11 w-28 rounded-[30px] bg-pale" />
        </div>
      </div>
    </main>
  );
}