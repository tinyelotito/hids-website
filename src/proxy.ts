import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Sends visitors without a language in the URL to /en or /tr.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, Vercel internals and files with an extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
