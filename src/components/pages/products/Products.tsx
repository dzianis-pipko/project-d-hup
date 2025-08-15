"use client";

import React from "react";
import FAQSection from "@/components/sections/faq/FAQSection";
import OurProducts from "@/components/sections/main/ourProductsSection/ourProducts/OurProducts";
import StartedTodaySection from "@/components/sections/main/startedTodaySection/StartedTodaySection";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";

const Products: React.FC = () => (
  <main className="page-wrapper">
    <Breadcrumbs modClasses="marginMod" />
    <OurProducts isOurProductsSinglePage />
    <StartedTodaySection linkUrl="/try-for-free" />
    <FAQSection isHome={false} />
  </main>
);

export default Products;
