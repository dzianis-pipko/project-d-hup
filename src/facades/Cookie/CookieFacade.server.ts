"use server";

import { cookies } from "next/headers";
import { requestAsyncStorage } from "next/dist/client/components/request-async-storage.external";
import { TCookies } from "./types";

const getCookies = (): TCookies => {
  const cookiesObj: TCookies = {};
  const cookiesList = requestAsyncStorage.getStore()?.mutableCookies.getAll();
  if (cookiesList) {
    // eslint-disable-next-line no-restricted-syntax
    for (const cookie of cookiesList) {
      cookiesObj[cookie.name] = cookie.value;
    }
  }
  return cookiesObj;
};

const getCookie = (key: string): string | undefined =>
  requestAsyncStorage.getStore()?.mutableCookies.get(key)?.value ??
  cookies().get(key)?.value;

const setCookie = (key: string, value: string): void => {
  requestAsyncStorage.getStore()?.mutableCookies.set(key, value);
};

const deleteCookie = (key: string): void => {
  requestAsyncStorage.getStore()?.mutableCookies.delete(key);
};

const hasCookie = (key: string): boolean =>
  !!requestAsyncStorage.getStore()?.mutableCookies.get(key)?.value;

export { getCookies, getCookie, setCookie, deleteCookie, hasCookie };
