const roles = [
  "Enterprise Architect",
  "Business Analyst",
  "Scrum Master",
  "Product Owner",
  "Software Engineer",
  "QA Engineer",
  "Technical Writer",
  "Cloud Architect",
  "Prompt Engineer",
];

export default function RoleStep({ selected, custom, onSelect, onCustomChange }) {
  return (
    <div>

      <h3 className="text-xl font-semibold">Choose an AI Role</h3>

      <div className="mt-6 grid gap-3 md:grid-cols-3">

        {roles.map((role) => (

          <button
            key={role}
            onClick={() => onSelect(role)}
            className={`rounded-lg border p-4 text-left ${
              selected === role ? "border-blue-600 bg-blue-50" : ""
            }`}
          >
            {role}
          </button>

        ))}

      </div>

      <div className="mt-6">
        <div className="mb-2 text-sm text-slate-500">Or Enter Your Own Role</div>
        <input
          type="text"
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          className="w-full rounded-lg border p-3"
          placeholder="Custom role (e.g. Data Governance Lead)"
        />
      </div>

    </div>
  );
}