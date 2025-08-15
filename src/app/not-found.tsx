"use client";

import style from "@/components/pages/not-found/not-found.module.scss";
import ButtonLink from "@/components/ui/buttons/buttonLink/ButtonLink";
import { t } from "@/services/Locale/LocaleService";
import Icons from "@/components/ui/Icons/Icons";

const Custom404 = () => (
  <main className="page-wrapper">
    <div className={style.container}>
      <Icons type="404" alt="home icon" priority width={311} height={135} />
      <div className={style.containerDescription}>
        <h1>
          {t("NotFound.header")}
          <br /> {t("NotFound.title")}
        </h1>
        <p>{t("NotFound.first_paragraph")}</p>
        <p>{t("NotFound.second_paragraph")}</p>
      </div>
      <div>
        <ButtonLink href="/" modClass="button-prices">
          {t("NotFound.button")}
        </ButtonLink>
      </div>
    </div>
  </main>
);

export default Custom404;
