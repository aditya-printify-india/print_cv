import type { Metadata } from "next";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    return {
        title: `Customer Wallet #${id}`,
        description: `Manage wallet balance, credits, debits, and transactions for customer #${id}.`,
    };
}

export default function AdminCustomerWalletLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
