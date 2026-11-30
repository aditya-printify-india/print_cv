import Script from "next/script";
import { GA_MEASUREMENT_ID, GTM_ID } from "@/lib/constants";

/**
 * Google Analytics 4 (gtag.js) + Google Tag Manager scripts.
 * Uses Next.js Script with afterInteractive strategy so tracking does not block rendering.
 */
export function GoogleAnalyticsScripts() {
    return (
        <>
            {/* Google Tag Manager */}
            {GTM_ID && (
                <>
                    <Script id="google-tag-manager" strategy="afterInteractive">
                        {`
                            window.dataLayer = window.dataLayer || [];
                            window.dataLayer.push({
                                'gtm.start': new Date().getTime(),
                                event: 'gtm.js'
                            });
                        `}
                    </Script>
                    <Script
                        id="google-tag-manager-src"
                        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
                        strategy="afterInteractive"
                    />
                </>
            )}

            {/* Google Analytics 4 */}
            {GA_MEASUREMENT_ID && (
                <>
                    <Script
                        id="google-analytics-src"
                        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                        strategy="afterInteractive"
                    />
                    <Script
                        id="google-analytics-config"
                        strategy="afterInteractive"
                    >
                        {`
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', '${GA_MEASUREMENT_ID}');
                        `}
                    </Script>
                </>
            )}
        </>
    );
}

/**
 * Google Tag Manager <noscript> fallback to be placed immediately inside <body>.
 */
export function GoogleTagManagerNoScript() {
    if (!GTM_ID) return null;

    return (
        <noscript>
            <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
            />
        </noscript>
    );
}
