import { SendContactUsForm } from "./types";
import { query } from "../Api";

const sendContactUsForm = async ({
  email,
  subject,
  description,
}: SendContactUsForm): Promise<void> => {
  await query({
    route: "contact-us",
    params: {
      email,
      subject,
      description,
    },
  });
};

export { sendContactUsForm };
