export default function ActionBar({ children, hint }) {
  return (
    <div className="inline-flex items-center gap-3">
      {children}

      {hint ? (
        <div className="ml-4 flex items-center gap-2 rounded-md border border-slate-100 bg-slate-50 px-2 py-1 text-xs text-slate-600">
          <kbd className="rounded px-1.5 py-0.5 bg-slate-100">Ctrl</kbd>
          <span className="text-xs">+</span>
          <kbd className="rounded px-1.5 py-0.5 bg-slate-100">K</kbd>
          <span className="ml-2 text-xs text-slate-500">{hint}</span>
        </div>
      ) : null}
    </div>
  );
}
