export default function DashboardCard({ title, description, details, action }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">
            {description}
          </h3>
        </div>
        {action ? (
          <button
            type="button"
            onClick={action.onClick}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {action.label}
          </button>
        ) : null}
      </div>

      {details ? (
        <div className="mt-5 grid gap-3 text-sm text-slate-600">
          {details.map((detail) => (
            <div key={detail.label} className="rounded-2xl bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">{detail.label}</p>
              <p className="mt-1 leading-6">{detail.value}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
