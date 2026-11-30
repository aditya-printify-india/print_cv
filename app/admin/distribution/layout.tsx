import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Distribution",
    description:
        "Track assigned deliveries and mark distributor deliveries as completed.",
};

export default function AdminDistributionLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
