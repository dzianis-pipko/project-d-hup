import React from "react";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

import "./slider.css";
import cn from "classnames";

import { t } from "@/services/Locale/LocaleService";
import style from "./slider.module.scss";

interface ISlider {
  isSliderTextMargin?: boolean;
}

const Slider: React.FC<ISlider> = ({ isSliderTextMargin }) => (
  <Swiper
    spaceBetween={30}
    // loop={true}
    pagination={{
      clickable: true,
      el: ".swiper-pagination",
    }}
    modules={[Autoplay, Pagination]}
    autoplay={{
      delay: 3000,
      disableOnInteraction: false,
    }}
    // className="mySwiper"
    className={style.mySwiper}
  >
    <SwiperSlide>
      <div className={style.sliderWrap}>
        <div className={style.slide}>
          <div className={style.left}>
            <Image
              className={style.image}
              // src="/images/10m.jpg"
              src="/images/1.png"
              width={72}
              height={72}
              alt="icon"
            />
          </div>
          <div className={style.right}>
            <p
              className={cn(style.desc, isSliderTextMargin && style.descMargin)}
            >
              {t("Slider.slide1.text")}
            </p>
            {/* <p className={style.company}>Microsoft</p> */}
          </div>
        </div>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div className={style.sliderWrap}>
        <div className={style.slide}>
          <div className={style.left}>
            <Image
              className={style.image}
              // src="/images/31m.jpg"
              src="/images/2.png"
              width={72}
              height={72}
              alt="icon"
            />
          </div>
          <div className={style.right}>
            <p
              className={cn(style.desc, isSliderTextMargin && style.descMargin)}
            >
              {t("Slider.slide2.text1")}{" "}
              <a href="https://hyperhub.ai/" target="_blank">
                {t("Slider.slide2.link")}
              </a>{" "}
              {t("Slider.slide2.text2")}
            </p>
            {/* <p className={style.company}>Microsoft</p> */}
          </div>
        </div>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div className={style.sliderWrap}>
        <div className={style.slide}>
          <div className={style.left}>
            <Image
              className={style.image}
              // src="/images/32m.jpg"
              src="/images/3.png"
              width={72}
              height={72}
              alt="icon"
            />
          </div>
          <div className={style.right}>
            <p
              className={cn(style.desc, isSliderTextMargin && style.descMargin)}
            >
              {t("Slider.slide3.text")}
            </p>
            {/* <p className={style.company}>Microsoft</p> */}
          </div>
        </div>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div className={style.sliderWrap}>
        <div className={style.slide}>
          <div className={style.left}>
            <Image
              className={style.image}
              // src="/images/35w.jpg"
              src="/images/4.png"
              width={72}
              height={72}
              alt="icon"
            />
          </div>
          <div className={style.right}>
            <p
              className={cn(style.desc, isSliderTextMargin && style.descMargin)}
            >
              {t("Slider.slide4.text")}
            </p>
            {/* <p className={style.company}>Microsoft</p> */}
          </div>
        </div>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div className={style.sliderWrap}>
        <div className={style.slide}>
          <div className={style.left}>
            <Image
              className={style.image}
              // src="/images/39w.jpg"
              src="/images/5.png"
              width={72}
              height={72}
              alt="icon"
            />
          </div>
          <div className={style.right}>
            <p
              className={cn(style.desc, isSliderTextMargin && style.descMargin)}
            >
              {t("Slider.slide5.text")}
            </p>
            {/* <p className={style.company}>Microsoft</p> */}
          </div>
        </div>
      </div>
    </SwiperSlide>
    {/* <SwiperSlide>
          <div className={style.sliderWrap}>
            <div className={style.slide}>
              <div className={style.left}>
                <Image className={style.image} src={icon} alt="icon" />
              </div>
              <div className={style.right}>
                <p className={style.desc}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Aenean euismod bibendum laoreet.
                </p>
                <p className={style.company}>Microsoft</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={style.sliderWrap}>
            <div className={style.slide}>
              <div className={style.left}>
                <Image className={style.image} src={icon} alt="icon" />
              </div>
              <div className={style.right}>
                <p className={style.desc}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Aenean euismod bibendum laoreet.
                </p>
                <p className={style.company}>Microsoft</p>
              </div>
            </div>
          </div>
        </SwiperSlide> */}

    <div className="swiper-pagination" />
  </Swiper>
);

export default Slider;
