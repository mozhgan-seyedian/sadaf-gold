import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, POSTS } from '@/lib/blog';
import { fa } from '@/lib/format';

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : { title: 'مقاله' };
}

// نمایش بلوک‌های محتوا
function Block({ b }) {
  switch (b.type) {
    case 'h2':
      return <h2 className="mb-3 mt-9 text-[20px] font-normal leading-[1.7] text-chocolate sm:text-[24px]">{b.text}</h2>;
    case 'ul':
      return (
        <ul className="mb-5 grid gap-2.5">
          {b.items.map((it) => (
            <li key={it} className="flex gap-3 text-[14px] leading-[2] text-ink sm:text-[15px]">
              <span aria-hidden="true" className="mt-[13px] size-1.5 shrink-0 rounded-full bg-milk" />
              {it}
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote className="my-7 rounded-2xl border-r-4 border-milk bg-surface px-5 py-4 text-[15px] leading-[2] text-chocolate">
          {b.text}
        </blockquote>
      );
    default:
      return <p className="mb-5 text-[14px] leading-[2.1] text-ink sm:text-[15px]">{b.text}</p>;
  }
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => (b.category === post.category) - (a.category === post.category))
    .slice(0, 3);

  return (
    <main className="px-[5%] pb-14 sm:px-[6%] sm:pt-1.5">
      <nav aria-label="مسیر صفحه" className="no-scrollbar mb-3 mt-0.5 flex gap-2 overflow-x-auto whitespace-nowrap text-[10px] text-muted sm:my-1.5 sm:mb-[18px] sm:text-[11px]">
        <Link href="/" className="hover:text-chocolate hover:underline">خانه</Link>
        <span aria-hidden="true">/</span>
        <Link href="/blog" className="hover:text-chocolate hover:underline">مجله صدف</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-chocolate">{post.title}</span>
      </nav>

      <article className="mx-auto max-w-[760px]">
        <header className="mb-6 text-center sm:mb-8">
          <h1 className="my-3 text-[26px] font-normal leading-[1.6] text-chocolate sm:text-[clamp(30px,3vw,40px)]">{post.title}</h1>
          <p className="mb-3 text-[13px] leading-loose text-muted">{post.excerpt}</p>
          <p className="text-[11px] text-muted">{post.date} · {fa(post.readTime)} دقیقه مطالعه</p>
        </header>

        <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-[26px] bg-pale sm:[border-radius:26px_26px_26px_80px]">
          <Image src={`/images/${post.img}.jpg`} alt={post.title} fill priority sizes="(min-width:800px) 760px, 100vw" className="object-cover" />
        </div>

        <div>
          {post.content.map((b, idx) => (
            <Block key={idx} b={b} />
          ))}
        </div>

        {/* دعوت به خرید */}
        <div className="mt-10 rounded-[26px] bg-chocolate px-6 py-8 text-center text-cream">
          <h2 className="mb-1.5 text-lg font-normal">طلای دلخواهت را پیدا کن</h2>
          <p className="mb-4 text-xs text-pale">مجموعه‌ی کامل جواهری صدف را ببینید.</p>
          <Link href="/products" className="inline-flex min-h-12 items-center justify-center rounded-[40px] bg-cream px-7 text-[13px] text-chocolate transition-colors hover:bg-pale">
            مشاهده محصولات
          </Link>
        </div>
      </article>

      {/* مقاله‌های مرتبط */}
      <section aria-labelledby="related-posts" className="mt-14">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 id="related-posts" className="text-[22px] font-normal text-chocolate sm:text-[26px]">مقالات مرتبط</h2>
          <Link href="/blog" className="rounded-[30px] border border-chocolate/[.22] px-4 py-2 text-[11px] transition-colors hover:bg-pale">همه مقاله‌ها ←</Link>
        </div>
        <div className="grid gap-x-4 gap-y-8 xs:grid-cols-2 lg:grid-cols-5 lg:gap-x-6">
          {related.map((p) => (
            <article key={p.slug} className="group min-w-0">
              <Link href={`/blog/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-[20px] bg-pale">
                <Image src={`/images/${p.img}.jpg`} alt={p.title} fill sizes="(min-width:1000px) 33vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </Link>
              <h3 className="px-1 pt-3 text-sm font-normal leading-[1.8] text-chocolate">
                <Link href={`/blog/${p.slug}`}>{p.title}</Link>
              </h3>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
