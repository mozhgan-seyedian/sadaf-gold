
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import dayjs from "dayjs";
import jalaliday from "jalaliday";

import Breadcrumbs from "@/components/extra/Breadcrumbs";
import Pagination from "@/components/extra/Pagination";

import {
  fetchBlogs,
  fetchBlogsCategories,
  fetchBlogTags,
} from "../api/blogApi";

dayjs.extend(jalaliday);

const perPage = 10;

export const metadata = {
  title: "بلاگ",
  description: "مقاله‌ها و راهنمای خرید، شناخت و نگهداری از طلا.",
};

function getDate(date) {
  if (!date) return "";
  
  return dayjs(date)
    .calendar("jalali")
    .locale("fa")
    .format("YYYY/MM/DD");
}

function getHref(filters = {}) {
  const params = new URLSearchParams();

  const category = filters.category ?? "";
  const tag = filters.tag ?? "";
  const page = filters.page ?? "";

  if (category) params.set("category", category);
  if (tag) params.set("tag", tag);
  if (page && Number(page) > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();

  return query ? `/blog?${query}` : "/blog";
}

export default async function BlogPage({ searchParams }) {
  const {
    category: rawCategory,
    tag: rawTag,
    page: rawPage,
  } = await searchParams;

  // اعتبارسنجی پارامترها
  const requestedCategory = typeof rawCategory === "string" ? rawCategory : "";

  const requestedTag = typeof rawTag === "string" ? rawTag : "";

  const page = Math.max(1, Number(rawPage) || 1);

  // دریافت دسته‌بندی‌ها و تگ‌ها
  const [categoriesData, tagsData] = await Promise.all([
    fetchBlogsCategories(),
    fetchBlogTags(),
  ]);
  
  const categories = Array.isArray(categoriesData) ? categoriesData : [];

  const tags = Array.isArray(tagsData) ? tagsData : [];

  const activeCategory = requestedCategory;
  const activeTag = requestedTag;

  // دریافت مقالات بر اساس فیلترهای API
  const blogs = await fetchBlogs({
    page,
    perPage,
    category: activeCategory || undefined,
    tag: activeTag || undefined,
  });

  const items = Array.isArray(blogs?.items) ? blogs.items : [];

  const meta = blogs?.meta || {
    page,
    totalPages: 1,
  };

  // مقاله ویژه فقط در صفحه اول و بدون فیلتر
  const featured =
    page === 1 && !activeCategory && !activeTag
      ? items.find((item) => item.isFeatured === true) ?? null
      : null;

  // جلوگیری از نمایش دوباره مقاله ویژه
  const posts = featured
    ? items.filter((item) => item.slug !== featured.slug)
    : items;

  // کلاس‌های فیلتر
  const tabClass = (active) =>
    `inline-flex min-h-12 shrink-0 items-center border-b-2 px-1 text-[13px] transition-colors ${
      active
        ? "border-chocolate text-chocolate"
        : "border-transparent text-muted hover:text-chocolate"
    }`;

  const tagClass = (active) =>
    `inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[12px] transition-colors ${
      active
        ? "border-chocolate bg-chocolate text-cream"
        : "border-chocolate/[.22] text-chocolate hover:bg-pale"
    }`;

  const hasFilter = Boolean(activeCategory || activeTag);

  const activeChips = [
    activeCategory && {
      label:
        categories.find((item) => item.slug === activeCategory)?.name ||
        activeCategory,
      href: getHref({ tag: activeTag }),
    },
    activeTag && {
      label:
        `#${
          tags.find(
            (item) =>
              item.slug === activeTag || item.name === activeTag
          )?.name || activeTag
        }`,
      href: getHref({ category: activeCategory }),
    },
  ].filter(Boolean);

  return (
    <main className="px-[5%] pb-16 sm:px-[6%] sm:pt-1.5">
      <Breadcrumbs
        items={[
          { label: "خانه", href: "/" },
          { label: "بلاگ" },
        ]}
      />

      {/* Header */}
      <header className="mb-6 grid items-end gap-5 sm:mb-8 md:grid-cols-[1fr_minmax(280px,420px)] md:gap-10">
        <div className="max-w-[40em]">
          <h1 className="text-[36px] font-normal leading-[1.35] text-chocolate sm:text-[clamp(44px,4.6vw,68px)]">
            بلاگ
          </h1>

          <p className="mt-3 text-[13px] leading-[2.1] text-muted sm:text-[15px]">
            هر آنچه پیش از خرید طلا باید بدانید؛ از عیار و اجرت تا نگهداری روزمره.
          </p>
        </div>
      </header>

      {/* Categories */}
      <nav aria-label="دسته‌بندی مقاله‌ها" className="no-scrollbar -mx-[5%] flex gap-6 overflow-x-auto border-b border-pale px-[5%] sm:mx-0 sm:gap-8 sm:px-0">
        <Link
          href={getHref({ tag: activeTag })}
          aria-current={!activeCategory ? "page" : undefined}
          className={tabClass(!activeCategory)}
        >
          همه‌ی مقاله‌ها
        </Link>

        {categories.map((item) => (
          <Link
            key={item.id}
            href={getHref({
              category: item.slug,
              tag: activeTag,
            })}
            aria-current={
              activeCategory === item.slug ? "page" : undefined
            }
            className={tabClass(
              activeCategory === item.slug
            )}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="no-scrollbar -mx-[5%] mb-6 mt-5 flex items-center gap-2 overflow-x-auto px-[5%] sm:mx-0 sm:mb-8 sm:flex-wrap sm:px-0">
          <span className="shrink-0 text-[12px] text-muted">
            برچسب‌ها:
          </span>

          {tags.map((item) => {
            const slug = item.slug || item.name;

            return (
              <Link
                key={item.id || slug}
                href={getHref({
                  category: activeCategory,
                  tag: slug,
                })}
                aria-current={
                  activeTag === slug ? "true" : undefined
                }
                className={tagClass(activeTag === slug)}
              >
                #{item.name}
              </Link>
            );
          })}
        </div>
      )}

      {/* Active Filters */}
      {hasFilter && (
        <div className="mb-8 flex flex-wrap items-center gap-2" aria-live="polite">
          {activeChips.map((chip) => (
            <Link
              key={chip.label}
              href={chip.href}
              aria-label={`حذف فیلتر ${chip.label}`}
              className="inline-flex min-h-9 items-center gap-2 rounded-full bg-pale px-3.5 text-[12px] text-chocolate transition-colors hover:bg-pale/70"
            >
              {chip.label}
              <X size={13} aria-hidden="true" />
            </Link>
          ))}

          <Link href="/blog" className="px-2 text-[12px] text-muted underline underline-offset-4 hover:text-chocolate">
            حذف همه
          </Link>
        </div>
      )}

      {/* Featured Article */}
      {featured && (
        <article className="group mb-12 grid items-center gap-6 md:grid-cols-[1.15fr_1fr] md:gap-12 lg:mb-16">
          <Link
            href={`/blog/${featured.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="relative block aspect-[4/3] overflow-hidden bg-pale [border-radius:28px_110px_28px_28px] md:aspect-[5/4] md:[border-radius:32px_200px_32px_32px]"
          >
            <Image
              src={featured.coverImage.url}
              alt={featured.title}
              fill
              priority
              sizes="(min-width:768px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </Link>

          <div>
            <p className="mb-3 text-xs text-accent">{featured.category?.name}</p>

            <h2 className="mb-4 text-[28px] font-normal leading-[1.55] text-chocolate md:text-[clamp(30px,3vw,46px)]">
              <Link href={`/blog/${featured.slug}`}>
                {featured.title}
              </Link>
            </h2>

            <p className="mb-5 max-w-[34em] text-[14px] leading-[2.1] text-muted">{featured.excerpt}</p>

            <p className="mb-5 flex gap-5 text-[12px] text-muted">
              <span>{featured.authorName}</span>
              <span>{getDate(featured.publishedAt)}</span>
            </p>

            {featured.tags?.length > 0 && (
              <ul aria-label="برچسب‌ها" className="mb-6 flex flex-wrap gap-2">
                {featured.tags.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={getHref({
                        tag: item.slug || item.name,
                      })}
                      className="rounded-full bg-surface px-3.5 py-1.5 text-[12px] text-chocolate transition-colors hover:bg-pale"
                    >
                      #{item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <Link href={`/blog/${featured.slug}`} className="inline-block border-b border-chocolate pb-1 text-[13px] text-chocolate transition-colors hover:border-milk hover:text-milk">
              خواندن مقاله
            </Link>
          </div>
        </article>
      )}

      {/* Posts Grid */}
      {posts.length > 0 ? (
        <div className="grid gap-x-6 gap-y-12 grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {posts.map((item, index) => (
            <article key={index} className="group min-w-0" >
              <Link
                href={`/blog/${item.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[5/4] overflow-hidden rounded-lg bg-pale"
              >
                <Image
                  src={item.coverImage.url}
                  alt={item.title}
                  fill
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </Link>

              <div className="pt-4">
                <p className="mb-1.5 text-[11px] text-accent">{item.category?.name}</p>

                <h3 className="mb-2 min-h-14 max-h-14 text-lg font-semibold text-chocolate">
                  <Link
                    href={`/blog/${item.slug}`}
                    className="hover:underline hover:decoration-milk hover:underline-offset-8"
                  >
                    {item.title}
                  </Link>
                </h3>

                <p className="mb-3 line-clamp-2 text-[12px] leading-[2] text-muted">
                  {item.excerpt}
                </p>

                <p className="flex gap-4 text-[11px] text-muted">
                  <span>{item.authorName}</span>
                  <span>{getDate(item.publishedAt)}</span>
                </p>

                {item.tags?.length > 0 && (
                  <ul aria-label="برچسب‌ها" className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <li key={tag.id}>
                        <Link
                          href={getHref({
                            category: activeCategory,
                            tag: tag.slug || tag.name,
                          })}
                          className="rounded-full bg-surface px-3 py-1 text-[11px] text-chocolate transition-colors hover:bg-pale"
                        >
                          #{tag.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-[520px] py-16 text-center">
          <p className="mb-2 text-[20px] text-chocolate">
            مقاله‌ای پیدا نشد
          </p>
          <p className="mb-6 text-[13px] leading-[2] text-muted">
            مقاله‌ای با این دسته‌بندی یا برچسب پیدا نشد.
          </p>
          <Link href="/blog" className="inline-flex min-h-11 items-center rounded-[30px] border border-chocolate/[.22] px-6 text-[12px] text-chocolate hover:bg-pale">
            نمایش همه‌ی مقاله‌ها
          </Link>
        </div>
      )}

      {/* Pagination */}
      {posts.length > 0 && meta.totalPages > 1 && (
        <Pagination
          page={meta.page}
          totalPages={meta.totalPages}
          basePath="/blog"
          query={{
            category: activeCategory,
            tag: activeTag,
          }}
          className="mt-14"
        />
      )}
    </main>
  );
}
