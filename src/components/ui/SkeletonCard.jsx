export default function SkeletonCard({ lines = 3 }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm animate-pulse">
      <div className="h-4 w-3/4 rounded bg-slate-200" />
      <div className="mt-3 space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="h-3 rounded bg-slate-200" />
        ))}
      </div>
    </div>
  );
}
