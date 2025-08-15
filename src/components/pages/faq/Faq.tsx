"use client";

import React from "react";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";
import FAQComponentSection from "./FaqSections";

const Faq: React.FC = () => (
  <main className="page-wrapper">
    <Breadcrumbs modClasses="marginMod" />
    <FAQComponentSection />
  </main>
);

export default Faq;
