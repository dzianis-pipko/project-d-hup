import React from "react";
import Etsy from "@/components/pages/etsy/Etsy";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.etsy.title"),
    description: t("metadata.etsy.description"),
  };
}

const EtsyMain: React.FC = () => <Etsy />;

export default EtsyMain;
