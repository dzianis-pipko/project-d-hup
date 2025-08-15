import React from "react";
import Prices from "@/components/pages/prices/Prices";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.prices.title"),
    description: t("metadata.prices.description"),
  };
}

const PricesMain: React.FC = () => <Prices />;

export default PricesMain;
