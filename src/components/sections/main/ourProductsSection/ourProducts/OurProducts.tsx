/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useRef } from "react";

import cn from "classnames";
import Link from "next/link";
import { t } from "@/services/Locale/LocaleService";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import Icons from "@/components/ui/Icons/Icons";
import style from "./ourProducts.module.scss";

interface IOurProducts {
  isOurProductsSinglePage?: boolean;
}

const OurProducts: React.FC<IOurProducts> = ({ isOurProductsSinglePage }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const locale = getCookie("locale");

  // console.log("isHome: ", isHome);
  // console.log("isOurProductsSinglePage: ", isOurProductsSinglePage);

  return (
    <section
      ref={sectionRef}
      id="products"
      className={cn(
        style.OurProducts,
        isOurProductsSinglePage && style.OurProductsMod
      )}
    >
      <div className="container">
        <div className={style.OurProductsWrap}>
          {isOurProductsSinglePage ? (
            <h2 className={style.titleItems}>
              {t("OurProducts.title.single.part1")}
            </h2>
          ) : (
            <h2 className={style.title}>
              {t("OurProducts.title.block.part1")}{" "}
              <span className={style.decor}>
                {t("OurProducts.title.block.part2")}
              </span>
            </h2>
          )}

          <div
            className={cn(
              style.products,
              isOurProductsSinglePage && style.productsFlexWrap
            )}
          >
            {/* -- */}
            <Link
              href="products/sales-booster"
              locale={locale}
              className={cn(style.productsCard, style.productsCardFirst)}
            >
              <Icons
                className={cn(style.commingSoon)}
                type="comingSoon"
                alt="comming-soon"
                width={10}
                height={10}
              />
              <Icons
                className={cn(style.image, style.imageFirst)}
                type="saleBooster"
                alt="salebooster"
                width={49}
                height={49}
              />
              <div className={style.cardTitleWrap}>
                <h3 className={style.cardTitle}>
                  {t("OurProducts.sale-booster.title.part1")}
                </h3>
                <span className={style.bage}>
                  {t("OurProducts.sale-booster.title.part2")}
                </span>
              </div>
              <p className={style.desc}>
                {t("OurProducts.sale-booster.description")}
              </p>
            </Link>
            {/* -- */}
            {/* Wizze Chat */}
            <Link
              href="/try-for-free"
              className={cn(
                style.productsCard,
                style.productsCardFourth
                // isOurProductsSinglePage && style.cardDisabledMod
              )}
            >
              <Icons
                className={cn(style.image, style.imageFirst)}
                type="wizzeChat"
                alt="wizzeChat"
                width={200}
                height={200}
              />
              <div className={style.cardTitleWrap}>
                <h3 className={style.cardTitle}>
                  {t("OurProducts.wizze-chat.title.part1")}
                </h3>
                <span className={style.bage}>
                  {t("OurProducts.wizze-chat.title.part2")}
                </span>
              </div>
              <p className={style.desc}>
                {t("OurProducts.wizze-chat.description")}
              </p>
            </Link>
            {/* -- */}
            {/* CV Builder */}
            {/* <Link
              href="#"
              className={cn(
                style.productsCard,
                style.productsCardSecond,
                style.cardDisabled,
                isOurProductsSinglePage && style.cardDisabledMod
              )}
            >
              <Image
                className={cn(style.commingSoon, style.commingSoonActive)}
                src={commingSoon}
                alt="comming-soon"
              />
              <div className={cn(style.imgWrap, style.imgWrapSecond)}>
                <Image
                  className={style.image}
                  src={cvbuilder}
                  alt="cvbuilder"
                />
              </div>
              <div className={style.cardTitleWrap}>
                <h3 className={style.cardTitle}>
                  {t("OurProducts.cv-builder.title.part1")}
                </h3>
                <span className={style.bage}>
                  {t("OurProducts.cv-builder.title.part2")}
                </span>
              </div>
              <p className={style.desc}>
                {t("OurProducts.cv-builder.description")}
              </p>
            </Link> */}
            {/* -- */}
            {/* Doc Processing */}
            <Link
              href="#"
              className={cn(
                style.productsCard,
                style.productsCardThird,
                style.cardDisabled,
                isOurProductsSinglePage && style.cardDisabledMod
              )}
            >
              <Icons
                className={cn(style.commingSoon, style.commingSoonActive)}
                type="comingSoon"
                alt="comming-soon"
                width={10}
                height={10}
              />
              <div className={cn(style.imgWrap, style.imgWrapThird)}>
                <Icons
                  className={style.image}
                  type="arrowWhiteRotated"
                  alt="salebooster"
                  width={10}
                  height={10}
                />
              </div>
              <div className={style.cardTitleWrap}>
                <h3 className={style.cardTitle}>
                  {t("OurProducts.doc-processing.title.part1")}
                </h3>
                <span className={style.bage}>
                  {t("OurProducts.doc-processing.title.part2")}
                </span>
              </div>
              <p className={style.desc}>
                {t("OurProducts.doc-processing.description")}
              </p>
            </Link>
            {/* -- */}
            <Link
              href="#"
              className={cn(
                style.productsCard,
                style.productsCardThird,
                style.cardDisabled,
                isOurProductsSinglePage && style.cardDisabledMod
              )}
            >
              <Icons
                className={cn(style.commingSoon, style.commingSoonActive)}
                type="comingSoon"
                alt="comming-soon"
                width={10}
                height={10}
              />
              <Icons
                className={cn(style.image, style.imageFirst)}
                type="aiWebsiteBuilder"
                alt="ai-Website-Builder"
                width={49}
                height={49}
              />
              <div className={style.cardTitleWrap}>
                <h3 className={style.cardTitle}>
                  {t("OurProducts.ai-website-builder.title.part1")}
                </h3>
                <span className={style.bage}>
                  {t("OurProducts.ai-website-builder.title.part2")}
                </span>
              </div>
              <p className={style.desc}>
                {t("OurProducts.ai-website-builder.description")}
              </p>
            </Link>
            {/* -- */}
            <Link
              href="#"
              className={cn(
                style.productsCard,
                style.productsCardThird,
                style.cardDisabled,
                isOurProductsSinglePage && style.cardDisabledMod
              )}
            >
              <Icons
                className={cn(style.commingSoon, style.commingSoonActive)}
                type="comingSoon"
                alt="comming-soon"
                width={10}
                height={10}
              />
              <Icons
                className={cn(style.image, style.imageFirst)}
                type="aiPresentationCreator"
                alt="ai-Presentation-Creator"
                width={49}
                height={49}
              />
              <div className={style.cardTitleWrap}>
                <h3 className={style.cardTitle}>
                  {t("OurProducts.ai-presentation-creator.title.part1")}
                </h3>
                <span className={style.bage}>
                  {t("OurProducts.ai-presentation-creator.title.part2")}
                </span>
              </div>
              <p className={style.desc}>
                {t("OurProducts.ai-presentation-creator.description")}
              </p>
            </Link>
            {/* -- */}
            <Link
              href="#"
              className={cn(
                style.productsCard,
                style.productsCardThird,
                style.cardDisabled,
                isOurProductsSinglePage && style.cardDisabledMod
              )}
            >
              <Icons
                className={cn(style.commingSoon, style.commingSoonActive)}
                type="comingSoon"
                alt="comming-soon"
                width={10}
                height={10}
              />
              <Icons
                className={cn(style.image, style.imageFirst)}
                type="aiLogoGenerator"
                alt="ai-Logo-Generator"
                width={49}
                height={49}
              />
              <div className={style.cardTitleWrap}>
                <h3 className={style.cardTitle}>
                  {t("OurProducts.ai-logo-generator.title.part1")}
                </h3>
                <span className={style.bage}>
                  {t("OurProducts.ai-logo-generator.title.part2")}
                </span>
              </div>
              <p className={style.desc}>
                {t("OurProducts.ai-logo-generator.description")}
              </p>
            </Link>
            {/* -- */}
            {/* {isOurProductsSinglePage && (
              <a
                href="#"
                className={cn(
                  style.productsCard
                  // style.cardDisabled,
                  // isOurProductsSinglePage && style.cardDisabledMod
                )}
              >
                <div className={cn(style.imgWrap, style.imgWrapSecond)}>
                  <Image
                    className={style.image}
                    src={cvbuilder}
                    alt="salebooster"
                  />
                </div>
                <div className={style.cardTitleWrap}>
                  <h3 className={style.cardTitle}>
                    {t("OurProducts.doc-processing.title.part1")}
                  </h3>
                  <span className={style.bage}>
                    {t("OurProducts.doc-processing.title.part2")}
                  </span>
                </div>
                <p className={style.desc}>
                  {t("OurProducts.doc-processing.description")}
                </p>
              </a>
            )}
            {isOurProductsSinglePage && (
              <a
                href="#"
                className={cn(
                  style.productsCard,
                  style.productsCardThird
                  // style.cardDisabled,
                  // isOurProductsSinglePage && style.cardDisabledMod
                )}
              >
                <Image
                  className={cn(style.commingSoon, style.commingSoonActive)}
                  src={commingSoon}
                  alt="comming-soon"
                />
                <div className={cn(style.imgWrap, style.imgWrapThird)}>
                  <Image
                    className={style.image}
                    src={salebooster}
                    alt="salebooster"
                  />
                </div>
                <div className={style.cardTitleWrap}>
                  <h3 className={style.cardTitle}>
                    {t("OurProducts.doc-processing.title.part1")}
                  </h3>
                  <span className={style.bage}>
                    {t("OurProducts.doc-processing.title.part2")}
                  </span>
                </div>
                <p className={style.desc}>
                  {t("OurProducts.doc-processing.description")}
                </p>
              </a>
            )} */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProducts;
