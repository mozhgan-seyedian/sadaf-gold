import Image from 'next/image';
import Link from 'next/link';
import { CATEGORIES, POSTS } from '@/lib/blog';
import { fa } from '@/lib/format';

export const metadata = {
  title: 'مجله صدف',
  description: 'مقاله‌ها و راهنمای خرید، شناخت و نگهداری از طلا.',
};

export default async function BlogPage({ searchParams }) {
  const { category } = await searchParams;
  const active = CATEGORIES.includes(category) ? category : '';
  const list = active ? POSTS.filter((p) => p.category === active) : POSTS;

  // وقتی فیلتر نیست، اولین مقاله به‌صورت بزرگ نمایش داده می‌شود
  const [featured, ...rest] = active ? [null, ...list] : list;

  const chip =
    'inline-flex min-h-10 shrink-0 items-center rounded-[30px] border px-4 text-xs transition-colors';

  return (
    <main className="px-[5%] pb-14 sm:px-[6%] sm:pt-1.5">
      <nav aria-label="مسیر صفحه" className="mb-3 mt-0.5 flex gap-2 text-[10px] text-muted sm:my-1.5 sm:mb-[18px] sm:text-[11px]">
        <Link href="/" className="hover:text-chocolate hover:underline">خانه</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-chocolate">مجله صدف</span>
      </nav>

      <header className="mb-6 text-center sm:mb-8">
        {/* <p className="mb-2 text-[10px] tracking-[.5px] text-chocolate">دانستنی‌های دنیای طلا</p> */}
        <h1 className="text-[28px] font-normal leading-[1.5] text-chocolate sm:text-[clamp(30px,3vw,44px)]">مجله صدف</h1>
        <p className="mt-1 text-xs text-muted sm:text-[13px]">زیبایی در انتخاب آگاهانه</p>
      </header>

      {/* فیلتر دسته‌بندی */}
      <div className="no-scrollbar -mx-[5%] mb-6 flex gap-2 overflow-x-auto px-[5%] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        <Link href="/blog" aria-current={!active ? 'page' : undefined} className={`${chip} ${!active ? 'border-chocolate bg-chocolate text-cream' : 'border-chocolate/[.22] text-chocolate hover:bg-pale'}`}>
          همه
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/blog?category=${encodeURIComponent(c)}`}
            aria-current={active === c ? 'page' : undefined}
            className={`${chip} ${active === c ? 'border-chocolate bg-chocolate text-cream' : 'border-chocolate/[.22] text-chocolate hover:bg-pale'}`}
          >
            {c}
          </Link>
        ))}
      </div>

      {/* مقاله‌ی ویژه */}
      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="group mb-8 grid overflow-hidden rounded-[26px] bg-surface md:grid-cols-2 md:[border-radius:26px_26px_26px_80px]"
        >
          <span className="relative block aspect-[16/10] overflow-hidden bg-pale md:aspect-auto md:min-h-[300px]">
            <Image
              src={`/images/${featured.img}.jpg`}
              alt={featured.title}
              fill
              priority
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </span>
          <span className="flex flex-col justify-center gap-2 p-6 sm:p-10">
            <span className="w-max rounded-[20px] bg-pale px-3 py-1 text-[10px] text-chocolate">{featured.category}</span>
            <h2 className="text-[22px] font-normal leading-[1.6] text-chocolate sm:text-[28px]">{featured.title}</h2>
            <p className="text-[13px] leading-loose text-muted">{featured.excerpt}</p>
            <span className="mt-1 text-[11px] text-muted">{featured.date} · {fa(featured.readTime)} دقیقه مطالعه</span>
            <span className="mt-2 text-xs text-chocolate">ادامه مطلب ←</span>
          </span>
        </Link>
      )}

      {/* بقیه‌ی مقاله‌ها */}
      {rest.length > 0 ? (
        <div className="grid gap-x-4 gap-y-8 xs:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {rest.map((p) => (
            <article key={p.slug} className="group min-w-0">
              <Link href={`/blog/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-[20px] bg-pale">
                <Image
                  src={`/images/${p.img}.jpg`}
                  alt={p.title}
                  fill
                  sizes="(min-width:1000px) 33vw, (min-width:500px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </Link>
              <div className="px-1 pt-3">
                <p className="mb-1 text-[10px] text-muted">{p.category} · {fa(p.readTime)} دقیقه</p>
                <h3 className="mb-1.5 text-base font-normal leading-[1.7] text-chocolate">
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="mb-2 text-xs leading-[1.9] text-muted">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="text-[11px] text-chocolate hover:underline">ادامه مطلب ←</Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        !featured && <p className="rounded-[30px] bg-surface px-5 py-14 text-center text-sm text-muted">مقاله‌ای در این دسته نیست.</p>
      )}
    </main>
  );
}
