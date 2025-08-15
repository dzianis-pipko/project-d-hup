/* eslint-disable no-return-assign */
// "use client";
import React, { useState, useRef, useEffect } from "react";
import cn from "classnames";

import { t } from "@/services/Locale/LocaleService";
import Icons from "@/components/ui/Icons/Icons";
import styles from "./questions.module.scss";

interface Question {
  title: string;
  content: string;
}

interface IQuestions {
  isHome?: boolean;
  isPage?: boolean;
  questions?: Question[];
}

const Questions: React.FC<IQuestions> = ({
  isHome,
  questions = [],
  isPage = false,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [contentHeights, setContentHeights] = useState<Array<number>>([]);

  const contentRef = useRef<Array<HTMLDivElement | null>>([]);

  const itemsDefault = [
    {
      title: t("Questions.question1.title"),
      content: t("Questions.question1.content"),
    },
    {
      title: t("Questions.question2.title"),
      content: t("Questions.question2.content"),
    },
    {
      title: t("Questions.question3.title"),
      content: t("Questions.question3.content"),
    },
  ];

  const items = questions.length > 0 ? questions : itemsDefault;

  const onItemClick = (index: number) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  useEffect(() => {
    const updatedHeights = items.map((_, index) => {
      if (contentRef.current && contentRef.current[index]) {
        return contentRef.current[index]?.scrollHeight || 0;
      }
      return 0;
    });
    setContentHeights(updatedHeights);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const renderedItems = items.map((item, index) => {
    const isActive = index === activeIndex ? styles.active : "";

    return (
      <li key={item.title}>
        <div
          className={cn(isPage ? styles.pageTitle : styles.title, isActive)}
          onClick={() => onItemClick(index)}
          aria-hidden="true"
        >
          <Icons
            type="plus"
            width={10}
            height={10}
            alt="pluse"
            className={styles.arrow}
          />
          <Icons
            type="minus"
            alt="minus"
            width={10}
            height={10}
            className={styles.arrowMinus}
          />
          <p>{item.title}</p>
        </div>
        <div
          ref={(el) => (contentRef.current[index] = el)}
          style={{
            maxHeight: activeIndex === index ? contentHeights[index] : 0,
          }}
          className={cn(styles.content, isActive)}
        >
          <p className={styles.text}>{item.content}</p>
        </div>
      </li>
    );
  });

  return (
    <ul className={cn(styles.accordion, !isHome && styles.accordionMod)}>
      {renderedItems}
    </ul>
  );
};

export default Questions;
