// "use client";
import React from "react";

import Image from "next/image";

import cn from "classnames";
import { t } from "@/services/Locale/LocaleService";
import Icons from "@/components/ui/Icons/Icons";
import style from "./howItWorks.module.scss";

interface IHowItWorks {
  isSaleBoosterItem?: boolean;
  isSaleBoosterItemTitle?: boolean;
  isSaleBoosterItemDesc?: boolean;
  isSaleBoosterItemMarginBottom?: boolean;
  isNeedGreed?: boolean;
}

const HowItWorks: React.FC<IHowItWorks> = ({
  isSaleBoosterItem,
  isSaleBoosterItemTitle,
  isSaleBoosterItemDesc,
  isSaleBoosterItemMarginBottom,
  isNeedGreed = false,
}) => (
  <section
    className={cn(
      style.howItWorks,
      isSaleBoosterItemMarginBottom && style.howItWorksMarginBottom
    )}
  >
    <div className="container">
      <div className={style.header}>
        <h2>
          {t("HowItWorks.title.part1")}{" "}
          <span>{t("HowItWorks.title.part2")}</span>
        </h2>
        <Image
          src="/svg/3easysteps.svg"
          alt="3 Easy Steps"
          width={178}
          height={67}
        />
      </div>
      <div className={style.howItWorksContainer}>
        <div className={cn(style.howItWorksItem, style.howItWorksItemFirst)}>
          <Image
            className={cn(style.howItWorksItemBG, style.howItWorksItemBGFirst)}
            src="/svg/howItWorksBlokFirst.svg"
            width={50}
            height={50}
            alt="how It Works Blok First"
          />

          <Icons
            className={style.howItWorksItemIcon}
            type="download"
            width={10}
            height={10}
            alt="how It Works Blok First"
          />

          {/* <div
              className={cn(
                style.howItWorksItemSlug,
                style.howItWorksItemSlugFirst
              )}
            >
              <p>{t("HowItWorks.step1.name")}</p>
            </div> */}

          <h3>{t("HowItWorks.step1.title")}</h3>
          <p>{t("HowItWorks.step1.description")}</p>
        </div>
        {/*  */}
        <div className={cn(style.howItWorksItem, style.howItWorksItemFirst)}>
          <Image
            className={cn(style.howItWorksItemBG, style.howItWorksItemBGSecond)}
            src="/svg/howItWorksBlokSecond.svg"
            alt="how It Works Blok First"
            width={50}
            height={50}
          />

          <Icons
            className={style.howItWorksItemIcon}
            type={isSaleBoosterItem ? "note" : "users"}
            alt="how It Works Blok First"
            width={10}
            height={10}
          />

          {/* <div className={style.howItWorksItemSlug}>
              <p>{t("HowItWorks.step2.name")}</p>
            </div> */}

          <h3>
            {isSaleBoosterItemTitle
              ? t("HowItWorks.step2.title1")
              : t("HowItWorks.step2.title2")}
          </h3>
          <p>
            {isSaleBoosterItemDesc
              ? t("HowItWorks.step2.description1")
              : t("HowItWorks.step2.description2")}
          </p>
        </div>
        {/*  */}
        <div className={cn(style.howItWorksItem, style.howItWorksItemFirst)}>
          <Image
            className={cn(style.howItWorksItemBG, style.howItWorksItemBGThird)}
            width={50}
            height={50}
            src="/svg/howItWorksBlokThird.svg"
            alt="how It Works Blok First"
          />

          <Icons
            className={style.howItWorksItemIcon}
            type="draft"
            width={10}
            height={10}
            alt="how It Works Blok First"
          />

          {/* <div className={style.howItWorksItemSlug}>
              <p>{t("HowItWorks.step3.name")}</p>
            </div> */}

          <h3>{t("HowItWorks.step3.title")}</h3>
          <p>{t("HowItWorks.step3.description")}</p>
        </div>
      </div>
      {isNeedGreed && (
        <Image
          className={style.companiesDecor}
          src="/svg/decorative-grid.svg"
          alt="decorGrid"
          priority
          width={50}
          height={50}
        />
      )}
    </div>
  </section>
);

export default HowItWorks;
