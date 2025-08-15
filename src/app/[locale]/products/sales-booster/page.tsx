import React from "react";

import SaleBoster from "@/components/pages/saleBoster/SaleBooster";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.sales-booster.title"),
    description: t("metadata.try-for-free.description"),
  };
}

const SaleBosterMain: React.FC = () => <SaleBoster />;

export default SaleBosterMain;
