"use client";

import React, { useEffect, useState } from "react";
import cn from "classnames";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { t } from "@/services/Locale/LocaleService";
import { setCookie } from "@/facades/Cookie/CookieFacade.server";
import { defineLocale } from "@/services/Locale/LocaleService.client";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import Icons from "@/components/ui/Icons/Icons";
import MenuButton from "@/components/ui/buttons/menu/MenuButton";

import style from "./header.module.scss";
import LoginLink from "./components/LoginLink";
import LocaliesButtons from "./components/LocaliesButtons";

const Header: React.FC = () => {
  const [isPanelOpen, setPanelOpen] = useState<boolean>(false);

  const [close, setClose] = useState<boolean>(false);

  const pathname = usePathname();

  const isHome = pathname === "/";

  const isHideTryForFreeDesctop = pathname.includes("try-for-free");

  const router = useRouter();

  const isLangFromUrl = pathname.includes("vi") ? "vi" : "en";

  const locale = getCookie("locale") ?? isLangFromUrl;

  const togglePanel = () => {
    setPanelOpen(!isPanelOpen);
    setClose(false);
  };

  const closePanel = () => {
    setPanelOpen(false);
    setClose(true);
  };

  const handleEnChange = () => {
    setCookie("locale", "en");

    defineLocale();

    closePanel();
  };

  const handleViChange = () => {
    setCookie("locale", "vi");
    defineLocale();

    closePanel();
  };

  useEffect(() => {
    const path = locale === "en" ? pathname.replace("/vi", "") : pathname;

    if (path.length > 0) {
      router.replace(path);
    } else {
      router.replace("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const scrollToSection = (
    sectionId: string,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={cn(style.header)}>
      <Image
        className={style.headerDecorIcon}
        src="/svg/decorative-grid.svg"
        alt="decorGrid"
        priority
        width={10}
        height={10}
      />
      {/* For desktop */}
      <div className="container">
        <nav className={cn(style.headerNav)}>
          <div className={style.LogoWrap}>
            <Link href="/" className={style.logoIconWrap} onClick={closePanel}>
              <Icons
                className={style.logoIconWrap}
                type="logotype"
                alt="logo"
                width={10}
                height={10}
              />
            </Link>
            <MenuButton
              togglePanel={togglePanel}
              isPanelOpen={isPanelOpen}
              isHideTryForFreeDesctop={isHideTryForFreeDesctop}
            />
          </div>
          <ul className={style.list}>
            <li
              className={cn(
                style.listItem,
                locale === "vi" && style.listItemVi
              )}
            >
              <Link
                className={cn(style.link)}
                href={isHome ? "/" : `/products`}
                onClick={(e) => {
                  closePanel();
                  if (isHome) {
                    scrollToSection("products", e);
                  }
                }}
                locale={locale}
              >
                {t("Header.products")}
              </Link>
            </li>
            <li
              className={cn(
                style.listItem,
                locale === "vi" && style.listItemVi
              )}
            >
              <Link
                className={cn(style.link)}
                href="/prices"
                // onClick={closePanel}
                locale={locale}
              >
                {t("Header.prices")}
              </Link>
            </li>
            <li
              className={cn(
                style.listItem,
                locale === "vi" && style.listItemVi
              )}
            >
              <Link
                className={cn(style.link)}
                href="/faq"
                locale={locale}
                // onClick={closePanel}
              >
                {t("Header.faq")}
              </Link>
            </li>
            <li className={cn(style.listItem, style.listItemLogoIn)}>
              <LoginLink
                locale={locale}
                closePanel={closePanel}
                className={cn(style.link, style.linkLogIn)}
              />
            </li>
          </ul>
          <LocaliesButtons
            className={cn(
              style.localises
              // locale === "vi" && style.localisesVi
            )}
            locale={locale}
            handleEnChange={handleEnChange}
            handleViChange={handleViChange}
          />
          <div
            className={cn(
              style.rightContent,
              isHideTryForFreeDesctop && style.rightContentModFlexEnd
            )}
          >
            <LoginLink
              locale={locale}
              closePanel={closePanel}
              className={style.linkLogIn}
            />
            {!isHideTryForFreeDesctop && (
              <Link
                className={style.buttonLink}
                href="/try-for-free"
                onClick={closePanel}
              >
                <div className={style.buttonWrap}>
                  <span className={style.buttonText}>
                    {t("Header.try-for-free")}
                  </span>
                  <Icons
                    className={style.buttonIcon}
                    type="arrowWhite"
                    alt="arrow"
                    width={10}
                    height={10}
                  />
                </div>
              </Link>
            )}
          </div>
        </nav>
      </div>
      {/* For mobile menu */}
      <div
        className={cn(
          style.listClosed,
          isPanelOpen && style.listOpen,
          close && style.listClosedWithoudAnimation
        )}
      >
        <div className="container">
          <div className={cn(style.rightContent, style.listButton)}>
            <Link
              className={style.buttonLink}
              href="/try-for-free"
              onClick={closePanel}
            >
              <div className={style.buttonWrap}>
                <span className={style.buttonText}>
                  {t("Header.try-for-free")}
                </span>
                <Icons
                  className={style.buttonIcon}
                  type="arrowWhite"
                  alt="arrow"
                  width={10}
                  height={10}
                />
              </div>
            </Link>
          </div>
          <ul className={style.listMobile}>
            <li className={cn(style.listItemMobile)}>
              <Link
                className={cn(style.linkMobile)}
                href={isHome ? "/" : `/products`}
                onClick={(e) => {
                  closePanel();
                  if (isHome) {
                    scrollToSection("products", e);
                  }
                }}
                locale={locale}
              >
                {t("Header.products")}
              </Link>
            </li>
            <li className={cn(style.listItemMobile)}>
              <Link
                className={cn(style.linkMobile)}
                href="/prices"
                onClick={closePanel}
                locale={locale}
              >
                {t("Header.prices")}
              </Link>
            </li>
            <li className={cn(style.listItemMobile)}>
              <Link
                className={cn(style.linkMobile)}
                href="/faq"
                locale={locale}
                onClick={closePanel}
              >
                {t("Header.faq")}
              </Link>
            </li>
            <li className={style.listItemMobile}>
              <LoginLink
                locale={locale}
                closePanel={closePanel}
                className={style.linkMobile}
              />
            </li>
          </ul>
          <LocaliesButtons
            className={style.localises__Panel}
            locale={locale}
            handleEnChange={handleEnChange}
            handleViChange={handleViChange}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
