/* eslint-disable react/no-array-index-key */

import cn from "classnames";
import { useEffect } from "react";
import { usePagination } from "@/hooks/usePagination";
import { useSwiperData } from "@/hooks/useSwiperData";
import { useSmallScreen } from "@/hooks/useSmallScreen";
import SwiperDisabledButtons from "./swiperDisabledButtons";
import style from "./SwiperNavButtons.module.scss";

const SwiperWithNumbersButtons = () => {
  const isSmallScreen = useSmallScreen(990);

  const {
    currentIndex,
    swiperLength,
    handleNumberClick,
    swiper,
    setSwiperLength,
  } = useSwiperData();

  useEffect(() => {
    setSwiperLength(swiper?.snapGrid?.length);
  }, [swiper?.snapGrid?.length, isSmallScreen, setSwiperLength]);

  const paginationRange = usePagination({
    currentPage: currentIndex,
    totalCount: swiperLength,
  });

  return (
    <div className={style.numbersContainer}>
      {isSmallScreen ? (
        <SwiperDisabledButtons />
      ) : (
        <SwiperDisabledButtons>
          {paginationRange?.map((item, index) => {
            if (item === "DOTS") {
              return (
                <li key={index} className={style.numbersContainerNumberButton}>
                  &#8230;
                </li>
              );
            }
            return (
              <button
                onClick={() => handleNumberClick(Number(item))}
                key={index}
                className={cn(
                  style.numbersContainerNumberButton,
                  currentIndex === Number(item) - 1 && style.activeButton
                )}
                type="button"
              >
                {item}
              </button>
            );
          })}
        </SwiperDisabledButtons>
      )}
    </div>
  );
};

export default SwiperWithNumbersButtons;
