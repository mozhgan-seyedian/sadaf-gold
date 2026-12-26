import { apiUrl } from "@/lib/config";

export async function fetchSiteInfo() {
    try {
        const response = await fetch(apiUrl("public/site"), {
            method: "GET",
            cache: "force-cache",
            next: {
                tags: ["site-info"],
            },
        });

        if (!response.ok) {
            if (response.status === 404 || response.status === 204) {
                return null;
            }

            console.error("Site info error:", response.status);
            return null;
        }

        return await response.json();

    } catch (error) {
        console.error("Error fetching site info:", error);
        return null;
    }
}