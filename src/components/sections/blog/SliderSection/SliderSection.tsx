"use client";

import cn from "classnames";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";

import { Grid, Pagination } from "swiper/modules";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSmallScreen } from "@/hooks/useSmallScreen";
import SwiperWithNumbersButtons from "@/components/shared/swiperNavButtons/SwiperWithNumbers";
import BlogItem from "@/components/shared/blogItem/BlogItem";
import { Posts } from "@/types/Blog";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import style from "../BlogsSection.module.scss";

const SliderSection = ({ posts }: { posts: Posts[] }) => {
  const locale = getCookie("locale") ?? "en";

  const [filteredPosts, setFilteredPosts] = useState<Posts[]>(posts);

  useEffect(() => {
    setFilteredPosts(
      posts.filter((item) =>
        locale === "en" ? item.lang === "en" : item.lang === "vi"
      )
    );
  }, [locale, posts]);

  const isSmallScreen = useSmallScreen(990);

  return (
    <Swiper
      slidesPerView={isSmallScreen ? 1 : 2}
      slidesPerGroup={isSmallScreen ? 1 : 2}
      grid={{
        rows: isSmallScreen ? 6 : 4,
        fill: "row",
      }}
      spaceBetween={0}
      speed={2000}
      modules={[Grid, Pagination]}
      className={cn(style.swiper, "mySwiper")}
    >
      {filteredPosts?.map((item) => (
        <SwiperSlide className={style.swiperSlide} key={item.id}>
          <Link href={`/blog/${item.slug}`}>
            <BlogItem post={item} />
          </Link>
        </SwiperSlide>
      ))}
      <SwiperWithNumbersButtons />
    </Swiper>
  );
};

export default SliderSection;
