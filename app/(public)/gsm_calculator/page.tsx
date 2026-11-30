import type { Metadata } from "next";
import PaperGsmCalculatorThemed from "./gsm-calculator-form";
import {
    BreadcrumbJsonLd,
    WebApplicationJsonLd,
} from "@/components/seo/json-ld";
import { BASE_URL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo-data";

export const metadata: Metadata = buildPageMetadata({
    title: "Paper GSM Calculator - Calculate Paper Weight & Thickness",
    description:
        "Free online Paper GSM (Grams per Square Meter) Calculator. Enter paper width, height (inches, mm, cm), number of sheets, and weight in KGs to instantly calculate paper GSM.",
    path: "/gsm_calculator",
    keywords: [
        "paper GSM calculator",
        "GSM calculator online",
        "calculate paper weight GSM",
        "grams per square meter calculator",
        "printing paper GSM tool",
    ],
});

export default function GsmCalculatorPage() {
    return (
        <>
            <BreadcrumbJsonLd
                items={[
                    { name: "Home", url: BASE_URL },
                    {
                        name: "Paper GSM Calculator",
                        url: `${BASE_URL}/gsm_calculator`,
                    },
                ]}
            />
            <WebApplicationJsonLd
                name="Paper GSM Calculator"
                description="Free online tool to calculate the Grams per Square Meter (GSM) of printing paper from sheet dimensions, sheet count, and weight in kilograms."
                url={`${BASE_URL}/gsm_calculator`}
            />
            <PaperGsmCalculatorThemed />
        </>
    );
}
