import { Tabs } from "@base-ui/react/tabs";
import { groupByYear } from "../../utils/format";

export interface PostTabItem {
  id: string;
  title: string;
  description: string;
  url: string;
  year: number;
  date: string;
  datetime: string;
  category: "design" | "development" | "life";
}

const categories = [
  { value: "all", label: "全部" },
  { value: "design", label: "设计" },
  { value: "development", label: "开发" },
  { value: "life", label: "生活" },
] as const;

function PostList({ items }: { items: PostTabItem[] }) {
  const groups = groupByYear(items, (item) => item.year);
  return (
    <>
      {groups.map(({ year, entries }) => (
        <section className="year-group" key={year}>
          <h2 className="year-label">{year}</h2>
          <ul className="entry-list is-detailed">
            {entries.map((item) => (
              <li key={item.id}>
                <a className="row" href={item.url}>
                  <time className="row-date" dateTime={item.datetime}>{item.date}</time>
                  <span className="row-main"><span className="row-title">{item.title}</span><span className="row-desc">{item.description}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export default function PostTabs({ items }: { items: PostTabItem[] }) {
  const usedCategories = categories.filter((category) => category.value !== "all" && items.some((item) => item.category === category.value));

  // A filter with a single category adds nothing; show the plain list instead.
  if (usedCategories.length < 2) return <PostList items={items} />;

  const tabs = [categories[0], ...usedCategories];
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
