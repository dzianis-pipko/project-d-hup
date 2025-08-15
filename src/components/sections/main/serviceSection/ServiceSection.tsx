import React from "react";

import cn from "classnames";
import ButtonLink from "@/components/ui/buttons/buttonLink/ButtonLink";
import { t } from "@/services/Locale/LocaleService";
import style from "./serviceSection.module.scss";

interface IServiceSection {
  isHome: boolean;
  btnTitle?: string;
  linkUrl?: string;
  isServiceSectionMargin?: boolean;
  modClass?: string;
}

const ServiceSection: React.FC<IServiceSection> = ({
  isHome = false,
  btnTitle = t("try-for-free-btn.button"),
  linkUrl = "https://dashboard.hyperhub.ai/login",
  isServiceSectionMargin,
  modClass,
}) => (
  <section
    className={cn(
      style.serviceSection,
      isServiceSectionMargin && style.serviceSectionMargin,
      !isHome && style.shortButton
    )}
  >
    <div className={style.serviceBgWrap}>
      {/* <Image className={style.serviceBgImg} src={imgBg} alt="imgBg" /> */}
    </div>
    {isHome ? (
      <h2 className={style.title}>
        {t("ServiceSection.title.home.part1")} <br />{" "}
        <span className={style.decor}>
          {t("ServiceSection.title.home.part2")}
        </span>
        <br /> {t("ServiceSection.title.home.part3")}
      </h2>
    ) : (
      <h2 className={style.title}>
        {t("ServiceSection.title.other.part1")}
        <br />
        {t("ServiceSection.title.other.part2")}
        <br />
        {t("ServiceSection.title.other.part3")}
      </h2>
    )}

    <ButtonLink href={linkUrl} modClass={modClass}>
      {btnTitle}
    </ButtonLink>
  </section>
);

export default ServiceSection;
