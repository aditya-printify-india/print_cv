import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "My Orders",
    description:
        "Track, filter, and manage all your printing orders with Aditya Printify India.",
};

export default function CustomerOrdersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
