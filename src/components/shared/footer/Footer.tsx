"use client";

import React from "react";

import Link from "next/link";

import { t } from "@/services/Locale/LocaleService";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import {
  companyLinks,
  policyLinks,
  servicesLinks,
  socialLinks,
} from "@/constants/footer";
import Icons, { IconsType } from "@/components/ui/Icons/Icons";
import style from "./footer.module.scss";

const Footer: React.FC = () => {
  const locale = getCookie("locale") ?? "en";

  const termsLinks = policyLinks(locale);

  return (
    <footer className={style.footer}>
      <div className="container">
        <div className={style.footerWrap}>
          <div className={style.footerWrapFirst}>
            <div className={style.footerItem}>
              <div className={style.imageWrap}>
                <Icons
                  className={style.image}
                  type="logotype"
                  width={149}
                  height={51}
                  alt=""
                />
              </div>
              <div className={style.addresDesctop}>
                <ul className={style.list}>
                  {termsLinks.map(({ href, text }) => (
                    <li key={href}>
                      <Link className={style.listLink} href={href}>
                        {t(text)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={style.footerItem}>
              <h3 className={style.footerItemTitle}>{t("Footer.company")}</h3>
              <ul className={style.list}>
                {companyLinks.map(({ href, text }) => (
                  <li key={href}>
                    <Link
                      className={style.listLink}
                      href={href}
                      locale={locale}
                    >
                      {t(text)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={style.footerItem}>
              <h3 className={style.footerItemTitle}>{t("Footer.services")}</h3>
              <ul className={style.list}>
                {servicesLinks.map(({ href, text }) => (
                  <li key={href}>
                    <Link
                      className={style.listLink}
                      href={href}
                      locale={locale}
                    >
                      {t(text)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={style.footerWrapSecond}>
            <div className={style.footerItem}>
              <div className={style.socialWrap}>
                {socialLinks.map(({ type, alt }) => (
                  <Link className={style.socialLink} href="/" key={alt}>
                    <div className={style.socialIconWrap}>
                      <Icons
                        className={style.socialIcon}
                        type={type as IconsType}
                        alt={alt}
                        width={24}
                        height={24}
                      />
                    </div>
                  </Link>
                ))}
              </div>
              <div className={style.addresMobile}>
                <ul className={style.list}>
                  {termsLinks.map(({ href, text }) => (
                    <li key={href}>
                      <Link className={style.listLink} href={href}>
                        {t(text)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
