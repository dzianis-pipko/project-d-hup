import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import { useSmallScreen } from "./useSmallScreen";

export const useSwiperData = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const isSmallScreen = useSmallScreen(990);

  const [swiperLength, setSwiperLength] = useState<number>(0);

  const swiper = useSwiper();

  swiper.on("transitionStart", () => {
    setCurrentIndex(
      isSmallScreen ? swiper.activeIndex : swiper.activeIndex / 2
    );
    swiper.params.speed = 1000;
  });

  swiper.on("transitionEnd", () => {
    swiper.params.speed = 2000;
  });

  swiper.on("touchStart", () => {
    swiper.params.speed = 5000;
  });

  swiper.on("touchEnd", () => {
    swiper.params.speed = 2000;
  });

  useEffect(() => {
    setSwiperLength(swiper?.snapGrid?.length);
  }, [swiper.snapGrid.length, isSmallScreen]);

  const handleNumberClick = (index: number) => {
    // eslint-disable-next-line no-plusplus, no-param-reassign
    setCurrentIndex(--index);
    swiper.slideTo(isSmallScreen ? index : index * 2);
  };

  return {
    currentIndex,
    swiperLength,
    handleNumberClick,
    swiper,
    setSwiperLength,
  };
};
