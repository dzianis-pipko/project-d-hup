import React from "react";
import type { Metadata } from "next";
import Blogs from "@/components/pages/blog/Blogs";

export const metadata: Metadata = {
  title: "HyperHub Blog | Latest Insights and Updates",
  description:
    "Stay informed with the latest insights, updates, and industry news from HyperHub. Explore our blog for valuable content on AI technology, business tips, and more..",
};

const BlogsMain: React.FC = () => <Blogs />;

export default BlogsMain;
