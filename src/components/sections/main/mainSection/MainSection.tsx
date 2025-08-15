import React, { useState } from "react";

import Image from "next/image";
import Link from "next/link";
import cn from "classnames";
import { t } from "@/services/Locale/LocaleService";
import Icons from "@/components/ui/Icons/Icons";
import VideoPlayer from "@/components/shared/videoPlayer/VideoPlayer";
import { poweredByAiLinks } from "@/constants/main";
import style from "./mainSection.module.scss";

const MainSection: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <section className={style.mainSection}>
      {/* <Image
        className={style.mainSectionDecorIcon}
        src={decorGrid}
        alt="decorGrid"
        priority={true}
      /> */}
      <div className="container">
        <div className={style.mainSectionWrap}>
          <div className={style.titleWrap}>
            <h1>
              {t("MainSection.title.part1")} <br />
              <span className={style.greenDecor}>
                {t("MainSection.title.part2")}
              </span>
              {t("MainSection.title.part3")}{" "}
              <span className={style.yellowDecor}>
                {t("MainSection.title.part4")}
              </span>
              {t("MainSection.title.part5")}
            </h1>
          </div>
          <div className={style.descriptionWrap}>
            <div className={cn(style.card, style.cardFirst)}>
              <div className={style.iconWrap}>
                <Icons
                  className={style.icon}
                  type="smile"
                  alt="smile"
                  width={10}
                  height={10}
                  priority
                />
              </div>
              <h3 className={style.title}>
                {t("MainSection.descriptionWrap.title")}
              </h3>
              <p className={style.description}>
                {t("MainSection.descriptionWrap.description")}
              </p>
            </div>

            {/*  */}
            <div className={cn(style.videoWrapDecor, style.cardSecond)}>
              <Image
                className={style.videoWrapDecorIcon}
                src="/svg/decorate_grid.svg"
                alt="decorGrid"
                priority
                width={10}
                height={10}
              />
              <VideoPlayer id="myVideo" />
            </div>
            <div className={cn(style.card, style.cardThird)}>
              <div className={style.iconWrap}>
                <Icons
                  className={style.icon}
                  type="loading"
                  alt="ai"
                  width={10}
                  height={10}
                  priority
                />
              </div>
              <h3 className={style.title}>
                {t("MainSection.cardThird.title")}
              </h3>
              <div className={style.links}>
                {poweredByAiLinks.map(({ text, href, id }, index) => (
                  <Link
                    key={id}
                    className={style.linkItem}
                    href={href}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <p className={style.linkItemTitle}>{t(text)}</p>
                    <Icons
                      className={style.linkItemImage}
                      type={hoveredIndex === index ? "arrowBlue" : "arrowBlack"}
                      width={10}
                      height={10}
                      alt="arrowBlack"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainSection;
