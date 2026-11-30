import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Customers",
    description:
        "Manage registered B2B customers, verification status, categories, and business accounts.",
};

export default function AdminCustomerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
