import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import cn from "classnames";

import { Alert, Snackbar } from "@mui/material";
import { t } from "@/services/Locale/LocaleService";
import Input from "@/components/ui/Inputs/Input";
import Checkbox from "@/components/ui/Inputs/Checkbox";
import Select, { Options } from "@/components/ui/Inputs/Select";
import Textarea from "@/components/ui/Inputs/Textarea";

import isValidEmailFunc from "@/utils/validationEmail";
import { ContactSubject } from "@/services/Contact/types";
import { sendContactUsForm } from "@/services/Contact";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import style from "./Form.module.scss";

interface SelectOptions {
  text: string;
  value: ContactSubject | undefined;
  props?: Record<string, boolean>;
}

const Form = () => {
  const locale = getCookie("locale") ?? "en";

  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [isPolicy, setIsPolicy] = useState<boolean>(false);

  const [isValidEmail, setIsValidEmail] = useState<boolean>(false);

  const [snackbar, setSnackbar] = useState<boolean>(false);

  const handleCloseSnackbar = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setSnackbar(false);
  };

  const setFormData = () => {
    setEmail("");
    setSubject("");
    setDescription("");
    setIsPolicy(false);
  };

  const handleCheckboxChange = useCallback(() => {
    setIsPolicy((prev) => !prev);
  }, []);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleSelectChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      setSubject(event.target.value);
    },
    []
  );

  const handleTextareaHandle = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setDescription(event.target.value);
  };

  const disableSumbitButton =
    isPolicy === false ||
    email.length === 0 ||
    subject === "" ||
    description.length === 0;

  useEffect(() => {
    if (email.length > 0) {
      if (isValidEmailFunc(email)) {
        setIsValidEmail(false);
      } else {
        setIsValidEmail(true);
      }
    } else {
      setIsValidEmail(false);
    }
  }, [email]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await sendContactUsForm({
        email,
        subject: subject as ContactSubject,
        description,
      });

      setSnackbar(true);
      setFormData();
    } catch (error) {
      // eslint-disable-next-line
      // console.log("res: ", error);
      throw new Error(error as string);
    }
  };

  const options = [
    {
      text: "",
      value: undefined,
      props: { disabled: true, hidden: true },
    },
    {
      text: t("Contact.form.select.options.item2"),
      value: "general_inquiries",
    },
    {
      text: t("Contact.form.select.options.item3"),
      value: "product_inquiries",
    },
    {
      text: t("Contact.form.select.options.item4"),
      value: "technical_support",
    },
    {
      text: t("Contact.form.select.options.item5"),
      value: "account_assistance",
    },
    {
      text: t("Contact.form.select.options.item6"),
      value: "billing_payments",
    },
    {
      text: t("Contact.form.select.options.item7"),
      value: "feedback_suggestions",
    },
    {
      text: t("Contact.form.select.options.item8"),
      value: "other",
    },
  ] as SelectOptions[];

  return (
    <div className={style.form}>
      <h2>{t("Contact.form.header")}</h2>
      <form onSubmit={handleSubmit}>
        <div className={style.formElement}>
          <label htmlFor="email">{t("Contact.form.email.label")}</label>
          <Input
            name="email"
            type="email"
            id="email"
            value={email}
            error={isValidEmail}
            errorMessage={t("TryForFreeSection.email-invalid")}
            onChange={handleInputChange}
            placeholder={t("Contact.form.email.placeholder")}
          />
        </div>
        <div className={style.formElement}>
          <label htmlFor="subject">{t("Contact.form.select.label")}</label>
          <Select
            value={subject}
            onChange={handleSelectChange}
            id="subject"
            options={options as Options[]}
            placeholder="Subject"
          />
        </div>
        <div className={style.formElement}>
          <label htmlFor="description">
            {t("Contact.form.textarea.label")}
          </label>
          <Textarea
            value={description}
            onChange={handleTextareaHandle}
            id="description"
            placeholder={t("Contact.form.textarea.placeholder")}
          />
        </div>
        <div className={style.policy}>
          <Checkbox
            id="policy"
            name="policy"
            onChange={handleCheckboxChange}
            checked={isPolicy}
          />
          <label htmlFor="policy">
            {t("Contact.form.policy.text")}
            <Link
              // For test
              href={`https://hyperhub.opserver.store/terms?lang=${locale}`}
              // For prod
              // href={`https://dashboard.hyperhub.ai/terms?lang=${locale}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t("Contact.form.policy.link_1")}
            </Link>
            {t("Contact.form.policy.and")}
            <Link
              // For test
              href={`https://hyperhub.opserver.store/policy?lang=${locale}`}
              // For prod
              // href={`https://dashboard.hyperhub.ai/policy?lang=${locale}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t("Contact.form.policy.link_2")}
            </Link>
          </label>
        </div>
        <button
          className={cn("button", disableSumbitButton && "button-disabled")}
          type="submit"
          disabled={disableSumbitButton}
        >
          {t("Contact.form.policy.button")}
        </button>
      </form>
      <Snackbar
        anchorOrigin={{ horizontal: "right", vertical: "top" }}
        open={snackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        className={style.snackbar}
      >
        <Alert
          className={style.snackbarAlert}
          onClose={handleCloseSnackbar}
          severity="success"
          variant="filled"
          sx={{
            width: "100%",
            "& .MuiButtonBase-root": {
              width: "auto",
            },
          }}
        >
          {t("Contact.form.snackbar")}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Form;
