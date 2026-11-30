import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Departments & Task Types",
    description:
        "Manage production departments and task workflow types for printing jobs.",
};

export default function AdminDepartmentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
