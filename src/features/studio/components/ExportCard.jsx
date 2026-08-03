// Presentation-only component

export default function ExportCard({ title, description, onPreview, onExport }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
          <div className="mt-1 text-xs text-slate-500">{description}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onPreview}
            className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Preview
          </button>

          <button
            onClick={onExport}
            className="rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700"
          >
            Export
          </button>
        </div>
      </div>
    </div>
  );
}
