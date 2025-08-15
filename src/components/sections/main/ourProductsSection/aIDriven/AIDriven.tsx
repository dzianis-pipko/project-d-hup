import React from "react";

import Image from "next/image";

import cn from "classnames";
import ButtonLink from "@/components/ui/buttons/buttonLink/ButtonLink";
import { t } from "@/services/Locale/LocaleService";
import Slider from "./slider/Slider";
import style from "./aIDriven.module.scss";

interface IAIDriven {
  titleCustomStyle?: string;
  showButtom: boolean;
  aIDrivenSectionMarginStyle?: string;
  isDecor: boolean;
  isSliderTextMargin?: boolean;
}

const AIDriven: React.FC<IAIDriven> = ({
  titleCustomStyle,
  showButtom,
  aIDrivenSectionMarginStyle,
  isDecor,
  isSliderTextMargin,
}) => (
  <section className={cn(`aIDrivenSection`, aIDrivenSectionMarginStyle)}>
    <div className="container">
      <div className={style.aIDrivenSectionWrap}>
        <div className={style.left}>
          <h3 className={cn(`title`, titleCustomStyle)}>
            {t("AiDriven.title.part1")}
            <span className="decor">{t("AiDriven.title.part2")}</span>{" "}
            {t("AiDriven.title.part3")}
          </h3>
          {showButtom && (
            <ButtonLink href="/try-for-free">
              {t("try-for-free-btn.button")}
            </ButtonLink>
          )}
        </div>
        <div className={style.right}>
          {isDecor && (
            <Image
              className={style.sliderDecorIcon}
              src="/svg/decorate_grid.svg"
              alt="decorGrid"
              priority
              width={10}
              height={10}
            />
          )}
          <Slider isSliderTextMargin={isSliderTextMargin} />
        </div>
      </div>
    </div>
  </section>
);

export default AIDriven;
