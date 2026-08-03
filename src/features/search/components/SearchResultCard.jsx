import { useEffect, useRef } from "react";

function highlight(text = "", query = "") {
  if (!query) return text;
  try {
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "ig");
    return text.replace(regex, "<mark class=\"bg-amber-100 text-amber-800 rounded\">$1</mark>");
  } catch {
    return text;
  }
}

export default function SearchResultCard({
  item,
  query,
  onOpen,
  isActive = false,
  index = -1,
}) {
  const { title, snippet, category } = item;
  const ref = useRef(null);

  // Scroll active result into view when it becomes active
  useEffect(() => {
    if (isActive && ref.current) {
      if (typeof ref.current.scrollIntoView === "function") {
        ref.current.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    }
  }, [isActive]);

  return (
    <div
      id={`search-result-${index}`}
      ref={ref}
      role="option"
      aria-selected={isActive ? "true" : "false"}
      data-index={index}
      onClick={() => onOpen(item)}
      className={`cursor-pointer rounded-lg border px-3 py-2 hover:bg-slate-50 ${isActive ? "ring-2 ring-sky-400 bg-sky-50" : "bg-white"}`}
      tabIndex={-1}
    >
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-900" dangerouslySetInnerHTML={{ __html: highlight(title, query) }} />
        <div className="text-xs rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{category}</div>
      </div>

      {snippet ? (
        <div className="mt-1 text-xs text-slate-600" dangerouslySetInnerHTML={{ __html: highlight(snippet, query) }} />
      ) : null}
    </div>
  );
}
