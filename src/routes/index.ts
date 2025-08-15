import { TRoute, TRoutes } from "./types";

const routes: Record<TRoutes, TRoute> = {
  "*": {
    middleware: ["locale"],
  },
};

export { routes };
