import React from "react";

import Shopee from "@/components/pages/shopee/Shopee";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.shopee.title"),
    description: t("metadata.shopee.description"),
  };
}

const ShopeeMain: React.FC = () => <Shopee />;

export default ShopeeMain;
