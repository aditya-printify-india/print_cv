import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo-data";

export const metadata: Metadata = buildPageMetadata({
    title: "Register - Become a B2B Printing Partner",
    description:
        "Create your Aditya Printify India account. Join 15,000+ printing presses and businesses across India for wholesale printing on business cards, brochures, banners, envelopes, and more.",
    path: "/register",
    keywords: [
        "Aditya Printify register",
        "B2B printing partner India",
        "printing press wholesale account",
    ],
});

export default function RegisterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
