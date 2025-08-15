import cn from "classnames";
import { useSwiperData } from "@/hooks/useSwiperData";
import style from "./SwiperNavButtons.module.scss";

const SwiperDisabledButtons = ({
  children,
}: {
  children?: React.ReactNode;
}) => {
  const { swiper, currentIndex, swiperLength } = useSwiperData();

  return (
    <>
      <button
        type="button"
        onClick={() => swiper.slidePrev()}
        disabled={currentIndex === 0}
        className={cn(
          currentIndex === 0 && style.disabledArrowButton,
          style.arrowLeft
        )}
        aria-label="Left"
      />
      {children}
      <button
        type="button"
        onClick={() => swiper.slideNext()}
        disabled={currentIndex === swiperLength - 1}
        className={cn(
          currentIndex === swiperLength - 1 && style.disabledArrowButton,
          style.arrowRight
        )}
        aria-label="Right"
      />
    </>
  );
};

export default SwiperDisabledButtons;
