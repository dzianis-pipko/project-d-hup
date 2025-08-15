import { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/services/Locale/consts";
import { defineLocale } from "@/services/Locale/LocaleService.server";
import { setCookie } from "@/facades/Cookie/CookieFacade.server";
import { TMiddlewareResponse } from "./types";

const handle = async (request: NextRequest): Promise<TMiddlewareResponse> => {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  if (pathnameHasLocale) {
    const pathLocale = pathname.split("/")[1];
    setCookie("locale", pathLocale);
    return { status: true };
  }
  const locale = await defineLocale();

  if (locale === defaultLocale) return { status: true };
  return { status: false, redirect: `/${locale}/${pathname}` };
};

export default handle;
