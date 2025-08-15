"use client";

import React, { useRef, useState } from "react";
import cn from "classnames";
import { t } from "@/services/Locale/LocaleService";
import { useSmallScreen } from "@/hooks/useSmallScreen";
import reviewsData from "@/constants/reviews";
import style from "./reviews.module.scss";

const Reviews: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const isSmallScreen = useSmallScreen(650);

  const contentRef = useRef<HTMLDivElement>(null);

  const toggleShowMore = () => {
    setShowAll(!showAll);
    if (contentRef && showAll) {
      contentRef.current?.scrollIntoView();
    }
  };

  return (
    <section className={style.reviews}>
      <div className="container">
        <h2 ref={contentRef}>{t("Reviews.title")}</h2>
        <div className={style.reviewsContainer}>
          <div
            className={isSmallScreen && showAll ? style.content : ""}
            style={{
              maxHeight: showAll ? 7000 : 1700,
            }}
          >
            {reviewsData.map((item, index) => (
              <div
                key={item.id}
                className={cn(style.reviewsItem)}
                style={
                  isSmallScreen
                    ? {
                        display: showAll || index < 4 ? "block" : "none",
                      }
                    : {}
                }
              >
                <h3>{t(item.title)}</h3>
                <span>{t(item.desc)}</span>
                <p>{t(item.content)}</p>
              </div>
            ))}
          </div>

          <div className={style.reviewsContainerButtonWrap}>
            <button
              className="button button-show"
              onClick={toggleShowMore}
              type="button"
              aria-hidden="true"
            >
              {!showAll ? t("Reviews.show-more") : t("Reviews.hide-reviews")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
