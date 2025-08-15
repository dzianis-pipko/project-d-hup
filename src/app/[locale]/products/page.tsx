import React from "react";

import Products from "@/components/pages/products/Products";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.products.title"),
    description: t("metadata.products.description"),
  };
}

const ProductsMain: React.FC = () => <Products />;

export default ProductsMain;
