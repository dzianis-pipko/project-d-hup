/* eslint-disable @typescript-eslint/no-explicit-any */
export type TMethods = "GET" | "OPTIONS" | "POST" | "PUT" | "PATCH" | "DELETE";

export type TRoute = {
  path: string;
  method: TMethods;
};

export type TRoutes =
  // Auth
  "auth-send-registration-link" | "contact-us";

export type TParams = {
  [key: string]: any;
};
