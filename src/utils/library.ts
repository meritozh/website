import { getCollection } from "astro:content";
import { formatDate } from "./format";
import { withBase } from "./url";
import type { SearchItem } from "./search";

export const labels = { posts: "文章", notes: "随记", projects: "项目", collections: "收藏" } as const;
export type Section = keyof typeof labels;
export type Page = Section | "home" | "reader" | "post";
export const sections = Object.keys(labels) as Section[];

export interface Entry extends SearchItem {
  section: Section;
  caption: string;
  datetime?: string;
  extra?: string;
}

// The home directory and reading navigation share the same order.
export async function library(): Promise<Entry[]> {
  const groups = await Promise.all([
    getCollection("posts", ({ data }) => !data.draft),
    getCollection("notes"),
    getCollection("projects"),
    getCollection("collections"),
  ]);

  return groups.flatMap((group) => [...group]
    .sort((a, b) => "order" in a.data && "order" in b.data
      ? a.data.order - b.data.order
      : b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf())
    .map(({ collection, data, id }) => ({
      section: collection,
      type: labels[collection],
      title: data.title,
      description: data.description,
      keywords: "tags" in data ? data.tags.join(" ") :
        "stack" in data ? data.stack.join(" ") : data.category,
      url: withBase(`/${collection}/${id}/`),
      caption: "status" in data ? data.status : formatDate(data.publishedAt),
      datetime: "status" in data ? undefined : data.publishedAt.toISOString(),
      extra: "items" in data ? `${data.items.length} 条` : "subtitle" in data ? data.subtitle : undefined,
    })));
}
