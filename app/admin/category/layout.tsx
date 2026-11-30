import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Product Categories",
    description:
        "Create, edit, and organize printing product categories and subcategories.",
};

export default function AdminCategoryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
