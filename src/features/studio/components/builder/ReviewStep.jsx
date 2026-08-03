export default function ReviewStep({
  model,
  prompt,
}) {
  return (
    <div>

      <h2 className="mb-6 text-xl font-semibold">
        Review Prompt
      </h2>

      <div className="space-y-5 rounded-lg border bg-slate-50 p-6">

        <div>
          <strong>Goal</strong>
          <p>{model.customGoal || model.selectedGoal}</p>
        </div>

        <div>
          <strong>Role</strong>
          <p>{model.customRole || model.selectedRole}</p>
        </div>

        <div>
          <strong>Context</strong>
          <p>{model.customContext || model.selectedContext}</p>
        </div>

        <div>
          <strong>Audience</strong>
          <p>{model.customAudience || model.selectedAudience}</p>
        </div>

        <div>
          <strong>Task</strong>
          <p>{model.customTask || model.selectedTask}</p>
        </div>

        <div>
          <strong>Constraints</strong>
          <p>{model.customConstraints || model.selectedConstraints}</p>
        </div>

        <div>
          <strong>Output</strong>
          <p>{model.customOutput || model.selectedOutput}</p>
        </div>

        {prompt ? (
          <div>
            <strong>Generated Prompt</strong>
            <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-white p-4 text-sm text-slate-700">
              {prompt}
            </pre>
          </div>
        ) : null}

      </div>

    </div>
  );
}