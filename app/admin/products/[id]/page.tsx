import type { Metadata } from "next";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    return {
        title: `Product #${id}`,
        description: `View details and configuration for printing product #${id}.`,
    };
}

export default async function ViewProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return <div>View Product Page - {id}</div>;
}
