/* eslint-disable react/no-danger */

"use client";

import React from "react";
import cn from "classnames";
import Breadcrumbs from "@/components/shared/breadcrumbs/breadcrumbs";
import { Posts } from "@/types/Blog";
import { getCookie } from "@/facades/Cookie/CookieFacade.client";
import AuthorSection from "@/components/sections/article/authorSection/AuthorSection";
import BlogHeader from "@/components/sections/article/header/BlogHeader";
import { dateFormat } from "@/utils/dateFormat";
import LikeSection from "@/components/sections/article/likeSection/LikeSection";
import style from "./Blog.module.scss";

const Blog = ({ post, posts }: { post: Posts; posts: Posts[] }) => {
  const locale = getCookie("locale") ?? "en";

  const mainContent = post?.content.rendered.split(
    "<p><strong>Author:</strong>"
  )[0];
  const author = post?.content.rendered.split("<p>").slice(-1);

  const authorName =
    author &&
    author[0]?.split("</strong>")[1]?.split(".</p>")[0]?.split(",")[0];
  const authorJob =
    author &&
    author[0]?.split("</strong>")[1]?.split(".</p>")[0]?.split(",")[1];

  const date = dateFormat(post?.date as string, locale);

  return (
    <main className="page-wrapper">
      <Breadcrumbs modClasses="marginMod" />
      <div className={cn("container", style.article)}>
        <BlogHeader header={post?.title.rendered as string} date={date} />
        <div dangerouslySetInnerHTML={{ __html: mainContent as string }} />
        <AuthorSection name={authorName as string} job={authorJob as string} />
        <LikeSection posts={posts} />
      </div>
    </main>
  );
};

export default Blog;
