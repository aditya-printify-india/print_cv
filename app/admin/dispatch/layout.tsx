import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Dispatch",
    description:
        "Manage order dispatches, delivery channels, distributors, and shipping labels.",
};

export default function AdminDispatchLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
