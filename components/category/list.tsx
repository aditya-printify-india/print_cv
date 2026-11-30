"use client";

import React from "react";
import { CategoryCard } from "./card";
import Header from "./header";
import { productCategoryType } from "@/types/types";

function getCategoryHref(category: productCategoryType): string {
    if (category?._count?.subCategories > 0) {
        return `/categories/${category.id}`;
    }
    if (category?.isList) {
        return `/customer/products/list/${category.id}`;
    }
    return `/customer/products?categoryId=${category.id}`;
}

export const ProductCategories = ({
    categories,
}: {
    categories: productCategoryType[];
}) => {
    return (
        <div className="flex flex-col space-y-12">
            <Header category={categories[0]} />

            <div className="grid grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
                {categories.map((category) => (
                    <CategoryCard
                        key={category.id}
                        category={category}
                        href={getCategoryHref(category)}
                    />
                ))}
            </div>
        </div>
    );
};
