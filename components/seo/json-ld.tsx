import { BASE_URL, COMPANY_DATA } from "@/lib/constants";

/**
 * Organization structured data for the root layout.
 * Helps search engines identify the business entity behind the website.
 */
export function OrganizationJsonLd() {
    const organizationData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: COMPANY_DATA.name,
        alternateName: COMPANY_DATA.shortName,
        url: BASE_URL,
        logo: `${BASE_URL}/logo.svg`,
        image: `${BASE_URL}/opengraph-image`,
        description:
            "India's trusted B2B printing services platform offering business cards, brochures, flyers, banners, envelopes, letterheads, custom apparel, publications, and premium finishing solutions.",
        address: {
            "@type": "PostalAddress",
            streetAddress: COMPANY_DATA.addressLine1,
            addressLocality: "West Jyoti Nagar, Delhi North East",
            addressRegion: "Delhi",
            postalCode: COMPANY_DATA.pinCode,
            addressCountry: "IN",
        },
        contactPoint: {
            "@type": "ContactPoint",
            telephone: COMPANY_DATA.phone,
            contactType: "customer service",
            email: COMPANY_DATA.email,
            availableLanguage: ["English", "Hindi"],
            areaServed: "IN",
        },
        taxID: COMPANY_DATA.gst,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(organizationData),
            }}
        />
    );
}

/**
 * LocalBusiness structured data for the homepage.
 * Provides rich snippet information for local search results in India.
 */
export function LocalBusinessJsonLd() {
    const localBusinessData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${BASE_URL}/#localbusiness`,
        parentOrganization: {
            "@id": `${BASE_URL}/#organization`,
        },
        name: COMPANY_DATA.name,
        alternateName: COMPANY_DATA.shortName,
        image: `${BASE_URL}/opengraph-image`,
        logo: `${BASE_URL}/logo.svg`,
        url: BASE_URL,
        telephone: COMPANY_DATA.phone,
        email: COMPANY_DATA.email,
        priceRange: "₹₹",
        address: {
            "@type": "PostalAddress",
            streetAddress: COMPANY_DATA.addressLine1,
            addressLocality: "West Jyoti Nagar, Delhi North East",
            addressRegion: "Delhi",
            postalCode: COMPANY_DATA.pinCode,
            addressCountry: "IN",
        },
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "3200",
            bestRating: "5",
            worstRating: "1",
        },
        areaServed: {
            "@type": "Country",
            name: "India",
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(localBusinessData),
            }}
        />
    );
}

/**
 * WebSite structured data for homepage entity linking.
 */
export function WebSiteJsonLd() {
    const websiteData = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        name: COMPANY_DATA.shortName,
        alternateName: COMPANY_DATA.name,
        url: BASE_URL,
        publisher: {
            "@id": `${BASE_URL}/#organization`,
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(websiteData),
            }}
        />
    );
}

/**
 * FAQ structured data for FAQ section on homepage.
 */
export function FAQJsonLd({
    faqs,
}: {
    faqs: { question: string; answer: string }[];
}) {
    const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(faqData),
            }}
        />
    );
}

/**
 * BreadcrumbList structured data for inner/category pages.
 */
export function BreadcrumbJsonLd({
    items,
}: {
    items: { name: string; url: string }[];
}) {
    const breadcrumbData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(breadcrumbData),
            }}
        />
    );
}

/**
 * Service structured data for the about/services page.
 */
export function ServiceJsonLd({
    services,
}: {
    services: { name: string; description: string; url: string }[];
}) {
    const serviceData = {
        "@context": "https://schema.org",
        "@graph": services.map((service) => ({
            "@type": "Service",
            provider: {
                "@type": "Organization",
                "@id": `${BASE_URL}/#organization`,
                name: COMPANY_DATA.name,
                url: BASE_URL,
            },
            name: service.name,
            description: service.description,
            url: service.url,
            areaServed: {
                "@type": "Country",
                name: "India",
            },
            serviceType: "Printing Service",
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(serviceData),
            }}
        />
    );
}

/**
 * WebApplication structured data for interactive utility pages (e.g., GSM Calculator).
 */
export function WebApplicationJsonLd({
    name,
    description,
    url,
}: {
    name: string;
    description: string;
    url: string;
}) {
    const appData = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name,
        description,
        url,
        applicationCategory: "UtilityApplication",
        operatingSystem: "Any",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "INR",
        },
        provider: {
            "@id": `${BASE_URL}/#organization`,
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(appData),
            }}
        />
    );
}
