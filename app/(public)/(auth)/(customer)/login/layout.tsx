import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-data";

export const metadata: Metadata = buildPageMetadata({
    title: "Customer Login - B2B Printing Portal",
    description:
        "Sign in to your Aditya Printify India B2B customer account to place printing orders, upload print files, track jobs, and manage your wallet.",
    path: "/login",
});

export default function LoginLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
