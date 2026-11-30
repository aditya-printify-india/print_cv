import React from "react";
import { ProductCategories } from "@/components/category/list";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";
import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { BASE_URL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo-data";

async function getParentCategory(parentCategoryId: number) {
    try {
        return await Prisma?.productCategory.findUnique({
            where: { id: parentCategoryId },
            select: {
                id: true,
                name: true,
                description: true,
                imageUrl: true,
            },
        });
    } catch (error) {
        console.log("Database not available during metadata fetch", error);
        return null;
    }
}

async function getCategories(parentCategoryId: string | undefined) {
    try {
        return await Prisma?.productCategory.findMany({
            where: {
                parentCategoryId: Number(parentCategoryId) ?? null,
            },
            include: {
                _count: { select: { subCategories: true } },
                parentCategory: true,
            },
            orderBy: {
                id: "asc",
            },
        });
    } catch (error) {
        console.log("Database not available during build", error);
        return [];
    }
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ parentCategoryId: string }>;
}): Promise<Metadata> {
    const { parentCategoryId } = await params;
    const parsedId = parseInt(parentCategoryId, 10);

    if (isNaN(parsedId)) {
        return buildPageMetadata({
            title: "Category Not Found",
            description: "The requested printing category could not be found.",
            path: `/categories/${parentCategoryId}`,
            noIndex: true,
        });
    }

    const parent = await unstable_cache(
        async () => await getParentCategory(parsedId),
        ["parent_category_meta", parentCategoryId],
        {
            revalidate: 60 * 60 * 5,
            tags: ["sub_categories", "categories"],
        },
    )();

    if (!parent) {
        return buildPageMetadata({
            title: "Printing Category",
            description:
                "Explore specialized printing subcategories and wholesale B2B printing solutions from Aditya Printify India.",
            path: `/categories/${parentCategoryId}`,
            noIndex: true,
        });
    }

    const description =
        parent.description?.trim() ||
        `Explore ${parent.name} printing solutions and subcategories from Aditya Printify India. High-quality B2B printing with fast pan-India delivery.`;

    return buildPageMetadata({
        title: `${parent.name} - Printing Solutions & Subcategories`,
        description,
        path: `/categories/${parentCategoryId}`,
        keywords: [
            parent.name,
            `${parent.name} printing`,
            `${parent.name} India`,
            "B2B printing services",
            "Aditya Printify India",
        ],
    });
}

export default async function ProductCategoryPage({
    params,
}: {
    params: Promise<{ parentCategoryId: string }>;
}) {
    const { parentCategoryId } = await params;
    const parsedId = parseInt(parentCategoryId, 10);

    if (!parentCategoryId || isNaN(parsedId)) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6">
                <div className="bg-white p-6 rounded-full shadow-lg">
                    <ShoppingBag className="w-16 h-16 text-gray-400" />
                </div>
                <h1 className="text-2xl font-semibold text-gray-800 mt-6">
                    Invalid Category
                </h1>
                <p className="text-gray-600 mt-2 max-w-md">
                    The category you are trying to access does not exist. Please
                    check the URL or return to the categories page.
                </p>
                <Link
                    href={"/categories"}
                    className="mt-6 bg-dominant-color-2 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-all"
                >
                    Back to Categories
                </Link>
            </div>
        );
    }

    const categories = await unstable_cache(
        async () => await getCategories(parentCategoryId),
        ["sub_categories", parentCategoryId],
        {
            revalidate: 60 * 60 * 5, // 5 hours
            tags: ["sub_categories"],
        },
    )();

    const sortedCategories = categories.sort((a, b) => {
        if (a.isAvailable !== b.isAvailable) {
            return a.isAvailable ? -1 : 1;
        }
        return a.id - b.id;
    });

    if (!sortedCategories || sortedCategories?.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6">
                <div className="bg-white p-6 rounded-full shadow-lg">
                    <ShoppingBag className="w-16 h-16 text-gray-400" />
                </div>

                <h1 className="text-2xl font-semibold text-gray-800 mt-6">
                    No Product Categories Found
                </h1>
                <p className="text-gray-600 mt-2 max-w-md">
                    It looks like there are no categories available at the
                    moment. Please check back later or explore other sections of
                    our store.
                </p>

                <Link
                    href={"/"}
                    className="mt-6 bg-dominant-color-2 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-all"
                >
                    Back to Home
                </Link>
            </div>
        );
    }

    const parentName =
        sortedCategories[0]?.parentCategory?.name || "Category Solutions";

    return (
        <div className="mx-auto px-[5vw] container space-y-7">
            <BreadcrumbJsonLd
                items={[
                    { name: "Home", url: BASE_URL },
                    {
                        name: "Product Categories",
                        url: `${BASE_URL}/categories`,
                    },
                    {
                        name: parentName,
                        url: `${BASE_URL}/categories/${parentCategoryId}`,
                    },
                ]}
            />
            <ProductCategories categories={sortedCategories} />
        </div>
    );
}
