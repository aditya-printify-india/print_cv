import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Orders",
    description:
        "View, filter, batch into jobs, and manage all customer printing orders.",
};

export default function AdminOrdersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
