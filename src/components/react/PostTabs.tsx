import { Tabs } from "@base-ui/react/tabs";
import { categoryLabels } from "../../utils/format";

export interface PostTabItem {
  id: string;
  title: string;
  description: string;
  url: string;
  year: number;
  date: string;
  datetime: string;
  category: keyof typeof categoryLabels;
  minutes: number;
  chapters: { slug: string; text: string }[];
}

function PostList({ items }: { items: PostTabItem[] }) {
  return (
    <ol className="post-index" aria-label="按时间倒序">
      {items.map((item) => (
        <li className="fragment post-entry" key={item.id}>
          <time dateTime={item.datetime}>{item.date}<span>{item.year}</span></time>
          <div className="post-summary">
            <h2><a href={item.url}>{item.title}</a></h2>
            <p>{item.description.split(/(?<=，)/u).map((part, index) => <span key={index}>{part}</span>)}</p>
            {item.chapters.length > 0 && (
              <ol className="chapter-links" aria-label={`${item.title}的章节`}>
                {item.chapters.map(({ slug, text }) => (
                  <li key={slug}><a href={`${item.url}#${slug}`}>{text}</a></li>
                ))}
              </ol>
            )}
            <div className="article-meta">
              <span>{categoryLabels[item.category]}</span>
              <span>{item.minutes} 分钟阅读</span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function PostTabs({ items }: { items: PostTabItem[] }) {
  const usedCategories = Object.entries(categoryLabels)
    .filter(([value]) => items.some((item) => item.category === value))
    .map(([value, label]) => ({ value, label }));

  // A filter with a single category adds nothing; show the plain list instead.
  if (usedCategories.length < 2) return <PostList items={items} />;

  const tabs = [{ value: "all", label: "全部" }, ...usedCategories];
  return (
    <Tabs.Root defaultValue="all">
      <Tabs.List className="filter-tabs" aria-label="按分类筛选文章">
        {tabs.map((category) => {
          const count = category.value === "all" ? items.length : items.filter((item) => item.category === category.value).length;
          return <Tabs.Tab key={category.value} value={category.value}>{category.label}<span>{count}</span></Tabs.Tab>;
        })}
      </Tabs.List>
      {tabs.map((category) => (
        <Tabs.Panel key={category.value} value={category.value} keepMounted>
          <PostList items={category.value === "all" ? items : items.filter((item) => item.category === category.value)} />
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
