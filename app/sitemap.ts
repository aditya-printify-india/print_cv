import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

// export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();

    // Public indexable static pages
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: now,
            changeFrequency: "daily",
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/categories`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/free_design`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/gsm_calculator`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/register`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${BASE_URL}/login`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.4,
        },
        {
            url: `${BASE_URL}/terms_and_conditions`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];

    // Dynamic public category pages that actually have subcategories
    // (Categories without subcategories route to /customer/products which requires login)
    let categoryPages: MetadataRoute.Sitemap = [];
    try {
        const { Prisma } = await import("@/lib/prisma");
        const categoriesWithSubcategories =
            await Prisma.productCategory.findMany({
                where: {
                    isAvailable: true,
                    subCategories: {
                        some: {},
                    },
                },
                select: { id: true, updatedAt: true },
            });

        categoryPages = categoriesWithSubcategories.map((category) => ({
            url: `${BASE_URL}/categories/${category.id}`,
            lastModified: category.updatedAt,
            changeFrequency: "weekly" as const,
            priority: 0.7,
        }));
    } catch (error) {
        console.log("Database not available for sitemap generation", error);
    }

    return [...staticPages, ...categoryPages];
}
