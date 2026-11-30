import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Customer Categories",
    description:
        "Configure customer discount tiers, levels, and city-based pricing rules.",
};

export default function AdminCustomerCategoryLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
