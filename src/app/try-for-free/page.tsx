import React from "react";
import type { Metadata } from "next";
import TryForFree from "@/components/pages/tryForFree/TryForFree";

export const metadata: Metadata = {
  title: "Try Sales Booster for Free | Boost Your Sales with HyperHub",
  description:
    "Take your sales to the next level with Sales Booster from HyperHub. Sign up for a free trial today and experience the power of AI-driven solutions to enhance your e-commerce success.",
};

const TryForFreeMain: React.FC = () => <TryForFree />;

export default TryForFreeMain;
