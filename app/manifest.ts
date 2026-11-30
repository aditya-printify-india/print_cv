import type { MetadataRoute } from "next";
import { COMPANY_DATA } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
    return {
        id: "/",
        name: `${COMPANY_DATA.shortName} - Professional B2B Printing Services`,
        short_name: "Aditya Printify",
        description:
            "India's trusted B2B printing services platform. Order business cards, brochures, flyers, banners, envelopes, letterheads, custom apparel, and more with premium quality and fast delivery across India.",
        start_url: "/",
        scope: "/",
        lang: "en-IN",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#2563eb",
        orientation: "portrait-primary",
        categories: ["business", "shopping", "productivity"],
        icons: [
            {
                src: "/logo.svg",
                sizes: "any",
                type: "image/svg+xml",
            },
            {
                src: "/favicon.ico",
                sizes: "any",
                type: "image/x-icon",
            },
        ],
    };
}
