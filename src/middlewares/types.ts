import { NextRequest } from "next/server";

export type TMiddlewares = "locale";

export type TMiddlewareResponse = {
  status: boolean;
  redirect?: string;
  cookies?: Array<TCookie>;
  headers?: Array<THeader>;
  rewrite?: boolean;
};

export type TMiddleware = (
  request: NextRequest
) => Promise<TMiddlewareResponse>;

export type THeader = {
  key: string;
  value: string;
};

export type TCookie = {
  key: string;
  value: string;
};
