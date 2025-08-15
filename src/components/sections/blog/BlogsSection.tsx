import cn from "classnames";
import { t } from "@/services/Locale/LocaleService";

import { fetchPosts } from "@/services/Blogs/BlogsService";
import style from "./BlogsSection.module.scss";
import SliderSection from "./SliderSection/SliderSection";

const BlogsSection = async () => {
  const posts = await fetchPosts();

  return (
    <section>
      <div className={cn(style.blogsWrap)}>
        <h1>{t("Blog.title")}</h1>
        <SliderSection posts={posts} />
      </div>
    </section>
  );
};
export default BlogsSection;
