// "use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

import cn from "classnames";

import { t } from "@/services/Locale/LocaleService";
import Icons, { IconsType } from "@/components/ui/Icons/Icons";
import style from "./forCompany.module.scss";

interface IForCompany {
  isForCompanyItem?: boolean;
}

const ForCompany: React.FC<IForCompany> = ({ isForCompanyItem }) => {
  const forCompanyData = [
    {
      id: 1,
      urlLink: "/products/sales-booster/amazon",
      type: "amazon",
      width: 77,
      wrapperModClass: style.forCompanyContainerItemFirst,
    },
    {
      id: 2,
      urlLink: "/products/sales-booster/ebay",
      type: "ebay",
      width: 63,
      wrapperModClass: style.forCompanyContainerItemSecond,
    },
    {
      id: 3,
      urlLink: "/products/sales-booster/etsy",
      type: "etsy",
      width: 51,
      wrapperModClass: style.forCompanyContainerItemThird,
    },
    {
      id: 4,
      urlLink: "/products/sales-booster/shopee",
      type: "shopee",
      width: 98,
      wrapperModClass: style.forCompanyContainerItemFourth,
    },
  ];

  return (
    <section className={style.forCompany}>
      <div className="container">
        {isForCompanyItem ? (
          <h2>
            {t("ForCompany.title1.part1")} <br />
            <span>{t("ForCompany.title1.part2")}</span>
          </h2>
        ) : (
          <h2>
            {t("ForCompany.title2.part1")} <br /> {t("ForCompany.title2.part2")}{" "}
            <span>{t("ForCompany.title2.part3")}</span>
          </h2>
        )}

        <div className={style.forCompanyContainer}>
          {forCompanyData.map((item) => (
            <div
              key={item.id}
              className={cn(
                style.forCompanyContainerItemContainer,
                item.wrapperModClass
              )}
            >
              <Link
                key={item.id}
                href={item.urlLink}
                className={cn(style.forCompanyContainerItem)}
              >
                <Icons
                  className={style.forCompanyContainerItemIcon}
                  type={item.type as IconsType}
                  alt="company logo"
                  width={item.width}
                  height={36}
                />
                <Icons
                  className={style.forCompanyContainerItemArrow}
                  type="arrowBlack"
                  alt="arrow link"
                  width={10}
                  height={10}
                />
              </Link>
            </div>
          ))}
        </div>
        <div className={style.forCompanyFooter}>
          <Image
            src="/svg/sell-wherever-you-want.svg"
            alt="Sell Wherever you want"
            width={300}
            height={72}
          />
        </div>
      </div>
    </section>
  );
};

export default ForCompany;
