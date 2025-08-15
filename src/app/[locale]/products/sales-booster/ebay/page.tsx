import React from "react";

import Ebay from "@/components/pages/ebay/Ebay";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.ebay.title"),
    description: t("metadata.ebay.description"),
  };
}

const EbayMain: React.FC = () => <Ebay />;

export default EbayMain;
