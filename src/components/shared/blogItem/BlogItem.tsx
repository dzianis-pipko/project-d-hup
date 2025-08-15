import Image from "next/image";
import { Posts } from "@/types/Blog";
import { dateFormat } from "@/utils/dateFormat";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import style from "./BlogItem.module.scss";

export interface BlogItemProps {
  post: Posts;
}

const BlogItem: React.FC<BlogItemProps> = ({ post }) => {
  const locale = getCookie("locale") ?? "en";

  const imageUrl = post.content.rendered
    .split("<img")[1]
    ?.split("src=")[1]
    .split("alt=")[0]
    .split('"')[1];

  const date = dateFormat(post?.date as string, locale);

  return (
    <div className={style.blogItemWrap} aria-hidden="true">
      <div className={style.blogWrap}>
        <div className={style.blogWrapContainer}>
          <Image
            src={imageUrl || "/images/blogs/blog1.webp"}
            alt="Blog"
            width={200}
            height={170}
          />
          <div className={style.blogWrapContainerDescription}>
            <h2>{post.title.rendered}</h2>
            <span>{date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogItem;
