import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Print Jobs",
    description:
        "Create, batch, verify, and manage production printing jobs and job prefixes.",
};

export default function AdminJobLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
