import { defineLocale } from "@/services/Locale/LocaleService.server";
import LocaleProviderClient from "./LocaleProvider.client";

export default async function LocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  await defineLocale();
  return <LocaleProviderClient>{children}</LocaleProviderClient>;
}
