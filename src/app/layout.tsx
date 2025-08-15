// 'use client'
import "./index.scss";
import LocaleProvider from "@/components/locale/LocaleProvider";
import Header from "@/components/shared/header/Header";
import Footer from "@/components/shared/footer/Footer";
import { getCookies } from "@/facades/Cookie/CookieFacade.server";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.main.title"),
    description: t("metadata.main.description"),
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = getCookies();
  const lang = pathname?.locale ?? "en";

  return (
    <LocaleProvider>
      <html lang={lang}>
        <head>
          <link rel="icon" href="/favicon/favicon.ico" />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/favicon/apple-touch-icon.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="32x32"
            href="/favicon/favicon-32x32.png"
          />
          <link
            rel="icon"
            type="image/png"
            sizes="16x16"
            href="/favicon/favicon-16x16.png"
          />
          <link rel="manifest" href="/favicon/site.webmanifest" />
          <link
            rel="mask-icon"
            href="/favicon/safari-pinned-tab.svg"
            color="#3466ea"
          />
          <meta name="msapplication-TileColor" content="#100a13" />
          <meta name="theme-color" content="#ffffff" />
        </head>
        <body>
          <Header />
          {children}
          <Footer />
        </body>
      </html>
    </LocaleProvider>
  );
}
