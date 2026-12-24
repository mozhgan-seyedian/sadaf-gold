import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CopyLinkButton } from '@/components/blog/ArticleTools';
import BlogSearch from '@/components/blog/BlogSearch';
import { blogHref } from '@/lib/blogUrl';
import Breadcrumbs from '@/components/extra/Breadcrumbs';
import { fetchBlogDetails } from '@/app/api/blogApi';
import { UserRound } from 'lucide-react';
import jalaliday from "jalaliday";
import dayjs from "dayjs";
dayjs.extend(jalaliday);

export async function generateMetadata({ params }) {
  const { slug } = await params;

  let post = null;

  try {
    post = await fetchBlogDetails(slug);
  } catch (error) {
    console.error("Fetch metadata error:", error);
  }

  if (!post) {
    return {
      title: 'مقاله یافت نشد',
    };
  }

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;

  const post = await fetchBlogDetails(slug);

  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogDetails",
    headline: post.title,
    description: post.seo?.metaDescription || post.excerpt,
    image: post.coverImage?.url,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "صدف",
    },
  };

  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Breadcrumbs items={[{ label: 'خانه', href: '/' }, { label: 'بلاگ', href: '/blog' }, {label: post.title}]} />

      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <article id="article-body" className="min-w-0">
          <div className="relative overflow-hidden [border-radius:24px_70px_24px_24px] sm:mb-8 sm:aspect-auto sm:h-[240px] sm:[border-radius:28px_100px_28px_28px] lg:h-[25rem] mb-7">
            <Image
              src={post.coverImage.url}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          <header className="mb-8">
            <Link
              href={`/blog?category=${encodeURIComponent(post.category.slug)}`}
              className="mb-3 inline-block text-xs text-accent hover:underline hover:underline-offset-8"
            >
              {post.category.name}
            </Link>
            <h1 className="mb-4 text-[28px] font-normal leading-[1.6] text-chocolate sm:text-[clamp(32px,3.2vw,46px)] sm:leading-[1.5]">
              {post.title}
            </h1>
            <p className="mb-6 text-[14px] leading-[2.1] text-muted sm:text-[16px]">{post.excerpt}</p>
            <div
              className="article-content"
              dangerouslySetInnerHTML={{
                __html: post.contentHtml || "",
              }}
            />
            
            <div className="flex items-center gap-3 mt-8">
              <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-chocolate text-sm text-cream">
                <UserRound size={25} strokeWidth={1.5}/>
              </span>
              
              <div className="text-[12px] leading-[1.9]">
                <strong className="block font-normal text-chocolate">{ post.authorName }</strong>
                <span className="flex gap-4 text-muted">
                  <span>
                    {
                      dayjs(post.publishedAt)
                        .calendar("jalali")
                        .locale("fa")
                        .format("YYYY/MM/DD")
                    }
                  </span>
                </span>
              </div>
            </div>
          </header>

          <div className="max-w-full">
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-pale pt-6">
              {post.tags?.length > 0 ? (
                <ul aria-label="برچسب‌های مقاله" className="flex flex-wrap items-center gap-2">
                  <li className="text-[12px] text-muted">برچسب‌ها:</li>
                  {post.tags.map((item) => (
                    <li key={item.id}>
                      <Link href={blogHref({ tag: item.slug })} className="inline-flex min-h-9 items-center rounded-full border border-chocolate/[.22] px-3.5 text-[12px] text-chocolate transition-colors hover:bg-pale">
                        #{item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[12px] leading-[2] text-muted">این مقاله را برای کسی که طلا می‌خرد بفرستید.</p>
              )}
              <CopyLinkButton />
            </div>
          </div>
        </article>

        {/* مقاله‌های مرتبط: در دسکتاپ سمت چپ و چسبان، در موبایل زیر مقاله */}
        {/* <aside aria-labelledby="related-posts" className="grid gap-5 lg:sticky lg:top-6">
          <BlogSearch />
          <div className="rounded-[26px] bg-surface p-5 sm:[border-radius:26px_26px_26px_70px]">
            <h2 id="related-posts" className="mb-2 text-[18px] font-normal text-chocolate">مقاله‌های مرتبط</h2>
            <ul className="divide-y divide-chocolate/[.12]">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group flex items-center gap-4 py-4">
                    <span className="relative size-[76px] shrink-0 overflow-hidden rounded-2xl bg-pale">
                      <Image
                        src={`/images/${p.img}.jpg`}
                        alt=""
                        fill
                        sizes="76px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] text-accent">{p.category}</span>
                      <span className="block text-[14px] leading-[1.8] text-chocolate group-hover:underline group-hover:decoration-milk group-hover:underline-offset-8">
                        {p.title}
                      </span>
                      <span className="block text-[11px] text-muted">{p.date}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blog" className="mt-1 inline-block border-b border-chocolate pb-0.5 text-[12px] text-chocolate hover:border-milk hover:text-milk">
              همه مقاله‌ها
            </Link>
          </div>
        </aside> */}
      </div>

      {/* محصولات پیشنهادی */}
      {/* <section aria-labelledby="blog-products" className="mt-16 rounded-[32px] bg-surface px-5 py-8 sm:px-10 sm:py-12 sm:[border-radius:32px_32px_32px_100px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="blog-products" className="text-[22px] font-normal leading-[1.6] text-chocolate sm:text-[28px]">طلاهایی که پیشنهاد می‌کنیم</h2>
          <Link href="/products" className="border-b border-chocolate pb-0.5 text-[12px] text-chocolate hover:border-milk hover:text-milk">
            همه محصولات
          </Link>
        </div>
        <div className="grid gap-4 xs:grid-cols-3 sm:gap-6">
          {picks.map((p) => (
            <Link key={p.id} href={`/product/${p.id}`} className="group flex items-center gap-3 xs:block">
              <span className="relative block size-20 shrink-0 overflow-hidden rounded-2xl bg-pale xs:mb-3 xs:aspect-square xs:size-auto">
                <Image src={`/images/${p.img}.jpg`} alt="" fill sizes="(min-width:500px) 30vw, 80px" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
              </span>
              <span className="block min-w-0">
                <span className="block truncate text-[14px] text-chocolate">{p.n}</span>
                <span className="mt-0.5 block text-[12px] text-muted">{fa(p.p)} تومان</span>
              </span>
            </Link>
          ))}
        </div>
      </section> */}
    </main>
  );
}