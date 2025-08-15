import React from "react";
import Contact from "@/components/pages/contact/Contact";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.contact-us.title"),
    description: t("metadata.contact-us.description"),
  };
}

const ContactMain: React.FC = () => <Contact />;

export default ContactMain;
