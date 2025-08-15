import React from "react";
import Image from "next/image";
import { t } from "@/services/Locale/LocaleService";
import ButtonLink from "@/components/ui/buttons/buttonLink/ButtonLink";
import style from "./simpleUse.module.scss";

const SimpleUse: React.FC = () => (
  <section className={style.simpleUseSection}>
    <div className={style.simpleUse}>
      <div className={style.description}>
        <h2>
          {t("SimpleUse.title.part1")}{" "}
          <span>
            {t("SimpleUse.title.part2")}
            {t("SimpleUse.title.part3")}
          </span>
        </h2>
        <p>Just install and Click One Button for Boost your Sales!</p>
      </div>
      <div className={style.imageContainer}>
        <Image
          alt="One Click"
          src="/svg/one-click.svg"
          width={165}
          height={116}
        />
      </div>
      <div className={style.buttonContainer}>
        <ButtonLink href="/try-for-free" isSales={false}>
          <p>{t("SimpleUse.link")}</p>
        </ButtonLink>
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
  </section>
);

export default SimpleUse;
