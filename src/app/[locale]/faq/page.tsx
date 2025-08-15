import React from "react";

import Faq from "@/components/pages/faq/Faq";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.faq.title"),
    description: t("metadata.faq.description"),
  };
}

const FAQMain: React.FC = () => <Faq />;

export default FAQMain;
