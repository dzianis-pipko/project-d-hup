import { isServer } from "@/utils/Environment/EnvironmentUtil";

const Provider = () => {
  const cookieFacade = async () => {
    if (isServer()) {
      return import("./Cookie/CookieFacade.server");
    }
    return import("./Cookie/CookieFacade.client");
  };
  const authFacade = async () => {
    if (isServer()) {
      return import("./Auth/AuthFacade.server");
    }
    return import("./Auth/AuthFacade.client");
  };

  return { authFacade, cookieFacade };
};

export default Provider;
