import React from "react";
import Blogs from "@/components/pages/blog/Blogs";
import { t } from "@/services/Locale/LocaleService";

export async function generateMetadata() {
  return {
    title: t("metadata.blogs.title"),
    description: t("metadata.blogs.description"),
  };
}

const BlogsMain: React.FC = () => <Blogs />;

export default BlogsMain;
