const formats = [
  "Markdown",
  "Table",
  "JSON",
  "XML",
  "POML",
  "HTML",
];

export default function OutputStep({ selected, custom, onSelect, onCustomChange }) {
  return (
    <div>

      <h3 className="text-xl font-semibold">Output Format</h3>

      <div className="mt-6 grid gap-3 md:grid-cols-3">

        {formats.map((format) => (

          <button
            key={format}
            onClick={() => onSelect(format)}
            className={`rounded-lg border p-4 ${
              selected === format ? "border-blue-600 bg-blue-50" : ""
            }`}
          >
            {format}
          </button>

        ))}

      </div>

      <div className="mt-6">
        <div className="mb-2 text-sm text-slate-500">Or Enter Your Own Output Format</div>
        <input
          type="text"
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          className="w-full rounded-lg border p-3"
          placeholder="Custom format (e.g. CSV, YAML)"
        />
      </div>

    </div>
  );
}