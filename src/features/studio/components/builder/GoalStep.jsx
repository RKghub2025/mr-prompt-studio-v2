const suggestions = [
  "Explain",
  "Generate",
  "Review",
  "Compare",
  "Improve",
  "Summarize",
  "Analyze",
  "Create",
];

export default function GoalStep({ selected, custom, onSelect, onCustomChange }) {
  return (
    <div>

      <h3 className="text-xl font-semibold">What is the goal?</h3>

      <p className="mt-2 text-slate-500">Describe the outcome you want from the AI.</p>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => onSelect(s)}
            className={`rounded-lg border p-4 text-left ${
              selected === s ? "border-blue-600 bg-blue-50" : ""
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <div className="mb-2 text-sm text-slate-500">Or Enter Your Own Goal</div>
        <textarea
          rows={6}
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          className="w-full rounded-lg border p-4"
          placeholder="Example: Explain Story Point Estimation to a new Scrum team."
        />
      </div>

    </div>
  );
}