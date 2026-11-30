import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Design Items",
    description:
        "Upload, edit, and manage downloadable CDR design templates across categories.",
};

export default function AdminDesignItemsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
