/* eslint-disable react/no-danger */
import style from "./BlogHeader.module.scss";
import ShareArticle from "../shareArticle/ShareArticle";

const BlogHeader = ({ header, date }: { header: string; date: string }) => (
  <section className={style.blogHeader}>
    <div>
      <h1
        dangerouslySetInnerHTML={{
          __html: header as string,
        }}
      />
      <p className={style.date}>{date}</p>
    </div>
    <ShareArticle />
  </section>
);

export default BlogHeader;
