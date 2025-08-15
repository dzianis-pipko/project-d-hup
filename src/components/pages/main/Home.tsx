"use client";

import React from "react";

import dynamic from "next/dynamic";
import MainSection from "@/components/sections/main/mainSection/MainSection";
import OurProductsSection from "@/components/sections/main/ourProductsSection/OurProductsSection";
import ServiceSection from "@/components/sections/main/serviceSection/ServiceSection";

const LazyAboutUsSection = dynamic(
  () => import("@/components/sections/main/aboutUsSection/AboutUsSection")
);
const LazyOurBenefitsSection = dynamic(
  () =>
    import("@/components/sections/main/ourBenefitsSection/OurBenefitsSection")
);
const LazyStartedTodaySection = dynamic(
  () =>
    import("@/components/sections/main/startedTodaySection/StartedTodaySection")
);
const LazyFAQSection = dynamic(
  () => import("@/components/sections/faq/FAQSection")
);

const Home: React.FC = () => (
  <main className="page-wrapper">
    <MainSection />
    <OurProductsSection />
    <ServiceSection linkUrl="/try-for-free" isHome />
    <LazyAboutUsSection />
    <LazyOurBenefitsSection />
    <LazyStartedTodaySection linkUrl="/try-for-free" isHome />
    <LazyFAQSection />
  </main>
);

export default Home;
