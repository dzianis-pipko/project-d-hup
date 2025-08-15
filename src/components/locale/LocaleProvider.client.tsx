/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/function-component-definition */

"use client";

import { defineLocale } from "@/services/Locale/LocaleService.client";
import { isServer } from "@/utils/Environment/EnvironmentUtil";

export default function LocaleProviderClient({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isServer()) {
    defineLocale();
  }

  return <>{children}</>;
}
