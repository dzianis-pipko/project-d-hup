import React from "react";

import TryForFree from "@/components/pages/tryForFree/TryForFree";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.try-for-free.title"),
    description: t("metadata.try-for-free.description"),
  };
}

const TryForFreeMain: React.FC = () => <TryForFree />;

export default TryForFreeMain;
