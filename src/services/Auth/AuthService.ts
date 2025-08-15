import { SendRegistrationLinkProps } from "./types";
import { query } from "../Api";

const sendRegistrationLink = async ({
  email,
  locale,
}: SendRegistrationLinkProps): Promise<void> => {
  await query({
    route: "auth-send-registration-link",
    params: {
      email,
      locale,
    },
  });
};

export { sendRegistrationLink };
