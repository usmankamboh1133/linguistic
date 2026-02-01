import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import Topbar from "@/components/layout/Topbar";
import AuthProvider from "@/components/providers/AuthProvider";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
    title: "Qur'anic Linguistics Academy",
    description:
        "Master the linguistic beauty of the Holy Quran through structured courses in morphology, syntax, and rhetoric.",
};

export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const messages = await getMessages();
    const dir = locale === "ar" ? "rtl" : "ltr";

    return (
        <html lang={locale} dir={dir}>
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Scheherazade+New:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="antialiased">
                <NextIntlClientProvider messages={messages} locale={locale}>
                    <AuthProvider>
                        <div className="flex min-h-screen flex-col">
                            <Topbar />
                            <main className="flex-1">{children}</main>
                        </div>
                    </AuthProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
