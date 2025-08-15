// "use client";
import React, { useRef } from "react";
import Questions from "@/components/shared/questions/Questions";
import { t } from "@/services/Locale/LocaleService";
import style from "./FAQSection.module.scss";

interface IFAQSection {
  isHome?: boolean;
}

const FAQSection: React.FC<IFAQSection> = ({ isHome }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} id="FAQ" className={style.fAQSection}>
      <div className={style.fAQSectionDecor} />
      <div className={style.fAQSectionContent}>
        <div className="container">
          <div className={style.fAQSectionContentWrap}>
            <h2 className={style.title}>{t("FAQSection.title")}</h2>
            <Questions isHome={isHome} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
