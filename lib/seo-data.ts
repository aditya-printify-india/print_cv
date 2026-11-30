import type { Metadata } from "next";
import { BASE_URL, COMPANY_DATA } from "@/lib/constants";

interface PageMetadataInput {
    title: string;
    description: string;
    path: string;
    keywords?: string[];
    noIndex?: boolean;
    ogImage?: string;
}

/**
 * Builds consistent Next.js Metadata across all public routes with
 * canonical URL, Open Graph, Twitter Card, and optional noindex directives.
 */
export function buildPageMetadata({
    title,
    description,
    path,
    keywords,
    noIndex = false,
    ogImage = "/opengraph-image",
}: PageMetadataInput): Metadata {
    const normalizedPath = path === "/" ? "" : path;
    const url = `${BASE_URL}${normalizedPath}`;

    return {
        title,
        description,
        ...(keywords ? { keywords } : {}),
        alternates: {
            canonical: path,
        },
        openGraph: {
            type: "website",
            locale: "en_IN",
            url,
            siteName: COMPANY_DATA.shortName,
            title,
            description,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: `${title} - ${COMPANY_DATA.shortName}`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [
                ogImage === "/opengraph-image" ? "/twitter-image" : ogImage,
            ],
        },
        ...(noIndex
            ? {
                  robots: {
                      index: false,
                      follow: false,
                      googleBot: {
                          index: false,
                          follow: false,
                      },
                  },
              }
            : {}),
    };
}

export const HOME_FAQS = [
    {
        question: "What printing services do you offer?",
        answer: "We offer a comprehensive range of printing services including business cards, brochures, flyers, posters, banners, custom stationery, packaging materials, large format printing, promotional items, and more. Our services cater to businesses of all sizes and individual needs.",
    },
    {
        question: "How long will my order take to complete?",
        answer: "Turnaround times vary depending on the complexity and size of your order. Standard jobs typically take 3-5 business days from approval of your design to shipping. Rush services are available for an additional fee, with some projects eligible for same-day or next-day production.",
    },
    {
        question: "What file formats do you accept for printing?",
        answer: "We accept a variety of file formats including PDF, AI, PSD, JPG, PNG, and TIFF. For best results, we recommend high-resolution PDFs with fonts embedded and all images converted to CMYK color mode. Our design team can also help convert your files if needed.",
    },
    {
        question: "Do you offer design services?",
        answer: "Yes! Our in-house design team can help create or refine your artwork to ensure it looks perfect when printed. We offer everything from minor adjustments to complete design services. Just let us know what you need when placing your order.",
    },
    {
        question: "What is your minimum order quantity?",
        answer: "Minimum order quantities vary by product. Business cards typically start at 1000 pieces, while flyers and brochures may start at 1000-2000 pieces. For specialty items, minimums may be higher. We also offer small batch printing for certain products to accommodate smaller needs.",
    },
    {
        question: "Do you offer samples before placing a bulk order?",
        answer: "Yes, we offer sample packs of our paper stocks and finish options, as well as the option to order a physical proof of your specific project before committing to a larger quantity. There may be a small fee for custom proofs, which is credited toward your final order.",
    },
];

export const ABOUT_SERVICE_CATEGORIES = [
    {
        name: "Business Essentials",
        description:
            "Professional business cards, letterheads, envelopes, and corporate stationery",
        icon: "M2 7h20v14a2 2 0 01-2 2H4a2 2 0 01-2-2V7zm14 14V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16",
        color: "from-blue-500 to-cyan-500",
        url: `${BASE_URL}/categories`,
    },
    {
        name: "Marketing Materials",
        description:
            "Eye-catching brochures, flyers, postcards, and promotional items",
        icon: "M3 9h18v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9zm0 0l2.45-4.9A2 2 0 017.24 3h9.52a2 2 0 011.8 1.1L21 9zM12 3v6",
        color: "from-purple-500 to-pink-500",
        url: `${BASE_URL}/categories`,
    },
    {
        name: "Publications",
        description:
            "High-quality books, magazines, catalogs, and custom publishing solutions",
        icon: "M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z",
        color: "from-amber-500 to-orange-500",
        url: `${BASE_URL}/categories`,
    },
    {
        name: "Personalized Gifts",
        description:
            "Custom photo gifts, calendars, greeting cards, and personalized merchandise",
        icon: "M20 12v10H4V12M2 7h20v5M12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z",
        color: "from-emerald-500 to-teal-500",
        url: `${BASE_URL}/categories`,
    },
    {
        name: "Large Format",
        description:
            "Banners, posters, signage, trade show displays, and architectural prints",
        icon: "M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zM8 2v16M16 6v16",
        color: "from-red-500 to-rose-500",
        url: `${BASE_URL}/categories`,
    },
    {
        name: "Custom Apparel",
        description:
            "Branded t-shirts, hoodies, caps, workwear, and promotional clothing",
        icon: "M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.47a1 1 0 00.99.84H6v10a2 2 0 002 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.47a2 2 0 00-1.34-2.23z",
        color: "from-indigo-500 to-violet-500",
        url: `${BASE_URL}/categories`,
    },
];

export const ABOUT_DETAILED_SERVICES = [
    {
        key: "commercial",
        title: "Commercial Printing",
        description:
            "High-quality printing services for businesses including brochures, catalogs, flyers, and more.",
        href: "/categories",
        color: "bg-primary/10",
    },
    {
        key: "corporate",
        title: "Corporate Identity",
        description:
            "Business cards, letterheads, envelopes, and other essentials to establish your brand identity.",
        href: "/categories",
        color: "bg-cyan-500/10",
    },
    {
        key: "design",
        title: "Design Services",
        description:
            "Professional graphic design services to create stunning visuals for your print materials.",
        href: "/free_design",
        color: "bg-purple-500/10",
    },
    {
        key: "events",
        title: "Event Materials",
        description:
            "Banners, posters, tickets, and promotional items for trade shows, conferences, and events.",
        href: "/categories",
        color: "bg-amber-500/10",
    },
    {
        key: "large-format",
        title: "Large Format",
        description:
            "Attention-grabbing banners, signs, posters, and display graphics in various sizes.",
        href: "/categories",
        color: "bg-emerald-500/10",
    },
    {
        key: "premium-finishes",
        title: "Premium Finishes",
        description:
            "Elevate your prints with foil stamping, embossing, spot UV, and other premium finishing options.",
        href: "/categories",
        color: "bg-rose-500/10",
    },
];

export const ABOUT_ALL_SERVICES_FOR_SCHEMA = [
    ...ABOUT_DETAILED_SERVICES.map((s) => ({
        name: s.title,
        description: s.description,
        url: `${BASE_URL}${s.href}`,
    })),
    ...ABOUT_SERVICE_CATEGORIES.map((c) => ({
        name: c.name,
        description: c.description,
        url: c.url,
    })),
];
