import React from "react";
import cn from "classnames";
import ButtonLink from "@/components/ui/buttons/buttonLink/ButtonLink";
import { t } from "@/services/Locale/LocaleService";
import style from "./startedTodaySection.module.scss";

interface IStartedTodaySection {
  isHome?: boolean;
  linkUrl?: string;
}

const StartedTodaySection: React.FC<IStartedTodaySection> = ({
  isHome = false,
  linkUrl = "https://dashboard.hyperhub.ai/login",
}) => (
  <section
    className={cn(
      style.startedTodaySection,
      !isHome && style.startedTodaySectionMargin
    )}
  >
    <div className="container">
      <div
        className={cn(
          style.startedTodaySectionWrap,
          !isHome && style.shortButton
        )}
      >
        <h2 className={style.title}>
          {t("StartedTodaySection.title.part1")}
          <br />
          {t("StartedTodaySection.title.part2")}
        </h2>
        <ButtonLink href={linkUrl}>{t("try-for-free-btn.button")}</ButtonLink>
      </div>
    </div>
  </section>
);

export default StartedTodaySection;
