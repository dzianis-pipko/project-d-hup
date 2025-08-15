/* eslint-disable react/jsx-no-useless-fragment */
import { notFound } from "next/navigation";
import { defaultLocale, locales } from "@/services/Locale/consts";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: {
    locale: TLocales;
  };
}) {
  if (
    params.locale === defaultLocale ||
    locales.indexOf(params.locale) === -1
  ) {
    notFound();
  }
  return <>{children}</>;
}
