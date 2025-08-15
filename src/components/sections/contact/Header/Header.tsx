import { t } from "@/services/Locale/LocaleService";
import style from "./Header.module.scss";

const Header = () => (
  <div className={style.header}>
    <h1>
      {t("Contact.header.text")}
      <b>{t("Contact.header.bold")}</b>
    </h1>
    <p>{t("Contact.header.description")}</p>
  </div>
);

export default Header;
