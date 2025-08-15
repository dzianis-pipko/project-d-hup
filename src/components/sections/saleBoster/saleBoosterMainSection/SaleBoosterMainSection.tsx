import React from "react";
import Image from "next/image";

import ButtonLink from "@/components/ui/buttons/buttonLink/ButtonLink";

import { t } from "@/services/Locale/LocaleService";
import { worksWithLinks } from "@/constants/saleBooster";
import Icons from "@/components/ui/Icons/Icons";
import SalesBoosterSlider from "@/components/shared/salesBoosterSlider/SalesBoosterSlider";
import style from "./saleBoosterMainSection.module.scss";

interface ISaleBoosterMainSection {
  isSaleBoosterItem?: boolean;
  isNeedGreed?: boolean;
  title?: string;
}

const SaleBoosterMainSection: React.FC<ISaleBoosterMainSection> = ({
  isSaleBoosterItem,
  title,
  isNeedGreed = false,
}) => (
  <section className={style.saleBoosterMainSection}>
    <div className="container">
      <div className={style.saleBoosterMainSectionWrap}>
        <div className={style.saleBoosterMainSectionWrap__header}>
          <Icons
            className={style.saleBoosterMainSectionWrap__headerIcon}
            type="saleBooster"
            alt="saleBosterIcon"
            width={48}
            height={48}
          />
          <h1>
            Sales Booster <br />
            {title}
          </h1>
          <p>{t("SaleBoosterMainSection.description")}</p>
        </div>
        <SalesBoosterSlider
          id="mySliderSecond"
          className={style.saleBoosterMainSectionWrap__sliderWrap}
        />
        <div className={style.saleBoosterMainSectionWrap__installWrap}>
          <ButtonLink href="/try-for-free" modClass="button-saleBooster">
            {t("SaleBoosterMainSection.link")}
          </ButtonLink>
          <div className={style.textWrap}>
            <h4>{t("SaleBoosterMainSection.available-in")}</h4>
            <div className={style.textWrap__browserWrap}>
              <Icons
                className={style.textWrap__browserWrapIcon}
                type="chrome"
                width={10}
                height={10}
                alt="chrome"
              />
              <p>Chrome Web Store</p>
            </div>
          </div>
        </div>
        <div className={style.saleBoosterMainSectionWrap__companiesWrap}>
          {!isSaleBoosterItem && (
            <div>
              <h3>{t("SaleBoosterMainSection.works-with")}</h3>
              <div className={style.companiesLogos}>
                {worksWithLinks.map(({ alt, height, src, width }) => (
                  <Image
                    key={alt}
                    className={style.companiesLogosIcon}
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                  />
                ))}
              </div>
              <Image
                className={style.companiesDecor}
                src="/svg/decorative-grid.svg"
                alt="decorGrid"
                width={50}
                height={50}
                priority
              />
            </div>
          )}
          {isNeedGreed && (
            <Image
              className={style.needCompaniesDecor}
              src="/svg/decorative-grid.svg"
              width={50}
              height={50}
              alt="decorGrid"
              priority
            />
          )}
        </div>
      </div>
    </div>
  </section>
);

export default SaleBoosterMainSection;
