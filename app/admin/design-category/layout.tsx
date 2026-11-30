import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Design Categories",
    description:
        "Manage free print-ready design template categories and subcategories.",
};

export default function AdminDesignCategoryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
