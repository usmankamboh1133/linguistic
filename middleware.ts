import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "./lib/i18n";

export default createMiddleware({
    locales,
    defaultLocale,
    localePrefix: "always",
});

export const config = {
    // Match all pathnames except for
    // - … if they contain a dot, e.g. `favicon.ico`
    // - api routes, _next, _vercel
    matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
