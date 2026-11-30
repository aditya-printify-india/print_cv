import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Create Product",
    description:
        "Add a new printing product with attributes, variants, pricing tiers, and upload requirements.",
};

export default function AdminCreateProductLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
