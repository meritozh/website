import type { CollectionEntry } from "astro:content";

type Repository = Pick<CollectionEntry<"projects">["data"], "title" | "description" | "kind" | "icon" | "tint"> & {
  url: string;
};

// These projects link directly to their repositories and have no local article.
export const repositories: Repository[] = [
  {
    title: "Biblio",
    description: "整理本地小说和漫画，按作者、标签或书名检索，也可以同步到百度网盘。",
    kind: "应用",
    icon: "library-big",
    tint: "#FBF3E7",
    url: "https://github.com/meritozh/biblio"
  },
  {
    title: "chrome-tab-caption",
    description: "按主题整理 Chrome 标签页，把暂时不用的页面收进可搜索的分组。",
    kind: "工具",
    icon: "layers",
    tint: "#E8F6F2",
    url: "https://github.com/meritozh/chrome-tab-caption"
  },
  {
    title: "apple-ship",
    description: "在本地或 GitHub Actions 中完成 macOS 与 iOS 应用的签名、部署和发布。",
    kind: "工具",
    icon: "terminal",
    tint: "#EDF0F4",
    url: "https://github.com/meritozh/apple-ship"
  },
  {
    title: "Stranger",
    description: "为 Mac 和 iPhone 开发的原生代理客户端，两端共用同一套网络扩展。",
    kind: "应用",
    icon: "orbit",
    tint: "#F1EEFB",
    url: "https://github.com/meritozh/stranger"
  },
  {
    title: "gpui-plot",
    description: "为 GPUI 开发的数据可视化库，用图形标记、通道和比例尺组合图表。",
    kind: "组件库",
    icon: "chart-no-axes-combined",
    tint: "#FBEEE9",
    url: "https://github.com/meritozh/captionui"
  }
];
