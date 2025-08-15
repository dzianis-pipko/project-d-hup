import Icons, { IconsType } from "@/components/ui/Icons/Icons";
import { t } from "@/services/Locale/LocaleService";
import style from "./ShareArticle.module.scss";

const ShareArticle = () => {
  const icons = [
    { type: "facebook" },
    { type: "linkedin" },
    { type: "twitter" },
  ];

  return (
    <section id="share article" className={style.sectionContainer}>
      <div className={style.title}>{t("ShareArticle.title")}</div>
      <div className={style.icons}>
        {icons.map(({ type }) => (
          <Icons
            type={type as IconsType}
            alt="home icon"
            priority
            key={type}
            width={49}
            height={49}
          />
        ))}
      </div>
    </section>
  );
};

export default ShareArticle;
