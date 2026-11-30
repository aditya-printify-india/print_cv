import type { Metadata } from "next";
import Navbar from "@/components/navbar/navbar";

export const metadata: Metadata = {
    title: {
        default: "Customer Portal",
        template: "%s | Aditya Printify India",
    },
    robots: {
        index: false,
        follow: false,
    },
};

export default function CustomerLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-grow">{children}</main>
        </div>
    );
}
