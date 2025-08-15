"use client";

import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import { t } from "./LocaleService";
import { defaultLocale } from "./consts";

const defineLocale = (): void => {
  const locale = getCookie("locale") as TLocales;
  global.definedLocale = locale ?? defaultLocale;
};

export { defineLocale, t };
