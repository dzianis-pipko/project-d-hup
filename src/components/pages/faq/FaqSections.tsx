import Questions from "@/components/shared/questions/Questions";
import { t } from "@/services/Locale/LocaleService";
import style from "./Faq.module.scss";

const FAQComponentSection = () => {
  const firstQuestions = Array.from({ length: 3 }).map((_, index) => {
    let currentIndex = 1;
    currentIndex += index;

    return {
      title: t(`FAQSection.questions.part1.question${[currentIndex]}.title`),
      content: t(
        `FAQSection.questions.part1.question${[currentIndex]}.content`
      ),
    };
  });

  const secondQuestions = Array.from({ length: 7 }).map((_, index) => {
    let currentIndex = 1;
    currentIndex += index;

    return {
      title: t(`FAQSection.questions.part2.question${[currentIndex]}.title`),
      content: t(
        `FAQSection.questions.part2.question${[currentIndex]}.content`
      ),
    };
  });

  return (
    <section className={style.faqWrap}>
      <div className="container">
        <h1>{t("FAQSection.title")}</h1>
        <section className={style.description}>
          <div>
            <p>{t("FAQSection.description")}</p>
          </div>
        </section>
        <section className={style.questionWrap}>
          <div>
            <h2 className={style.title}>
              {t("FAQSection.questions.part1.title")}
            </h2>
            <Questions isHome questions={firstQuestions} isPage />
          </div>
          <div>
            <h2 className={style.title}>
              {t("FAQSection.questions.part2.title")}
            </h2>
            <Questions isHome questions={secondQuestions} isPage />
          </div>
        </section>
      </div>
    </section>
  );
};

export default FAQComponentSection;
