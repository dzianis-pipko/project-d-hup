import LocaleMiddleware from "./LocaleMiddleware";
import { TMiddleware, TMiddlewares } from "./types";

const middlewares: Record<TMiddlewares, TMiddleware> = {
  locale: LocaleMiddleware,
};

export { middlewares };
