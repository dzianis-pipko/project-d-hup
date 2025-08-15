import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper/types";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";

import "./SalesBoosterSlider.css";
import cn from "classnames";
import Icons from "@/components/ui/Icons/Icons";
import style from "./SalesBoosterSlider.module.scss";

const SalesBoosterSlider = ({
  className,
  id,
}: {
  className?: string;
  id: string;
}) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [showNavigation, setShowNavigation] = useState(false);

  const handleTouchStart = () => {
    if (swiperRef.current?.autoplay.running) {
      swiperRef.current.autoplay.stop();
    }
  };

  const handleNavigationClick = (direction: "next" | "prev") => {
    if (swiperRef.current?.autoplay.running) {
      swiperRef.current.autoplay.stop();
    }

    if (direction === "next") {
      swiperRef.current?.slideNext();
    } else {
      swiperRef.current?.slidePrev();
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    direction: "next" | "prev"
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      handleNavigationClick(direction);
    }
  };

  return (
    <div
      className={className || style.sliderWrap}
      onMouseEnter={() => setShowNavigation(true)}
      onMouseLeave={() => setShowNavigation(false)}
    >
      <Swiper
        id={id}
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        speed={1000}
        effect="slide"
        loop
        watchSlidesProgress
        className={style.sliderWrapSwiper}
        // onSlideChange={() => {
        //   if (swiperRef.current && swiperRef.current.autoplay.running) {
        //     swiperRef.current.autoplay.stop();
        //   }
        // }}
        onTouchStart={handleTouchStart}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        navigation={{
          nextEl: ".sliderWrapSwiperButtonNext",
          prevEl: ".sliderWrapSwiperButtonPrev",
        }}
      >
        <SwiperSlide className={style.sliderWrapSwiperSlide}>
          <Image
            className={style.image}
            src="/images/saleBooster/sales-booster-1.png"
            alt="icon"
            layout="fill"
            objectFit="cover"
            quality={100}
          />
        </SwiperSlide>
        <SwiperSlide className={style.sliderWrapSwiperSlide}>
          <Image
            className={style.image}
            src="/images/saleBooster/sales-booster-2.png"
            alt="icon"
            layout="fill"
            objectFit="cover"
            quality={100}
          />
        </SwiperSlide>
        <SwiperSlide className={style.sliderWrapSwiperSlide}>
          <Image
            className={style.image}
            src="/images/saleBooster/sales-booster-3.png"
            alt="icon"
            layout="fill"
            objectFit="cover"
            quality={100}
          />
        </SwiperSlide>
        <div
          className={cn(
            style.sliderWrapSwiperButtonPrev,
            showNavigation ? style.show : style.hide
          )}
          onClick={() => handleNavigationClick("prev")}
          onKeyDown={(event) => handleKeyDown(event, "prev")}
          role="button"
          tabIndex={0}
          aria-label="Previous slide"
        >
          <Icons
            className={style.sliderWrapSwiperButtonPrevIcon}
            type="arrow"
            width={20}
            height={20}
            alt="arrow prev"
          />
        </div>
        <div
          className={cn(
            style.sliderWrapSwiperButtonNext,
            showNavigation ? style.show : style.hide
          )}
          onClick={() => handleNavigationClick("next")}
          onKeyDown={(event) => handleKeyDown(event, "next")}
          role="button"
          tabIndex={0}
          aria-label="Next slide"
        >
          <Icons
            className={style.sliderWrapSwiperButtonNextIcon}
            type="arrow"
            width={20}
            height={20}
            alt="arrow next"
          />
        </div>
      </Swiper>
    </div>
  );
};

export default SalesBoosterSlider;
