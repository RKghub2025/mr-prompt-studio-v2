export default function Breadcrumbs({ items = [] }) {
  return (
    <nav className="mb-2 text-sm text-slate-500" aria-label="Breadcrumb">
      <ol className="flex items-center gap-2">
        {items.map((it, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <span className={idx === items.length - 1 ? "text-slate-700 font-medium" : "text-slate-500"}>
              {it.label}
            </span>

            {idx < items.length - 1 ? <span className="text-slate-300">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
