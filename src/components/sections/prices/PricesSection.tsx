// "use client";
import React, { useState } from "react";
import Image from "next/image";

import cn from "classnames";

import ButtonLink from "@/components/ui/buttons/buttonLink/ButtonLink";

import { t } from "@/services/Locale/LocaleService";
import { acceptLinks } from "@/constants/prices";
import Icons from "@/components/ui/Icons/Icons";
import Tabs from "@/components/ui/tabs/Tabs";
import Tab from "@/components/ui/tabs/Tab";
import { TabsValue } from "@/constants/tab";
import style from "./pricesSection.module.scss";

const PricesSection: React.FC = () => {
  const [isYear, setIsYear] = useState(false);

  const [tabValue, setTabValue] = useState<TabsValue>(TabsValue.SalesBooster);

  const handleSwitcher = () => {
    setIsYear(!isYear);
  };

  return (
    <section className={style.prices}>
      <div className="container">
        <div className={style.pricesWrap}>
          <h1>{t("PricesSection.title")}</h1>
          <p>{t("PricesSection.choose-product")}</p>

          <Tabs getTabValue={setTabValue}>
            {/* Sale booster tab */}
            <Tab
              label={t("PricesSection.sale-booster.title")}
              icon="/svg/saleBoosterTab.svg"
            >
              <div
                onClick={handleSwitcher}
                className={style.switcher}
                aria-hidden="true"
              >
                <span
                  className={cn(
                    style.switcherText,
                    !isYear && style.switcherTextActive
                  )}
                >
                  {t("PricesSection.monthly")}
                </span>
                <span
                  className={cn(
                    style.switcherText,
                    isYear && style.switcherTextActive
                  )}
                >
                  {t("PricesSection.yearly")}
                </span>
              </div>
              <div className={style.priceCards}>
                {!isYear && (
                  <div className={style.priceItem}>
                    <span>{t("PricesSection.sale-booster.free.title")}</span>
                    <h3>
                      {t("PricesSection.sale-booster.free.week.price")}
                      <span>
                        /{t("PricesSection.sale-booster.free.week.time")}
                      </span>
                    </h3>
                    <p>{t("PricesSection.sale-booster.free.week.generates")}</p>
                    <ButtonLink href="/try-for-free" modClass="button-prices">
                      {t("PricesSection.sale-booster.free.week.link")}
                    </ButtonLink>
                  </div>
                )}

                <div className={style.priceItem}>
                  <span>{t("PricesSection.sale-booster.lite.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.sale-booster.lite.month.price")
                      : t("PricesSection.sale-booster.lite.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.sale-booster.lite.month.time")
                        : t("PricesSection.sale-booster.lite.year.time")}
                    </span>
                  </h3>
                  <p>{t("PricesSection.sale-booster.lite.month.generates")}</p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.sale-booster.lite.month.link")}
                  </ButtonLink>
                </div>
                <div className={style.priceItem}>
                  <span>{t("PricesSection.sale-booster.pro.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.sale-booster.pro.month.price")
                      : t("PricesSection.sale-booster.pro.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.sale-booster.pro.month.time")
                        : t("PricesSection.sale-booster.pro.year.time")}
                    </span>
                  </h3>
                  <p>{t("PricesSection.sale-booster.pro.month.generates")}</p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.sale-booster.pro.month.link")}
                  </ButtonLink>
                  <Icons
                    className={style.priceItemSale}
                    type="best"
                    alt="best sale"
                    width={100}
                    height={100}
                  />
                </div>
                {/* <div className={style.priceItem}>
									<span>plus</span>
									<h3>
										{!isYear ? '$30' : '$500'}
										<span>/{!isYear ? 'month' : 'year'}</span>
									</h3>
									<p>500 Generates</p>
									<ButtonLink href={''} modClass='button-prices-buy'>
										Buy
									</ButtonLink>
								</div> */}
                <div className={style.priceItem}>
                  <span>{t("PricesSection.sale-booster.ultimate.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.sale-booster.ultimate.month.price")
                      : t("PricesSection.sale-booster.ultimate.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.sale-booster.ultimate.month.time")
                        : t("PricesSection.sale-booster.ultimate.year.time")}
                    </span>
                  </h3>
                  <p>
                    {t("PricesSection.sale-booster.ultimate.month.generates")}
                  </p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.sale-booster.ultimate.month.link")}
                  </ButtonLink>
                  <Icons
                    className={style.priceItemSale}
                    type="popular"
                    alt="popular"
                    width={100}
                    height={100}
                  />
                </div>
                <div className={style.priceItem}>
                  <span>{t("PricesSection.sale-booster.unlimited.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.sale-booster.unlimited.month.price")
                      : t("PricesSection.sale-booster.unlimited.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.sale-booster.unlimited.month.time")
                        : t("PricesSection.sale-booster.unlimited.year.time")}
                    </span>
                  </h3>
                  <p>
                    {t("PricesSection.sale-booster.unlimited.month.generates")}
                  </p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.sale-booster.unlimited.month.link")}
                  </ButtonLink>
                  <Icons
                    className={style.priceItemSale}
                    type="top"
                    alt="top"
                    width={100}
                    height={100}
                  />
                </div>
              </div>
            </Tab>
            {/* Wizze chat tab */}
            <Tab
              label={t("PricesSection.wizze-chat.title")}
              icon="/svg/wizzeChatTab.webp"
            >
              <div
                onClick={handleSwitcher}
                className={style.switcher}
                aria-hidden="true"
              >
                <span
                  className={cn(
                    style.switcherText,
                    !isYear && style.switcherTextActive
                  )}
                >
                  {t("PricesSection.monthly")}
                </span>
                <span
                  className={cn(
                    style.switcherText,
                    isYear && style.switcherTextActive
                  )}
                >
                  {t("PricesSection.yearly")}
                </span>
              </div>
              <div className={style.priceCards}>
                {!isYear && (
                  <div className={style.priceItem}>
                    <span>{t("PricesSection.wizze-chat.free.title")}</span>
                    <h3>
                      {t("PricesSection.wizze-chat.free.week.price")}
                      <span>
                        /{t("PricesSection.wizze-chat.free.week.time")}
                      </span>
                    </h3>
                    <p>{t("PricesSection.wizze-chat.free.week.generates")}</p>
                    <ButtonLink href="/try-for-free" modClass="button-prices">
                      {t("PricesSection.wizze-chat.free.week.link")}
                    </ButtonLink>
                  </div>
                )}
                <div className={style.priceItem}>
                  <span>{t("PricesSection.wizze-chat.lite.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.wizze-chat.lite.month.price")
                      : t("PricesSection.wizze-chat.lite.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.wizze-chat.lite.month.time")
                        : t("PricesSection.wizze-chat.lite.year.time")}
                    </span>
                  </h3>
                  <p>{t("PricesSection.wizze-chat.lite.month.generates")}</p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.wizze-chat.lite.month.link")}
                  </ButtonLink>
                </div>
                <div className={style.priceItem}>
                  <span>{t("PricesSection.wizze-chat.standard.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.wizze-chat.standard.month.price")
                      : t("PricesSection.wizze-chat.standard.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.wizze-chat.standard.month.time")
                        : t("PricesSection.wizze-chat.standard.year.time")}
                    </span>
                  </h3>
                  <p>
                    {t("PricesSection.wizze-chat.standard.month.generates")}
                  </p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.wizze-chat.standard.month.link")}
                  </ButtonLink>
                </div>
                <div className={style.priceItem}>
                  <span>{t("PricesSection.wizze-chat.pro.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.wizze-chat.pro.month.price")
                      : t("PricesSection.wizze-chat.pro.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.wizze-chat.pro.month.time")
                        : t("PricesSection.wizze-chat.pro.year.time")}
                    </span>
                  </h3>
                  <p>{t("PricesSection.wizze-chat.pro.month.generates")}</p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.wizze-chat.pro.month.link")}
                  </ButtonLink>
                  <Icons
                    className={style.priceItemSale}
                    type="best"
                    alt="best sale"
                    width={100}
                    height={100}
                  />
                </div>
                <div className={style.priceItem}>
                  <span>{t("PricesSection.wizze-chat.elite.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.wizze-chat.elite.month.price")
                      : t("PricesSection.wizze-chat.elite.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.wizze-chat.elite.month.time")
                        : t("PricesSection.wizze-chat.elite.year.time")}
                    </span>
                  </h3>
                  <p>{t("PricesSection.wizze-chat.elite.month.generates")}</p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.wizze-chat.elite.month.link")}
                  </ButtonLink>
                  <Icons
                    className={style.priceItemSale}
                    type="popular"
                    alt="popular"
                    width={100}
                    height={100}
                  />
                </div>
                {/* <div className={style.priceItem}>
									<span>plus</span>
									<h3>
										{!isYear ? '$30' : '$500'}
										<span>/{!isYear ? 'month' : 'year'}</span>
									</h3>
									<p>500 Generates</p>
									<ButtonLink href={''} modClass='button-prices-buy'>
										Buy
									</ButtonLink>
								</div> */}
                <div className={style.priceItem}>
                  <span>{t("PricesSection.wizze-chat.ultimate.title")}</span>
                  <h3>
                    {!isYear
                      ? t("PricesSection.wizze-chat.ultimate.month.price")
                      : t("PricesSection.wizze-chat.ultimate.year.price")}
                    <span>
                      /
                      {!isYear
                        ? t("PricesSection.wizze-chat.ultimate.month.time")
                        : t("PricesSection.wizze-chat.ultimate.year.time")}
                    </span>
                  </h3>
                  <p>
                    {t("PricesSection.wizze-chat.ultimate.month.generates")}
                  </p>
                  <ButtonLink href="/try-for-free" modClass="button-prices-buy">
                    {t("PricesSection.wizze-chat.ultimate.month.link")}
                  </ButtonLink>
                  <Icons
                    className={style.priceItemSale}
                    type="top"
                    alt="top"
                    width={100}
                    height={100}
                  />
                </div>
              </div>
            </Tab>
            {/* Temporarily hidden */}
            {/* <Tab label={'CV Builder'} icon={personeTab.src}>
							<div onClick={handleSwitcher} className={style.switcher}>
								<span
									className={cn(
										style.switcherText,
										!isYear && style.switcherTextActive
									)}
								>
									{t('PricesSection.monthly')}
								</span>
								<span
									className={cn(
										style.switcherText,
										isYear && style.switcherTextActive
									)}
								>
									{t('PricesSection.yearly')}
								</span>
							</div>
							<div className={style.priceCards}>
								<div className={style.priceItem}>
									<span>{t('PricesSection.cv-builder.lite.title')}</span>
									<h3>
										{t('PricesSection.cv-builder.lite.week.price')}
										<span>/{t('PricesSection.cv-builder.lite.week.time')}</span>
									</h3>
									<p>{t('PricesSection.cv-builder.lite.week.generates')}</p>
									<ButtonLink href={'/try-for-free'} modClass='button-prices'>
										{t('PricesSection.cv-builder.lite.week.link')}
									</ButtonLink>
								</div>

								<div className={style.priceItem}>
									<span>{t('PricesSection.cv-builder.pro.title')}</span>
									<h3>
										{!isYear
											? t('PricesSection.cv-builder.pro.month.price')
											: t('PricesSection.cv-builder.pro.year.price')}
										<span>
											/
											{!isYear
												? t('PricesSection.cv-builder.pro.month.time')
												: t('PricesSection.cv-builder.pro.year.time')}
										</span>
									</h3>
									<p>{t('PricesSection.cv-builder.pro.month.generates')}</p>
									<ButtonLink
										href={'/try-for-free'}
										modClass='button-prices-buy'
									>
										{t('PricesSection.cv-builder.pro.month.link')}
									</ButtonLink>
									<Image
										className={style.priceItemSale}
										src={popular}
										alt='popular'
										width={100}
										height={100}
									/>
								</div>
								<div className={style.priceItem}>
									<span>{t('PricesSection.cv-builder.unlimited.title')}</span>
									<h3>
										{!isYear
											? t('PricesSection.cv-builder.unlimited.month.price')
											: t('PricesSection.cv-builder.unlimited.year.price')}
										<span>
											/
											{!isYear
												? t('PricesSection.cv-builder.unlimited.month.time')
												: t('PricesSection.cv-builder.unlimited.year.time')}
										</span>
									</h3>
									<p>
										{t('PricesSection.cv-builder.unlimited.month.generates')}
									</p>
									<ButtonLink
										href={'/try-for-free'}
										modClass='button-prices-buy'
									>
										{t('PricesSection.cv-builder.unlimited.month.link')}
									</ButtonLink>
									<Image
										className={style.priceItemSale}
										src={top}
										alt='top'
										width={100}
										height={100}
									/>
								</div>
							</div>
						</Tab>
						<Tab label='Doc Processing' icon={arrowTab.src}>
							<div onClick={handleSwitcher} className={style.switcher}>
								<span
									className={cn(
										style.switcherText,
										!isYear && style.switcherTextActive
									)}
								>
									{t('PricesSection.monthly')}
								</span>
								<span
									className={cn(
										style.switcherText,
										isYear && style.switcherTextActive
									)}
								>
									{t('PricesSection.yearly')}
								</span>
							</div>
							<div className={style.priceCards}>
								<div className={style.priceItem}>
									<span>{t('PricesSection.cv-builder.lite.title')}</span>
									<h3>
										{t('PricesSection.cv-builder.lite.week.price')}
										<span>/{t('PricesSection.cv-builder.lite.week.time')}</span>
									</h3>
									<p>{t('PricesSection.cv-builder.lite.week.generates')}</p>
									<ButtonLink href={'/try-for-free'} modClass='button-prices'>
										{t('PricesSection.cv-builder.lite.week.link')}
									</ButtonLink>
								</div>

								<div className={style.priceItem}>
									<span>{t('PricesSection.cv-builder.pro.title')}</span>
									<h3>
										{!isYear
											? t('PricesSection.cv-builder.pro.month.price')
											: t('PricesSection.cv-builder.pro.year.price')}
										<span>
											/
											{!isYear
												? t('PricesSection.cv-builder.pro.month.time')
												: t('PricesSection.cv-builder.pro.year.time')}
										</span>
									</h3>
									<p>{t('PricesSection.cv-builder.pro.month.generates')}</p>
									<ButtonLink
										href={'/try-for-free'}
										modClass='button-prices-buy'
									>
										{t('PricesSection.cv-builder.pro.month.link')}
									</ButtonLink>
									<Image
										className={style.priceItemSale}
										src={popular}
										alt='popular'
										width={100}
										height={100}
									/>
								</div>
								<div className={style.priceItem}>
									<span>{t('PricesSection.cv-builder.unlimited.title')}</span>
									<h3>
										{!isYear
											? t('PricesSection.cv-builder.unlimited.month.price')
											: t('PricesSection.cv-builder.unlimited.year.price')}
										<span>
											/
											{!isYear
												? t('PricesSection.cv-builder.unlimited.month.time')
												: t('PricesSection.cv-builder.unlimited.year.time')}
										</span>
									</h3>
									<p>
										{t('PricesSection.cv-builder.unlimited.month.generates')}
									</p>
									<ButtonLink
										href={'/try-for-free'}
										modClass='button-prices-buy'
									>
										{t('PricesSection.cv-builder.unlimited.month.link')}
									</ButtonLink>
									<Image
										className={style.priceItemSale}
										src={top}
										alt='top'
										width={100}
										height={100}
									/>
								</div>
							</div>
						</Tab> */}
          </Tabs>
          <div className={style.pricesWarning}>
            <Icons type="warning" alt="warning" width={20} height={20} />
            <p>
              {tabValue === TabsValue.WizzeChat
                ? t("PricesSection.pricesWarning.wizzeText")
                : t("PricesSection.pricesWarning.text")}
            </p>
          </div>

          <div className={style.pricesInfo}>
            <div className={style.pricesWeAccept}>
              <span>{t("PricesSection.pricesInfo.accept")}</span>
              {acceptLinks.map(({ alt, height, src, width }) => (
                <Image
                  key={alt}
                  className={style.pricesWeAcceptCard}
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  // layout="fill"
                  // objectFit="cover"
                  quality={100}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricesSection;
