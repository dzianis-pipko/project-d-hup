import React from "react";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";
import BlogsSection from "@/components/sections/blog/BlogsSection";

const Blogs: React.FC = () => (
  <main className="page-wrapper">
    <Breadcrumbs modClasses="marginMod" />
    <BlogsSection />
  </main>
);

export default Blogs;
