const audiences = [
  "Executives",
  "Managers",
  "Developers",
  "Architects",
  "Business Users",
  "Customers",
  "Students",
  "General Audience",
];

export default function AudienceStep({ selected, custom, onSelect, onCustomChange }) {
  return (
    <div>

      <h3 className="text-xl font-semibold">Target Audience</h3>

      <div className="mt-6 grid gap-3 md:grid-cols-2">

        {audiences.map((item) => (

          <button
            key={item}
            onClick={() => onSelect(item)}
            className={`rounded-lg border p-4 text-left ${
              selected === item ? "border-blue-600 bg-blue-50" : ""
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      <div className="mt-6">
        <div className="mb-2 text-sm text-slate-500">Or Enter Your Own Audience</div>
        <input
          type="text"
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          className="w-full rounded-lg border p-3"
          placeholder="Custom audience (e.g. Field Support Engineers)"
        />
      </div>

    </div>
  );
}