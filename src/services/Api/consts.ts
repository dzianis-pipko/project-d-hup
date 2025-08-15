import { TRoute, TRoutes } from "./types";

const routes: Record<TRoutes, TRoute> = {
  // Auth
  "auth-send-registration-link": {
    path: "/auth/send-registration-link",
    method: "GET",
  },
  "contact-us": {
    path: "/auth/contact-us",
    method: "GET",
  },
};

export { routes };
