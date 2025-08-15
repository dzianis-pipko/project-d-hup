import React from "react";
import type { Metadata } from "next";
import Prices from "@/components/pages/prices/Prices";

export const metadata: Metadata = {
  title: "Pricing Plans | HyperHub",
  description:
    "Explore our flexible pricing plans tailored to meet your business needs. Find the perfect subscription plan for your budget and requirements at HyperHub.",
};

const PricesMain: React.FC = () => <Prices />;

export default PricesMain;
