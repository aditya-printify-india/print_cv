import { ImageResponse } from "next/og";
import { COMPANY_DATA } from "@/lib/constants";

export const alt = `${COMPANY_DATA.shortName} - Professional B2B Printing Services`;
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: "100%",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background:
                        "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0891b2 100%)",
                    padding: "56px 64px",
                    color: "#ffffff",
                    fontFamily: "sans-serif",
                }}
            >
                {/* Top badge */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            background: "rgba(255,255,255,0.12)",
                            border: "1px solid rgba(255,255,255,0.22)",
                            borderRadius: "9999px",
                            padding: "10px 22px",
                            fontSize: "20px",
                            fontWeight: 600,
                            letterSpacing: "0.04em",
                        }}
                    >
                        <span>{COMPANY_DATA.url}</span>
                    </div>
                    <div
                        style={{
                            fontSize: "20px",
                            color: "#a5f3fc",
                            fontWeight: 600,
                        }}
                    >
                        B2B Printing Partner • India
                    </div>
                </div>

                {/* Main Title */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                    }}
                >
                    <div
                        style={{
                            fontSize: "62px",
                            fontWeight: 800,
                            lineHeight: 1.1,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        {COMPANY_DATA.shortName}
                    </div>
                    <div
                        style={{
                            fontSize: "28px",
                            color: "#e2e8f0",
                            lineHeight: 1.35,
                            maxWidth: "920px",
                        }}
                    >
                        Professional Printing Services — Business Cards,
                        Brochures, Flyers, Banners, Letterheads, Envelopes &
                        Custom Finishing
                    </div>
                </div>

                {/* Bottom Trust Stats */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "40px",
                        borderTop: "1px solid rgba(255,255,255,0.2)",
                        paddingTop: "24px",
                        fontSize: "22px",
                        color: "#cffafe",
                        fontWeight: 600,
                    }}
                >
                    <span>1.5M+ Prints Delivered</span>
                    <span>•</span>
                    <span>15,000+ Happy Customers</span>
                    <span>•</span>
                    <span>99.8% On-Time Delivery</span>
                </div>
            </div>
        ),
        { ...size },
    );
}
