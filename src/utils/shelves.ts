import { getCollection } from "astro:content";
import { withBase } from "./url";
import type { SearchItem } from "./search";
import { repositories } from "../data/repositories";

export async function projects() {
  const local = (await getCollection("projects"))
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ data, id }) => ({
      title: data.title,
      description: data.summary ?? data.description,
      kind: data.kind,
      icon: data.icon,
      tint: data.tint,
      url: withBase(`/projects/${id}/`),
      external: false,
    }));
  return [
    ...local,
    ...repositories.map((item) => ({ ...item, external: true })),
  ];
}

export async function fragments() {
  const notes = await getCollection("notes");
  const posts = await getCollection("posts", ({ data }) => !data.draft && !!data.excerpt);
  return [
    ...notes.map(({ data, id }) => ({
      kind: "随记", title: data.title, date: data.publishedAt,
      text: data.fragment ?? data.description,
      more: data.continuation, mood: data.mood,
      url: withBase(`/notes/${id}/`)
    })),
    ...posts.map(({ data, id }) => ({
      kind: "摘录", title: data.title, date: data.publishedAt,
      text: data.excerpt!, more: undefined, mood: undefined,
      url: withBase(`/posts/${id}/`)
    }))
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

export async function bookmarks() {
  return (await getCollection("collections"))
    .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf())
    .flatMap(({ id, data }) => data.items.map((item) => ({
      ...item,
      key: item.url ?? `${id}/${item.title}`,
      host: item.url ? new URL(item.url).hostname.replace(/^www\./, "") : item.creator,
      parent: withBase(`/collections/${id}/`),
    })));
}

export async function shelfSearch(): Promise<SearchItem[]> {
  return [
    ...repositories.map(({ title, description, kind, url }) => ({
      title, type: "项目" as const, description, keywords: kind, url, external: true,
    })),
    ...(await bookmarks()).map(({ title, note, host, creator, url, parent }) => ({
      title, type: "收藏" as const, description: note,
      keywords: `${host} ${creator}`, url: url ?? parent, external: !!url,
    })),
  ];
}
