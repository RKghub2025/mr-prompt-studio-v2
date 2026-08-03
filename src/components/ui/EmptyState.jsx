export default function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">
      <div className="mx-auto max-w-xl">
        <div className="text-3xl font-semibold text-slate-700">{title}</div>
        <div className="mt-3 text-sm text-slate-500">{description}</div>

        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    </div>
  );
}
