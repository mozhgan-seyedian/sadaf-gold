
export default function Loading() {
  return (
    <main
      dir="rtl"
      className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5 animate-pulse"
    >
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 py-5 mb-3">
        <div className="h-3 w-12 rounded bg-pale" />
        <div className="h-3 w-2 rounded bg-pale" />
        <div className="h-3 w-10 rounded bg-pale" />
        <div className="h-3 w-2 rounded bg-pale" />
        <div className="h-3 w-28 rounded bg-pale" />
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">

        <article className="min-w-0">

          {/* Cover Image */}
          <div className="relative mb-7 h-[220px] overflow-hidden rounded-[24px_70px_24px_24px] bg-pale sm:mb-8 sm:h-[240px] sm:rounded-[28px_100px_28px_28px] lg:h-[25rem]">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skeleton-shimmer" />
          </div>

          <header className="mb-8">

            {/* Category */}
            <div className="mb-5 h-3 w-20 rounded-full bg-pale" />

            {/* Title */}
            <div className="mb-5 space-y-3">
              <div className="h-8 w-full rounded-md bg-pale sm:h-10" />
              <div className="h-8 w-4/5 rounded-md bg-pale sm:h-10" />
            </div>

            {/* Excerpt */}
            <div className="mb-8 space-y-3">
              <div className="h-3.5 w-full rounded bg-pale" />
              <div className="h-3.5 w-5/6 rounded bg-pale" />
            </div>

            {/* Article Content */}
            <div className="space-y-5">

              <div className="h-5 w-2/5 rounded bg-pale" />

              <div className="space-y-3">
                <div className="h-3 w-full rounded bg-pale" />
                <div className="h-3 w-full rounded bg-pale" />
                <div className="h-3 w-11/12 rounded bg-pale" />
                <div className="h-3 w-4/5 rounded bg-pale" />
              </div>

              <div className="my-7 h-[180px] w-full rounded-2xl bg-pale sm:h-[240px]" />

              <div className="h-5 w-1/3 rounded bg-pale" />

              <div className="space-y-3">
                <div className="h-3 w-full rounded bg-pale" />
                <div className="h-3 w-11/12 rounded bg-pale" />
                <div className="h-3 w-full rounded bg-pale" />
                <div className="h-3 w-3/4 rounded bg-pale" />
              </div>

              <div className="h-5 w-2/5 rounded bg-pale" />

              <div className="space-y-3">
                <div className="h-3 w-full rounded bg-pale" />
                <div className="h-3 w-5/6 rounded bg-pale" />
                <div className="h-3 w-full rounded bg-pale" />
              </div>

            </div>

            {/* Author & Date */}
            <div className="mt-8 flex items-center gap-3">
              <div className="size-10 shrink-0 rounded-full bg-pale" />

              <div className="space-y-2">
                <div className="h-3 w-24 rounded bg-pale" />
                <div className="h-3 w-20 rounded bg-pale" />
              </div>
            </div>

          </header>

          {/* Tags & Copy Link */}
          <div className="max-w-[740px]">
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-pale pt-6">

              <div className="flex flex-wrap items-center gap-2">
                <div className="h-3 w-14 rounded bg-pale" />
                <div className="h-8 w-16 rounded-full bg-pale" />
                <div className="h-8 w-20 rounded-full bg-pale" />
                <div className="h-8 w-14 rounded-full bg-pale" />
              </div>

              <div className="h-9 w-28 rounded-full bg-pale" />

            </div>
          </div>

        </article>
      </div>
    </main>
  );
}