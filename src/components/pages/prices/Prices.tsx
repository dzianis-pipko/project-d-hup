"use client";

import React from "react";
import dynamic from "next/dynamic";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";
import PricesSection from "@/components/sections/prices/PricesSection";

const LazyFAQSection = dynamic(
  () => import("@/components/sections/faq/FAQSection")
);

const Prices: React.FC = () => (
  <main className="page-wrapper">
    <Breadcrumbs modClasses="marginMod" />
    <PricesSection />
    <LazyFAQSection />
  </main>
);

export default Prices;
