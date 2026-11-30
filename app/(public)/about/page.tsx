import ServiceCategories from "@/components/landingPage/serviceCategories";
import ServicesSection from "@/components/landingPage/servicesSection";
import { sourceSerif4 } from "@/lib/font";
import { cn } from "@/lib/utils";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { BASE_URL } from "@/lib/constants";
import {
    ABOUT_ALL_SERVICES_FOR_SCHEMA,
    buildPageMetadata,
} from "@/lib/seo-data";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "About Us - Printing Services, Categories & Custom Solutions",
    description:
        "Aditya Printify India delivers Business Essentials (business cards, letterheads, envelopes, corporate stationery), Marketing Materials (brochures, flyers, postcards), Publications (books, magazines, catalogs), Personalized Gifts, Large Format (banners, posters, signage, trade show displays), Custom Apparel, Commercial Printing, Design Services, Event Materials, and Premium Finishes (foil stamping, embossing, spot UV).",
    path: "/about",
    keywords: [
        "Aditya Printify India about",
        "Aditya Printify India services",
        "business essentials printing",
        "business cards letterheads envelopes",
        "marketing materials brochures flyers postcards",
        "publications books magazines catalogs printing",
        "personalized gifts calendars greeting cards",
        "large format banners posters signage trade show displays",
        "custom apparel branded t-shirts hoodies caps",
        "commercial printing India",
        "corporate identity printing",
        "graphic design services",
        "event materials printing",
        "foil stamping embossing spot UV finishes",
        "custom printing solutions India",
    ],
});

export default function AboutPage() {
    return (
        <div
            className={cn("flex flex-col min-h-screen", sourceSerif4.className)}
        >
            {/* SEO Structured Data */}
            <BreadcrumbJsonLd
                items={[
                    { name: "Home", url: BASE_URL },
                    { name: "About Us", url: `${BASE_URL}/about` },
                ]}
            />
            <ServiceJsonLd services={ABOUT_ALL_SERVICES_FOR_SCHEMA} />

            {/* Visual Service Categories */}
            <ServiceCategories />

            {/* Detailed Services */}
            <ServicesSection />
        </div>
    );
}
