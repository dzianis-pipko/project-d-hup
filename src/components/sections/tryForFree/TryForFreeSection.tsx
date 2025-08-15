// "use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import cn from "classnames";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  // DialogTitle,
  Slide,
} from "@mui/material";
import { TransitionProps } from "@mui/material/transitions";
import { t } from "@/services/Locale/LocaleService";

import isValidEmailFunc from "@/utils/validationEmail";
import { useSmallScreen } from "@/hooks/useSmallScreen";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import Icons from "@/components/ui/Icons/Icons";
import { sendRegistrationLink } from "@/services/Auth";
import Input from "@/components/ui/Inputs/Input";
import style from "./tryForFreeSection.module.scss";

const Transition = React.forwardRef(
  (
    props: TransitionProps & {
      // eslint-disable-next-line
      children: React.ReactElement<any, any>;
    },
    ref: React.Ref<unknown>
  ) => <Slide direction="up" ref={ref} {...props} />
);

Transition.displayName = "Transition";

const TryForFreeSection: React.FC = () => {
  const locale = (getCookie("locale") as TLocales) ?? "en";

  const [email, setEmail] = useState<string>("");

  const [isValidEmail, setIsValidEmail] = useState<boolean>(false);
  const [isTakenEmail, setIsTakenEmail] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [openModal, setOpenModal] = React.useState(false);

  const handleClose = () => {
    setOpenModal(false);
  };

  const isSmallScreen = useSmallScreen(990);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Simulate submission, replace it with actual API call

    setIsSubmitting(true);
    // setOpenModal(true);
    // setEmail("");
    try {
      await sendRegistrationLink({ email, locale });
      setOpenModal(true);
      setEmail("");
    } catch (error) {
      if ((error as Error).message === "422") {
        setIsTakenEmail(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (email.length > 0) {
      setIsValidEmail(isValidEmailFunc(email));
    }
  }, [email]);

  const inputError = () => {
    if (email.length > 0) {
      if (!isValidEmail) {
        return { error: true, text: "TryForFreeSection.email-invalid" };
      }
      if (isTakenEmail)
        return { error: true, text: "TryForFreeSection.email-taken" };
      if (isValidEmail) {
        return { error: false, text: "" };
      }
    }
    return { error: false, text: "" };
  };

  const conditionForSuccess =
    email.length > 0 && isValidEmail && style.inputWrapSuccess;

  return (
    <section className={style.tryForFree}>
      <div className="container">
        <div className={style.tryForFreeContainer}>
          <div className={cn(style.item, style.itemLeft)}>
            <h1>{t("TryForFreeSection.title")}</h1>
            <p>
              {t("TryForFreeSection.description.part1")}
              {!isSmallScreen && <br />}
              {t("TryForFreeSection.description.part2")}
            </p>
            <form onSubmit={handleSubmit}>
              <div>
                <Input
                  name="email"
                  type="email"
                  id="email"
                  value={email}
                  error={inputError()!.error}
                  className={cn(style.inputWrap, conditionForSuccess)}
                  errorMessage={t(inputError()!.text)}
                  onChange={handleChange}
                  placeholder={t("TryForFreeSection.email-placeholder")}
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting || !email.length}
                className={cn(!email.length && "button-disabled")}
              >
                {isSubmitting
                  ? t("TryForFreeSection.submitting")
                  : t("TryForFreeSection.continue")}
              </button>
            </form>
            <div className={style.isAccountWrap}>
              <p>{t("TryForFreeSection.have-account")}</p>
              <Link
                className={style.logInLink}
                // For test
                href={`https://hyperhub.opserver.store/login?lang=${locale}`}
                // For prod
                // href={`https://dashboard.hyperhub.ai/login?lang=${locale}`}
              >
                {t("TryForFreeSection.login")}
              </Link>
            </div>
          </div>
          <div className={cn(style.item, style.itemRight)}>
            <Icons
              className={style.itemRightLogo}
              type="saleBooster"
              alt="Sales Booster Icon"
              width={48}
              height={48}
            />
            <h2>
              {t("TryForFreeSection.install-description.part1")}
              <br />
              {t("TryForFreeSection.install-description.part2")}
            </h2>
            <Link
              className={style.itemRightLink}
              href="https://chromewebstore.google.com/detail/sale-booster/fffikkbahdlahheoedhanacdhbflnadj"
              target="_blank"
            >
              {!isSmallScreen && (
                <Icons
                  className={style.itemRightLinkIcon}
                  type="chrome"
                  alt="chrome Sales Booster"
                  width={50}
                  height={50}
                />
              )}
              <p>{t("TryForFreeSection.install-chrome-extension")}</p>
            </Link>
          </div>
        </div>
      </div>
      <Dialog
        open={openModal}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
        className={style.dialog}
        sx={{
          "& .MuiPaper-root": {
            borderRadius: "45px",
            padding: "40px 48px 30px 48px",
          },
          "@media (max-width: 580px)": {
            "& .MuiPaper-root": {
              padding: "40px 32px 30px 32px",
            },
          },
        }}
      >
        {/* <DialogTitle className={style.dialogTitle}>
          {t("TryForFreeSection.checkEmailTitle")}
        </DialogTitle> */}
        <DialogContent className={style.dialogContent}>
          <DialogContentText
            className={style.dialogContentText}
            id="alert-dialog-slide-description"
          >
            {t("TryForFreeSection.checkEmailText")}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button className={style.dialogAction} onClick={handleClose}>
            {t("TryForFreeSection.checkEmailAction")}
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  );
};

export default TryForFreeSection;
