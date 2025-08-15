import style from "./ContactSection.module.scss";
import Form from "./Form/Form";
import Contacts from "./Contacts/Contacts";

const ContactSection = () => (
  <section className={style.contactSection} id="contact-us">
    <main className={style.formContainer}>
      <Form />
      <Contacts />
    </main>
  </section>
);

export default ContactSection;
