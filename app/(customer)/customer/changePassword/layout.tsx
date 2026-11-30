import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Change Password",
    description:
        "Update your Aditya Printify India customer account password securely.",
};

export default function ChangePasswordLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
