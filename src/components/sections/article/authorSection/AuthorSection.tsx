import Image from "next/image";
import style from "./AuthorSection.module.scss";
import ShareArticleGray from "../shareArticle/ShareArticleGray";

const AuthorSection = ({ name, job }: { name: string; job: string }) => (
  <section id="author-section" className={style.authorWarning}>
    <div>
      <Image
        className={style.authorWarningIcon}
        src="/images/blogs/blog-profile.webp"
        alt="warning"
        width={100}
        height={100}
      />
      <span>
        <p>{name}</p>
        <p>{job}</p>
      </span>
    </div>
    <ShareArticleGray />
  </section>
);

export default AuthorSection;
