import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Ignora /api, /trpc, internos do Next/Vercel e qualquer arquivo com extensão (.webp, .mp4, .svg...)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
