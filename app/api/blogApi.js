
import { apiUrl } from "@/lib/config";

async function fetchBlogs() {
  try {
    const response = await fetch(apiUrl("public/blog/posts"), {
      method: "GET",
      cache: 'force-cache',
      next: {
        tags: ['blog'],
      },
    });

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error(
      'Error fetching about:',
      error
    );

    return null;
  }
}

async function fetchBlogDetails(slug) {
    const response = await fetch(apiUrl(`public/blog/posts/${slug}`), {
        method: "GET",
    });

  const data = await response.json();

  console.log(data);
}

async function fetchBlogCategories() {
    const response = await fetch(apiUrl("public/blog/categories"), {
      method: "GET",
    });

  const data = await response.json();

  console.log(data);
}
