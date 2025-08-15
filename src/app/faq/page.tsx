import React from "react";
import type { Metadata } from "next";
import Faq from "@/components/pages/faq/Faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | HyperHub",
  description:
    " Find answers to commonly asked questions about HyperHub products and services. Explore our FAQ section to get the information you need.",
};

const FAQMain: React.FC = () => <Faq />;

export default FAQMain;
