// Presentation-only preview dialog
export default function ExportPreviewDialog({ open, onClose, content, filename }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="mx-4 w-full max-w-3xl rounded-xl bg-white p-6 shadow-lg">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold">Preview Export — {filename}</h3>
          <button
            onClick={onClose}
            className="text-sm text-slate-600 hover:text-slate-800"
          >
            Close
          </button>
        </div>

        <div className="mt-4 max-h-[60vh] overflow-auto rounded-md border border-slate-100 bg-slate-50 p-4">
          <pre className="whitespace-pre-wrap text-sm text-slate-800">{content}</pre>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
