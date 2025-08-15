import React from "react";

import { t } from "@/services/Locale/LocaleService";
import Amazon from "@/components/pages/amazon/Amazon";

export async function generateMetadata() {
  return {
    title: t("metadata.amazon.title"),
    description: t("metadata.amazon.description"),
  };
}

const AmazonMain: React.FC = () => <Amazon />;

export default AmazonMain;
