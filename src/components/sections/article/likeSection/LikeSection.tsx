/* eslint-disable react/no-array-index-key */
import { Swiper, SwiperSlide } from "swiper/react";
import cn from "classnames";
import "swiper/css";
import "swiper/css/navigation";

import Link from "next/link";
import { t } from "@/services/Locale/LocaleService";
import { useSmallScreen } from "@/hooks/useSmallScreen";
import BlogItem from "@/components/shared/blogItem/BlogItem";
import SwiperNavButtons from "@/components/shared/swiperNavButtons/SwiperNavButtons";
import { Posts } from "@/types/Blog";
import style from "./LikeSection.module.scss";

const LikeSection = ({ posts }: { posts: Posts[] }) => {
  const isSmallScreen = useSmallScreen(990);

  return (
    <section id="like-section" className={style.likeWrap}>
      <Swiper
        loop
        slidesPerView={isSmallScreen ? 1 : 2}
        className={cn(style.swiper, "mySwiper")}
      >
        <div className={style.likeWrapHeaderWrap}>
          <h1>
            {t("Blog.likeSection.header.part1")}
            <span>{t("Blog.likeSection.header.part2")}</span>
          </h1>
          {!isSmallScreen && <SwiperNavButtons />}
        </div>

        {posts?.concat(posts).map((item, index) => (
          <SwiperSlide key={index} className={style.swiperSlide}>
            <Link href={`/blog/${item.slug}`}>
              <BlogItem post={item} />
            </Link>
          </SwiperSlide>
        ))}
        {isSmallScreen && <SwiperNavButtons />}
      </Swiper>
    </section>
  );
};

export default LikeSection;
