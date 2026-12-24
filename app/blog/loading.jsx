
const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-pale ${className}`} />
);

export default function Loading() {
  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">

      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 py-5 mb-3">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-2" />
        <Skeleton className="h-3 w-10" />
      </div>

      {/* Header */}
      <header className="mb-6 grid items-end gap-5 sm:mb-8 md:grid-cols-[1fr_minmax(280px,420px)] md:gap-10">
        <div className="max-w-[40em]">
          <Skeleton className="mb-5 h-12 w-32 sm:h-16 sm:w-40" />

          <div className="space-y-3">
            <Skeleton className="h-3.5 w-full max-w-[420px]" />
            <Skeleton className="h-3.5 w-4/5 max-w-[360px]" />
          </div>
        </div>
      </header>

      {/* Categories */}
      <nav className="no-scrollbar -mx-[5%] flex gap-6 overflow-hidden border-b border-pale px-[5%] sm:mx-0 sm:gap-8 sm:px-0">
        {[80, 95, 75, 105, 85, 90].map((width, i) => (
          <Skeleton
            key={i}
            className="my-4 h-4 shrink-0"
            style={{ width }}
          />
        ))}
      </nav>

      {/* Tags */}
      <div className="no-scrollbar -mx-[5%] mb-6 mt-5 flex items-center gap-2 overflow-hidden px-[5%] sm:mx-0 sm:mb-8 sm:px-0">
        <Skeleton className="h-3 w-14 shrink-0" />

        {[65, 80, 70, 90, 75].map((width, i) => (
          <Skeleton
            key={i}
            className="h-9 shrink-0 rounded-full"
            style={{ width }}
          />
        ))}
      </div>

      {/* Featured Article */}
      <article className="mb-12 grid items-center gap-6 md:grid-cols-[1.15fr_1fr] md:gap-12 lg:mb-16">

        {/* Image */}
        <Skeleton className="aspect-[4/3] w-full rounded-[28px_110px_28px_28px] md:aspect-[5/4] md:rounded-[32px_200px_32px_32px]" />

        {/* Content */}
        <div className="space-y-5">

          <Skeleton className="h-3 w-20" />

          <div className="space-y-3">
            <Skeleton className="h-8 w-full md:h-10" />
            <Skeleton className="h-8 w-4/5 md:h-10" />
          </div>

          <div className="space-y-3">
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-5/6" />
            <Skeleton className="h-3.5 w-3/4" />
          </div>

          <div className="flex gap-5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-24" />
          </div>

          <div className="flex gap-2">
            {[55, 70, 60].map((width, i) => (
              <Skeleton
                key={i}
                className="h-7 rounded-full"
                style={{ width }}
              />
            ))}
          </div>

          <Skeleton className="h-4 w-24" />

        </div>
      </article>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 xs:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">

        {Array.from({ length: 8 }).map((_, i) => (
          <article key={i} className="min-w-0">

            {/* Image */}
            <Skeleton className="aspect-[5/4] w-full rounded-lg" />

            {/* Content */}
            <div className="space-y-3 pt-4">

              <Skeleton className="h-3 w-16" />

              <div className="space-y-2">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-4/5" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6" />
              </div>

              <div className="flex gap-4">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-3 w-20" />
              </div>

              <div className="flex gap-1.5 pt-1">
                <Skeleton className="h-6 w-14 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-12 rounded-full" />
              </div>

            </div>
          </article>
        ))}

      </div>

      {/* Pagination */}
      <div className="mt-14 flex justify-center gap-2">
        {[36, 36, 36, 36, 36].map((size, i) => (
          <Skeleton
            key={i}
            className="size-9 rounded-full"
          />
        ))}
      </div>

    </main>
  );
}