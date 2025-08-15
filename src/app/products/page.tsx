import React from "react";
import type { Metadata } from "next";
import Products from "@/components/pages/products/Products";

export const metadata: Metadata = {
  title: "Our Products | HyperHub",
  description:
    "Discover a range of cutting-edge AI-driven products designed to revolutionize your business operations and drive growth. Explore our innovative solutions at HyperHub.",
};

const ProductsMain: React.FC = () => <Products />;

export default ProductsMain;
