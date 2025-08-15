import { useSwiper } from "swiper/react";
import Icons from "@/components/ui/Icons/Icons";
import style from "./SwiperNavButtons.module.scss";

const SwiperNavButtons = () => {
  const swiper = useSwiper();

  return (
    <div className={style.navContainer}>
      <button
        onClick={() => swiper.slidePrev()}
        aria-hidden="true"
        type="button"
      >
        <Icons type="arrowBlack" alt="arrowBlack" width={24} height={24} />
      </button>
      <button
        onClick={() => swiper.slideNext()}
        aria-hidden="true"
        type="button"
      >
        <Icons type="arrowBlack" alt="arrowBlack" width={24} height={24} />
      </button>
    </div>
  );
};

export default SwiperNavButtons;
