import React from "react";
import type { Metadata } from "next";
import Etsy from "@/components/pages/etsy/Etsy";

export const metadata: Metadata = {
  title: "Etsy Sales Optimization | Sales Booster by HyperHub",
  description:
    "Maximize your Etsy sales potential with Sales Booster by HyperHub. Our AI-driven solution optimizes product listings, enhances visibility, and increases conversions on the Etsy platform.",
};

const EtsyMain: React.FC = () => <Etsy />;

export default EtsyMain;
