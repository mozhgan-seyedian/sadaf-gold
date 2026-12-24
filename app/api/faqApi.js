import { apiUrl } from "@/lib/config";

export async function fetchFaqItems() {
    try {
        const response = await fetch(apiUrl("public/faq/items"), {
            method: "GET",
            cache: 'force-cache',
            next: {
                tags: ['faq'],
            },
        });

        if (response.status === 404 || response.status === 204) {
            return null;
        }

        if (!response.ok) {
            console.error(
                'Faq items failed:', 
                response.status, 
                await response.text()
            );

            return null;
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(
            'Error fetching faq items:',
            error
        );

        return null;
    }
}