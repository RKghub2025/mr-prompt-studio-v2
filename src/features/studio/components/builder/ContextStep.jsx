export default function ContextStep({
  custom,
  onCustomChange,
}) {
  return (
    <div>

      <h3 className="text-xl font-semibold">Provide Context</h3>

      <div className="mt-6">
        <textarea
          rows={8}
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          className="w-full rounded-lg border p-4"
          placeholder="Provide any relevant background information, constraints, or system details."
        />
      </div>

    </div>
  );
}