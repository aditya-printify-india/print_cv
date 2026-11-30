import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import QueryProvider from "@/provider/query.provider";
import AuthProvider from "@/provider/auth.provider";
import { BASE_URL, COMPANY_DATA } from "@/lib/constants";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import {
    GoogleAnalyticsScripts,
    GoogleTagManagerNoScript,
} from "@/components/seo/google-analytics";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL(BASE_URL),
    title: {
        default:
            "Aditya Printify India - Professional B2B Printing Services | Business Cards, Brochures, Banners",
        template: "%s | Aditya Printify India",
    },
    description:
        "India's trusted B2B printing services platform. Order business cards, brochures, flyers, banners, envelopes, letterheads, and more with premium quality and fast delivery across India. 15,000+ happy customers.",
    keywords: [
        "printing services India",
        "B2B printing",
        "business cards printing",
        "brochure printing",
        "flyer printing",
        "banner printing",
        "letterhead printing",
        "envelope printing",
        "visiting card printing",
        "offset printing",
        "digital printing",
        "bulk printing India",
        "online printing services",
        "commercial printing Delhi",
        "Aditya Printify",
        "printing press India",
        "custom printing",
        "corporate printing solutions",
        "large format printing",
        "promotional printing",
        "printvc",
        "printvc.com",
    ],
    authors: [{ name: COMPANY_DATA.name }],
    creator: COMPANY_DATA.name,
    publisher: COMPANY_DATA.name,
    formatDetection: {
        email: true,
        address: true,
        telephone: true,
    },
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: BASE_URL,
        siteName: COMPANY_DATA.shortName,
        title: "Aditya Printify India - Professional B2B Printing Services",
        description:
            "India's trusted B2B printing services platform. Business cards, brochures, flyers, banners, and more with premium quality. 1.5M+ prints delivered, 15,000+ happy customers.",
        images: [
            {
                url: "/opengraph-image",
                width: 1200,
                height: 630,
                alt: "Aditya Printify India - Professional B2B Printing Services",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Aditya Printify India - Professional B2B Printing Services",
        description:
            "India's trusted B2B printing platform. Business cards, brochures, banners & more. 1.5M+ prints delivered. Order now!",
        images: ["/twitter-image"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    verification: {
        // TODO: Add verification codes when registering Search Console / Bing Webmaster
        // google: "your-google-verification-code",
    },
    category: "Printing Services",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased w-full`}
                suppressHydrationWarning
            >
                <GoogleTagManagerNoScript />
                <GoogleAnalyticsScripts />
                <OrganizationJsonLd />
                <AuthProvider>
                    <QueryProvider>
                        <div className="min-h-screen bg-background">
                            {children}
                        </div>
                        <Toaster />
                    </QueryProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
