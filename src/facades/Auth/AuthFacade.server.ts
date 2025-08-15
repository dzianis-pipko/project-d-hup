"use server";

import { TAuthData } from "./types";
import {
  deleteCookie,
  getCookie,
  setCookie,
} from "../Cookie/CookieFacade.server";

const isAuth = (): boolean => {
  const authData = {
    accessToken: getCookie("access_token"),
    refreshToken: getCookie("refresh_token"),
  };
  if (authData.accessToken && authData.refreshToken) return true;
  return false;
};

const authData = (): TAuthData => ({
  accessToken: getCookie("access_token"),
  refreshToken: getCookie("refresh_token"),
});

const login = ({ accessToken, refreshToken }: TAuthData): void => {
  if (!accessToken || !refreshToken) throw new Error("Invalid auth data");
  setCookie("access_token", accessToken);
  setCookie("refresh_token", refreshToken);
};

const logout = (): void => {
  deleteCookie("access_token");
  deleteCookie("refresh_token");
};

export { isAuth, authData, login, logout };
