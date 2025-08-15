import { Posts } from "@/types/Blog";

export async function fetchPosts(): Promise<Posts[]> {
  const res = await fetch(`https://blog.hyperhub.ai//wp-json/wp/v2/posts`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

export async function fetchPost(slug: string): Promise<Posts[]> {
  const res = await fetch(
    `https://blog.hyperhub.ai//wp-json/wp/v2/posts?slug=${slug}`,
    { cache: "force-cache" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}
