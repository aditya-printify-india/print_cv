import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Staff Management",
    description:
        "Manage staff members, operational roles, permissions, and account status.",
};

export default function AdminStaffLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
