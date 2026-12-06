export function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
}

export function formatLongDate(date: Date) {
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

export function getReadingTime(body = "") {
  const chineseCharacters = body.match(/[\u3400-\u9fff]/g)?.length ?? 0;
  const words = body.replace(/[\u3400-\u9fff]/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(chineseCharacters / 400 + words / 200));
}

export const categoryLabels = {
  design: "设计",
  development: "开发",
  life: "生活",
} as const;

export function formatMonthDay(date: Date) {
  return `${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
}

export function groupByYear<T>(items: T[], getYear: (item: T) => number) {
  const groups = new Map<number, T[]>();
  for (const item of items) {
    const year = getYear(item);
    groups.set(year, [...(groups.get(year) ?? []), item]);
  }
  return [...groups.entries()].map(([year, entries]) => ({ year, entries }));
}
