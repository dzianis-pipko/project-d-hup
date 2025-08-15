"use client";

import React from "react";
import dynamic from "next/dynamic";
import SaleBoosterMainSection from "@/components/sections/saleBoster/saleBoosterMainSection/SaleBoosterMainSection";
import UnevenBlock from "@/components/shared/unevenBlock/UnevenBlock";
import AIDriven from "@/components/sections/main/ourProductsSection/aIDriven/AIDriven";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";
import style from "./saleBooster.module.scss";

const LazyHowItWorks = dynamic(
  () => import("@/components/sections/saleBoster/howItWorks/HowItWorks")
);
const LazyAiSale = dynamic(
  () => import("@/components/sections/saleBoster/aiSale/AiSale")
);
const LazySimpleUse = dynamic(
  () => import("@/components/sections/saleBoster/simpleUse/SimpleUse")
);
const LazyBenefits = dynamic(
  () => import("@/components/sections/saleBoster/benefits/Benefits")
);
const LazyForCompany = dynamic(
  () => import("@/components/sections/saleBoster/forCompany/ForCompany")
);
const LazyServiceSection = dynamic(
  () => import("@/components/sections/main/serviceSection/ServiceSection")
);
const LazyOurProducts = dynamic(
  () =>
    import(
      "@/components/sections/main/ourProductsSection/ourProducts/OurProducts"
    )
);
const LazyReviews = dynamic(
  () => import("@/components/sections/saleBoster/Reviews/Reviews")
);
const LazyStartedTodaySection = dynamic(
  () =>
    import("@/components/sections/main/startedTodaySection/StartedTodaySection")
);
const LazyFAQSection = dynamic(
  () => import("@/components/sections/faq/FAQSection")
);

const SaleBoster: React.FC = () => (
  <main className="page-wrapper">
    <Breadcrumbs />
    <SaleBoosterMainSection />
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
    <LazyHowItWorks isNeedGreed />
    <LazyAiSale />
    <LazySimpleUse />
    <LazyBenefits />
    <LazyForCompany />
    <LazyServiceSection
      isHome={false}
      isServiceSectionMargin
      modClass="button-serviceSection"
      linkUrl="/try-for-free"
    />
    <UnevenBlock
      contentPaddingStyle={style.ourProductsContainer}
      unevenBlockDecorRotateStyle="unevenBlockDecorRotateLeft"
      isDecorTopBottom
    >
      <LazyOurProducts />
    </UnevenBlock>
    <LazyReviews />
    <LazyStartedTodaySection linkUrl="/try-for-free" />
    <LazyFAQSection isHome={false} />
  </main>
);

export default SaleBoster;
