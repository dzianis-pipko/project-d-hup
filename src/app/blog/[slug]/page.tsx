import React from "react";

import Blog from "@/components/pages/blog/article/Blog";
import { fetchPost, fetchPosts } from "@/services/Blogs/BlogsService";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const data = await fetchPost(params.slug);

  return {
    title: data[0]?.title?.rendered,
    description: data[0]?.title?.rendered,
    // openGraph: {
    //   title: data[0]?.title?.rendered,
    //   description: data[0]?.title?.rendered,
    // },
  };
}

const Page = async ({ params }: { params: { slug: string } }) => {
  const post = await fetchPost(params.slug);
  const posts = await fetchPosts();

  return <Blog post={post[0]} posts={posts} />;
};

export default Page;
