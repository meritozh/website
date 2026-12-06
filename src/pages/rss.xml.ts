import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { withBase } from "../utils/url";

export async function GET(context: APIContext) {
  const posts = (await getCollection("posts", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );

  return rss({
    title: "溥心的文章",
    description: "溥心的技术文章与实现记录。",
    site: new URL(withBase("/"), context.site ?? "https://puxin.me").href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      categories: post.data.tags,
      link: withBase(`/posts/${post.id}/`),
    })),
    customData: "<language>zh-CN</language>",
  });
}
