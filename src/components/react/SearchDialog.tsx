import { Dialog } from "@base-ui/react/dialog";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchItem } from "../../utils/search";

interface Props {
  items: SearchItem[];
}

export default function SearchDialog({ items }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping = target?.matches("input:not([type=radio]), textarea, select, [contenteditable='true']");
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      } else if (event.key === "/" && !isTyping) {
        event.preventDefault();
        setOpen(true);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = useMemo(() => {
    const value = query.trim().toLocaleLowerCase();
    if (!value) return items.slice(0, 6);
    return items
      .filter((item) => `${item.title} ${item.description} ${item.keywords} ${item.type}`.toLocaleLowerCase().includes(value));
  }, [items, query]);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) setQuery("");
      }}
    >
      <Dialog.Trigger className="search-trigger" aria-label="搜索网站（⌘K）">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
        搜索
        <kbd aria-hidden="true">⌘ K</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Viewport className="search-viewport">
          <Dialog.Popup className="search-dialog" initialFocus={inputRef}>
            <Dialog.Title className="sr-only">搜索网站</Dialog.Title>
            <Dialog.Description className="sr-only">输入关键词搜索文章、项目、随记和收藏。</Dialog.Description>
            <div className="search-input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索文章、项目、随记与收藏…"
                aria-label="搜索关键词"
                autoComplete="off"
              />
              <Dialog.Close className="dialog-close" aria-label="关闭搜索">Esc</Dialog.Close>
            </div>
            <div className="search-results" aria-live="polite">
              <div className="search-results-label">{query ? `找到 ${results.length} 条相关内容` : "站内目录"}</div>
              {results.length > 0 ? (
                <ul>
                  {results.map((item) => (
                    <li key={item.type + item.url + item.title}>
                      <Dialog.Close nativeButton={false} render={
                        <a href={item.url} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined} />
                      }>
                        <span className="search-result-type">{item.type}</span>
                        <span className="search-result-copy"><strong>{item.title}{item.external && " ↗"}</strong><small>{item.description}</small></span>
                      </Dialog.Close>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="search-empty">没有找到相关内容</p>
              )}
            </div>
            <div className="search-footer"><span>⌘ K、Ctrl K 或 / 打开搜索</span><span>Esc 关闭</span></div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
