export default function TaskStep({
  custom,
  onCustomChange,
}) {
  return (
    <div>

      <h3 className="text-xl font-semibold">What should the prompt ask the AI to do?</h3>

      <p className="mt-2 text-slate-500">Define the concrete task the model should execute.</p>

      <div className="mt-6">
        <textarea
          rows={8}
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          className="w-full rounded-lg border p-4"
          placeholder="Example: Draft a launch-ready announcement for the new release."
        />
      </div>

    </div>
  );
}