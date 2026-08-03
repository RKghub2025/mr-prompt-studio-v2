import SearchResultCard from "./SearchResultCard";

export default function SearchResultsPanel({
  results = [],
  query = "",
  activeIndex = -1,
  onOpen = () => {},
}) {
  if (!results || results.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">
        No results found.
      </div>
    );
  }

  const grouped = results.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  let index = 0;

  return (
    <div id="global-search-results" role="listbox" aria-label={`Search results for ${query}`} className="space-y-3">
      {Object.keys(grouped).map((category) => (
        <div key={category} role="group" aria-labelledby={`category-${category}`}>
          <div className="mb-2 flex items-center justify-between">
            <div id={`category-${category}`} className="text-xs font-semibold uppercase tracking-wide text-slate-600">{category}</div>
            <div className="text-xs text-slate-500">{grouped[category].length} result{grouped[category].length === 1 ? "" : "s"}</div>
          </div>

          <div className="grid gap-2">
            {grouped[category].map((item) => {
              const currentIndex = index;
              index += 1;
              return (
                <SearchResultCard
                  key={item.id}
                  item={item}
                  query={query}
                  index={currentIndex}
                  isActive={currentIndex === activeIndex}
                  onOpen={onOpen}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
