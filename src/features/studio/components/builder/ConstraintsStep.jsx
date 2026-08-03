export default function ConstraintsStep({
  custom,
  onCustomChange,
}) {
  return (
    <div>

      <h3 className="text-xl font-semibold">Constraints</h3>

      <div className="mt-6">
        <textarea
          rows={8}
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          className="w-full rounded-lg border p-4"
          placeholder="Accuracy, length, assumptions, technologies, exclusions..."
        />
      </div>

    </div>
  );
}