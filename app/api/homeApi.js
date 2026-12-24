
import { apiUrl } from "@/lib/config";

async function fetchApi(endpoint, options = {}) {
  try {
    const response = await fetch(apiUrl(endpoint), options);

    if (response.status === 404 || response.status === 204) {
      return null;
    }

    if (!response.ok) {
      console.error(
        `Home API failed: ${endpoint}`,
        response.status,
        await response.text()
      );

      return null;
    }

    return await response.json();
  } catch (error) {
        console.error(`Home API error: ${endpoint}`, error);
    return null;
  }
}

export async function fetchBanners({group}) {
  const params = new URLSearchParams();
  params.set("group", String(group));
  
  return fetchApi(`public/banners?${params.toString()}`, {
    method: "GET",
    // cache: "no-store",
    cache: "force-cache",
    next: {
      tags: ["banners"],
    },
  });
}