
import { apiUrl } from "@/lib/config";
import { cache } from 'react';

async function fetchApi(endpoint, options = {}) {
  try {
    const response = await fetch(apiUrl(endpoint), options);

    if (response.status === 404 || response.status === 204) {
      return null;
    }

    if (!response.ok) {
      console.error(
        `Blog API failed: ${endpoint}`,
        response.status,
        await response.text()
      );

      return null;
    }

    return await response.json();
  } catch (error) {
      console.error(`Blog API error: ${endpoint}`, error);
    return null;
  }
}

export async function fetchBlogsCategories() {
  return fetchApi("public/blog/categories", {
    method: "GET",
    cache: "force-cache",
    next: {
      tags: ["blog-categories"],
    },
  });
}

export async function fetchBlogTags() {
  return fetchApi("public/blog/tags", {
    method: "GET",
    cache: "force-cache",
    next: {
      tags: ["blog-tags"],
    },
  });
}

export async function fetchBlogs({
  page = 1,
  perPage,
  category,
  tag,
} = {}) {
  const params = new URLSearchParams();

  params.set("page", String(page));
  params.set("pageSize", String(perPage));

  if (category?.trim()) {
    params.set("category", category.trim());
  }

  if (tag?.trim()) {
    params.set("tag", tag.trim());
  }

  return fetchApi(`public/blog/posts?${params.toString()}`, {
    method: "GET",
    cache: "force-cache",
    next: {
      tags: ["blogs"],
    },
  });
}

export const fetchBlogDetails = cache(async(slug) => {
  return fetchApi(
    `public/blog/posts/${encodeURIComponent(decodeURIComponent(slug))}`,
    {
      method: "GET",
      cache: "force-cache",
      next: {
        tags: ["blog-details"],
      },
    }
  );
})
