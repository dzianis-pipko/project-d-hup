import React from "react";
import type { Metadata } from "next";
import SaleBoster from "@/components/pages/saleBoster/SaleBooster";

export const metadata: Metadata = {
  title: "Sales Booster | AI-Powered Sales Optimization | HyperHub",
  description:
    "Boost your e-commerce sales with Sales Booster from HyperHub. Our AI-driven solution optimizes your product listings, increases visibility, and drives conversions.",
};

const SaleBosterMain: React.FC = () => <SaleBoster />;

export default SaleBosterMain;
