export type SearchItem = {
  title: string;
  description: string;
  type: "文章" | "项目" | "随记" | "收藏";
  url: string;
  keywords: string;
  external?: boolean;
};
