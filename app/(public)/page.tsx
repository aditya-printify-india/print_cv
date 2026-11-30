import HomeCarousel from "@/components/landingPage/carousel";
import { ProductCategoryList } from "@/components/home/cList";
import TestimonialsSection from "@/components/landingPage/testimonialsSection";
import CtaSection from "@/components/landingPage/ctaSection";
import StatsSection from "@/components/landingPage/statsSection";
import FaqSection from "@/components/landingPage/faqSection";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { sourceSerif4 } from "@/lib/font";
import { Prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";
import { getActiveCarousels } from "../admin/carousel/_actions/actions";
import {
    LocalBusinessJsonLd,
    WebSiteJsonLd,
    FAQJsonLd,
} from "@/components/seo/json-ld";
import { buildPageMetadata, HOME_FAQS } from "@/lib/seo-data";
import type { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "Aditya Printify India - Premium B2B Printing Services | Business Cards, Brochures, Banners",
    description:
        "India's leading B2B printing services platform. Order business cards, brochures, flyers, banners, envelopes, letterheads & more. 1.5M+ prints delivered, 15,000+ happy customers, 99.8% on-time delivery.",
    path: "/",
});

export default async function HomePage() {
    async function getCategories() {
        try {
            const categories = await Prisma?.productCategory.findMany({
                include: {
                    _count: { select: { subCategories: true } },
                    parentCategory: true,
                },
                orderBy: {
                    isAvailable: "desc",
                },
                take: 8,
            });
            return categories;
        } catch (error) {
            console.log("Database not available during build", error);
            return [];
        }
    }

    async function getSafeCarousels() {
        try {
            return await getActiveCarousels();
        } catch (error) {
            console.log("Carousels not available during build", error);
            return [];
        }
    }

    const carouselSlides = await unstable_cache(
        getSafeCarousels,
        ["carousel"],
        {
            tags: ["carousel"],
        },
    )();
    const cachedCategories = await unstable_cache(
        getCategories,
        ["categories"],
        {
            revalidate: 60 * 60 * 24 * 7, // 7 days
            tags: ["categories"],
        },
    )();

    const hasPrimarySlideHeading = carouselSlides.some((s) => Boolean(s.title));

    return (
        <div
            className={cn("flex flex-col min-h-screen", sourceSerif4.className)}
        >
            {/* SEO Structured Data */}
            <LocalBusinessJsonLd />
            <WebSiteJsonLd />
            <FAQJsonLd faqs={HOME_FAQS} />

            {!hasPrimarySlideHeading && (
                <h1 className="sr-only">
                    Aditya Printify India - Professional B2B Printing Services
                </h1>
            )}

            {/* Hero Carousel Section */}
            <HomeCarousel slides={carouselSlides} />

            {/* Main Content */}
            <div className="flex-grow">
                {/* Product Categories */}
                <Suspense>
                    <section className="pt-5 md:pt-7 bg-gradient-to-b from-background to-blue-50/30">
                        <div className="container px-4 mx-auto">
                            {cachedCategories &&
                                cachedCategories?.length > 0 && (
                                    <ProductCategoryList
                                        categories={cachedCategories}
                                    />
                                )}
                        </div>
                    </section>
                </Suspense>

                {/* Stats Highlights */}
                <StatsSection />

                {/* Customer Testimonials */}
                <TestimonialsSection />

                {/* FAQ Section */}
                <FaqSection />

                {/* Final CTA */}
                <CtaSection />
            </div>
        </div>
    );
}
