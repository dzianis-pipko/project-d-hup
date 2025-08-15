import React from "react";
import type { Metadata } from "next";
import Ebay from "@/components/pages/ebay/Ebay";

export const metadata: Metadata = {
  title: "eBay Sales Optimization | Sales Booster by HyperHub",
  description:
    "Improve your eBay sales performance with Sales Booster by HyperHub. Our AI-driven solution optimizes product listings, increases visibility, and drives conversions on the eBay platform.",
};

const EbayMain: React.FC = () => <Ebay />;

export default EbayMain;
