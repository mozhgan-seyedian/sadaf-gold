import { apiUrl } from "@/lib/config";

async function fetchApi(endpoint, options = {}) {
  try {
    const response = await fetch(apiUrl(endpoint), options);

    if (response.status === 404 || response.status === 204) {
      return null;
    }

    if (!response.ok) {
      console.error(
        `Page API failed: ${endpoint}`,
        response.status,
        await response.text()
      );

      return null;
    }

    return await response.json();
  } catch (error) {
      console.error(`Page API error: ${endpoint}`, error);
    return null;
  }
}

export async function fetchTerms() {
  return fetchApi("public/pages/terms-and-contditions", {
    method: "GET",
    cache: "force-cache",
    next: {
      tags: ["terms-conditions"],
    },
  });
}

export async function fetchShoppingGuide() {
  return fetchApi("public/pages/shopping-guide", {
    method: "GET",
    cache: "force-cache",
    next: {
      tags: ["shopping-guide"],
    },
  });
}