import { apiUrl } from "@/lib/config";

export async function fetchCategories() {
    try {
        const response = await fetch(apiUrl("public/categories"), {
            method: "GET",
            cache: 'force-cache',
            next: {
                tags: ['categories'],
            },
        });

        if (response.status === 404 || response.status === 204) {
            return null;
        }

        if (!response.ok) {
            console.error(
                'Categories items failed:', 
                response.status, 
                await response.text()
            );

            return null;
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(
            'Error fetching categories items:',
            error
        );

        return [];
    }
}