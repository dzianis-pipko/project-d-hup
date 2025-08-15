"use client";

import React from "react";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { locales } from "@/services/Locale/consts";
import { t } from "@/services/Locale/LocaleService";
import Icons from "@/components/ui/Icons/Icons";

type TBreadCrumbProps = {
  capitalizeLinks?: boolean;
  modClasses?: string;
};

const Breadcrumbs: React.FC<TBreadCrumbProps> = ({
  capitalizeLinks,
  modClasses,
}) => {
  let paths = usePathname();
  const atricleName = paths.split("/blog/")[1]?.split("-")?.join(" ");

  const breadcrumbsArticleName =
    atricleName && atricleName.charAt(0).toUpperCase() + atricleName.slice(1);

  const pathsHasLocale = locales.some(
    (locale) => paths.startsWith(`/${locale}/`) || paths === `/${locale}`
  );
  const pathLocale = paths.split("/")[1];
  if (pathsHasLocale) paths = paths.replace(`/${pathLocale}`, "");
  const pathNames: string[] = paths
    .split("/")
    .filter((path) => path)
    .map((path) => {
      switch (path) {
        case "prices":
          return t("pages.prices.name");
        case "products":
          return t("pages.products.name");
        case "sales-booster":
          return t("pages.products.sale-booster.name");
        case "amazon":
          return t("pages.products.sale-booster.amazon.name");
        case "ebay":
          return t("pages.products.sale-booster.ebay.name");
        case "etsy":
          return t("pages.products.sale-booster.etsy.name");
        case "shopee":
          return t("pages.products.sale-booster.shopee.name");
        case "faq":
          return t("pages.faq.name");
        case "blog":
          return t("pages.blogs.name");
        case "contact":
          return t("pages.contact.name");
        case paths.split("/blog/")[1]:
          return breadcrumbsArticleName;
        default:
          return "";
      }
    });

  const pathNamesUrl: string[] = paths.split("/").filter((path) => path);

  return (
    <section className={`breadcrumbs ${modClasses && modClasses}`}>
      <div className="container">
        <ul>
          <li>
            <Link href="/" className="breadcrumbsLink">
              <Icons
                className="breadcrumbsHomeIcon"
                type="home"
                width={10}
                height={10}
                alt="home icon"
                priority
              />
            </Link>
          </li>
          {pathNames.map((link, index) => {
            const hrefUrl = `/${pathNamesUrl.slice(0, index + 1).join("/")}`;
            const hrefUrlFormated = hrefUrl
              .split("/")
              .map((segment) =>
                segment
                  .split(" ")
                  .map((word) => word.toLowerCase())
                  .join("-")
              )
              .join("/");

            const itemLink = capitalizeLinks
              ? link[0].toUpperCase() + link.slice(1, link.length)
              : link;
            return (
              <React.Fragment key={link}>
                <li>
                  {index === pathNames.length - 1 ? (
                    itemLink
                  ) : (
                    <Link href={hrefUrlFormated}>{itemLink}</Link>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Breadcrumbs;
