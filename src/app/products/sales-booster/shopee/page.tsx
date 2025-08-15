import React from "react";
import type { Metadata } from "next";
import Shopee from "@/components/pages/shopee/Shopee";

export const metadata: Metadata = {
  title: "Shopee Sales Optimization | Sales Booster by HyperHub",
  description:
    "Elevate your Shopee sales with Sales Booster by HyperHub. Our AI-powered solution optimizes product listings, enhances visibility, and drives conversions on the Shopee platform.",
};

const ShopeeMain: React.FC = () => <Shopee />;

export default ShopeeMain;
