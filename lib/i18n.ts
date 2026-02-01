import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";

// Can be imported from a shared config
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export default getRequestConfig(async (params) => {
    // In Next.js 15/16, params might be an object where locale is a property or a promise
    let locale = await params.locale;

    console.log("Determined locale:", locale);

    if (!locale || !locales.includes(locale as any)) {
        console.log("Invalid locale, falling back to default:", locale);
        locale = defaultLocale;
    }

    return {
        locale: locale as string,
        messages: (await import(`../messages/${locale}.json`)).default,
    };
});
