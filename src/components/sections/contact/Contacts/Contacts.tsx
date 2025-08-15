import { t } from "@/services/Locale/LocaleService";
import style from "./Contacts.module.scss";
import SocialSection from "./SocialSection";

const Contacts = () => {
  const contacts = [
    {
      header: t("Contact.contacts.email.header"),
      text: t("Contact.contacts.email.text"),
    },
    {
      header: t("Contact.contacts.phone.header"),
      text: t("Contact.contacts.phone.text"),
    },
    {
      header: t("Contact.contacts.address.header"),
      text: t("Contact.contacts.address.text"),
    },
  ];

  return (
    <div className={style.contacts}>
      <h2>{t("Contact.contacts.header")}</h2>
      <div className={style.contactsContainer}>
        {contacts.map((item) => (
          <div key={item.text} className={style.contactsItem}>
            <p>{item.header}</p>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
      <SocialSection />
    </div>
  );
};

export default Contacts;
