import React from "react";
import cn from "classnames";
import { t } from "@/services/Locale/LocaleService";
import { benefitsCard } from "@/constants/main";
import Icons from "@/components/ui/Icons/Icons";
import style from "./ourBenefitsSection.module.scss";

const OurBenefitsSection: React.FC = () => (
  <section className={style.ourBenefitsSection}>
    <div className="container">
      <div className={style.ourBenefitsSectionWrap}>
        <h2 className={style.title}>
          {t("OurBenefitsSection.title.part1")}{" "}
          <span className={style.decor}>
            {t("OurBenefitsSection.title.part2")}
          </span>
        </h2>
        <div className={style.benefits}>
          {benefitsCard.map(
            ({ iconsType, alt, header, text, mod, imageMod }) => (
              <div className={cn(style.benefitsItem, style[mod])} key={alt}>
                <div className={style[imageMod]}>
                  <Icons
                    type={iconsType}
                    className={iconsType === "ai" ? style.image : style.icon}
                    alt={alt}
                    width={48}
                    height={48}
                  />
                </div>
                <h3 className={style.benefitsTitle}>{t(header)}</h3>
                <p className={style.benefitsDesc}>{t(text)}</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  </section>
);

export default OurBenefitsSection;
