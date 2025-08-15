/* eslint-disable no-restricted-syntax */
/* eslint-disable vars-on-top */
/* eslint-disable no-var */

import { Provider } from "@/facades";
import { defaultLocale } from "./consts";
import dictionaries from "./dictionaries";

declare global {
  var definedLocale: TLocales;
}

const defineLocale = async (): Promise<TLocales> => {
  const { cookieFacade } = Provider();
  const { getCookie } = await cookieFacade();
  const locale = getCookie("locale") as TLocales;
  global.definedLocale = locale ?? defaultLocale;
  return locale ?? defaultLocale;
};

const t = (name: string): string => {
  const params: Array<unknown> = name.split(".");
  let result = dictionaries[global.definedLocale];
  // @ts-ignore
  for (const param of params) result = result?.[param];
  if (!result) {
    result = dictionaries[defaultLocale];
    // @ts-ignore
    for (const param of params) result = result?.[param];
  }
  if (typeof result === "string") return result;
  return "";
};

export { defineLocale, t };
