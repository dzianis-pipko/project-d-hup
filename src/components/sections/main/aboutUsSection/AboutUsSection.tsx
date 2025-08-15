import React from "react";
import Image from "next/image";

import { t } from "@/services/Locale/LocaleService";
import Icons from "@/components/ui/Icons/Icons";
import { aboutUsCards } from "@/constants/main";
import style from "./aboutUsSection.module.scss";

const AboutUsSection: React.FC = () => (
  <section className={style.aboutUsSection}>
    <div className="container">
      <div className={style.aboutUsSectionWrap}>
        <div className={style.left}>
          <h2 className={style.aboutTitle}>
            {t("AboutUsSection.about.title")}
          </h2>
          <p className={style.aboutDesc}>
            {t("AboutUsSection.about.description.part1")}
          </p>
          <p className={style.aboutDesc}>
            {t("AboutUsSection.about.description.part2")}
          </p>
          <p className={style.aboutDesc}>
            {t("AboutUsSection.about.description.part3")}
          </p>
        </div>
        <div className={style.right}>
          <Image
            className={style.aboutTopDecorIcon}
            src="/svg/decorate_grid.svg"
            alt="decorGrid"
            priority
            width={10}
            height={10}
          />
          <Image
            className={style.aboutBottomDecorIcon}
            src="/svg/decorate_grid.svg"
            alt="decorGrid"
            priority
            width={10}
            height={10}
          />
          <h2 className={style.missionTitle}>
            {t("AboutUsSection.mission.title.part1")}{" "}
            <span className={style.missionDecor}>
              {t("AboutUsSection.mission.title.part2")}
            </span>
          </h2>
          <div className={style.missionCards}>
            {aboutUsCards.map(({ iconsType, alt, header, text }) => (
              <div className={style.missionCard} key={alt}>
                <div className={style.imageWrap}>
                  <Icons
                    className={style.image}
                    type={iconsType}
                    width={10}
                    height={10}
                    alt={alt}
                  />
                </div>
                <h3 className={style.missionTitle}>{t(header)}</h3>
                <p className={style.missionDesc}>{t(text)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutUsSection;
