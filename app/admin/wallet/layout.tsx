import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Wallet Management",
    description:
        "Manage customer wallet balances, credits, debits, and transaction ledgers.",
};

export default function AdminWalletLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
