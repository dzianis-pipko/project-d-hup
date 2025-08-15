import Icons, { IconsType } from "@/components/ui/Icons/Icons";
import { t } from "@/services/Locale/LocaleService";
import style from "./ShareArticleGray.module.scss";

const ShareArticleGray = () => {
  const icons = [
    { type: "greyFacebook" },
    { type: "greyLinkedin" },
    { type: "greyTwitter" },
  ];

  return (
    <div id="share article" className={style.articleWarp}>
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
    </div>
  );
};

export default ShareArticleGray;
