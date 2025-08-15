"use client";

import React from "react";
import FAQSection from "@/components/sections/faq/FAQSection";
import ServiceSection from "@/components/sections/main/serviceSection/ServiceSection";
import SaleBoosterMainSection from "@/components/sections/saleBoster/saleBoosterMainSection/SaleBoosterMainSection";
import UnevenBlock from "@/components/shared/unevenBlock/UnevenBlock";
import AIDriven from "@/components/sections/main/ourProductsSection/aIDriven/AIDriven";
import OurProducts from "@/components/sections/main/ourProductsSection/ourProducts/OurProducts";
import AiSale from "@/components/sections/saleBoster/aiSale/AiSale";
import HowItWorks from "@/components/sections/saleBoster/howItWorks/HowItWorks";
import Benefits from "@/components/sections/saleBoster/benefits/Benefits";
import StartedTodaySection from "@/components/sections/main/startedTodaySection/StartedTodaySection";
import ForCompany from "@/components/sections/saleBoster/forCompany/ForCompany";
import Reviews from "@/components/sections/saleBoster/Reviews/Reviews";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";
import { t } from "@/services/Locale/LocaleService";

const Shopee: React.FC = () => (
  <main className="page-wrapper">
    <Breadcrumbs />
    <SaleBoosterMainSection
      isSaleBoosterItem
      title={t("Shopee.title")}
      isNeedGreed
    />
    <UnevenBlock
      contentPaddingStyle="unevenBlockContentPadding"
      isDecorTopBottom
    >
      <AIDriven
        titleCustomStyle="titleCustom"
        aIDrivenSectionMarginStyle="aIDrivenSectionMargin"
        showButtom={false}
        isDecor={false}
        isSliderTextMargin
      />
    </UnevenBlock>
    <Benefits />
    <AiSale />
    <HowItWorks
      isSaleBoosterItem
      isSaleBoosterItemTitle
      isSaleBoosterItemDesc
      isSaleBoosterItemMarginBottom
    />
    <ForCompany isForCompanyItem />
    <ServiceSection
      isHome={false}
      isServiceSectionMargin
      modClass="button-serviceSection"
      linkUrl="/try-for-free"
    />
    <UnevenBlock
      contentPaddingStyle="unevenBlockContentPaddingSecond"
      unevenBlockDecorRotateStyle="unevenBlockDecorRotateLeft"
      isDecorTopBottom
    >
      <OurProducts />
    </UnevenBlock>
    <Reviews />
    <StartedTodaySection linkUrl="/try-for-free" />
    <FAQSection isHome={false} />
  </main>
);

export default Shopee;
