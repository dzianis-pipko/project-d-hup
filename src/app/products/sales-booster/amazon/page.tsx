import React from "react";
import type { Metadata } from "next";
import Amazon from "@/components/pages/amazon/Amazon";

export const metadata: Metadata = {
  title: "Amazon Sales Optimization | Sales Booster by HyperHub",
  description:
    "Enhance your Amazon sales performance with Sales Booster by HyperHub. Our AI-powered solution optimizes product listings, improves visibility, and boosts conversions on the Amazon platform.",
};

const AmazonMain: React.FC = () => <Amazon />;

export default AmazonMain;
