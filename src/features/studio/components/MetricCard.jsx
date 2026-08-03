export default function MetricCard({
  title,
  value,
  subtitle,
  note,
  accent = "slate",
  badge,
}) {
  const accentMap = {
    slate: "border-slate-200 bg-slate-50 text-slate-900",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-900",
    amber: "border-amber-200 bg-amber-50 text-amber-900",
    rose: "border-rose-200 bg-rose-50 text-rose-900",
    blue: "border-sky-200 bg-sky-50 text-sky-900",
  };

  return (
    <div className={`rounded-3xl border p-5 shadow-sm ${accentMap[accent] || accentMap.slate}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs uppercase tracking-wide text-slate-500">
            {title}
          </div>
          <div className="mt-3 text-3xl font-semibold tracking-tight">
            {value}
          </div>
        </div>

        {badge ? (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
            {badge}
          </span>
        ) : null}
      </div>

      {subtitle ? (
        <div className="mt-3 text-sm text-slate-600">
          {subtitle}
        </div>
      ) : null}

      {note ? (
        <div className="mt-4 rounded-2xl bg-white/80 px-3 py-2 text-xs text-slate-500">
          {note}
        </div>
      ) : null}
    </div>
  );
}
