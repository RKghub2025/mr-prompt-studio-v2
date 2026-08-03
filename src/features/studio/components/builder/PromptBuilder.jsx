import { useState } from "react";

import GoalStep from "./GoalStep";
import RoleStep from "./RoleStep";
import ContextStep from "./ContextStep";
import AudienceStep from "./AudienceStep";
import TaskStep from "./TaskStep";
import ConstraintsStep from "./ConstraintsStep";
import OutputStep from "./OutputStep";
import ReviewStep from "./ReviewStep";

const steps = [
  "Goal",
  "Audience",
  "Role",
  "Context",
  "Task",
  "Output",
  "Constraints",
  "Review",
];

export default function PromptBuilder({ onGenerate }) {
  const [step, setStep] = useState(0);

  const [model, setModel] = useState({
    selectedGoal: "",
    customGoal: "",
    selectedAudience: "",
    customAudience: "",
    selectedRole: "",
    customRole: "",
    selectedContext: "",
    customContext: "",
    selectedTask: "",
    customTask: "",
    selectedConstraints: "",
    customConstraints: "",
    selectedOutput: "Markdown",
    customOutput: "",
  });

  const update = (field, value) => {
    setModel((prev) => ({ ...prev, [field]: value }));
  };

  const next = () =>
    setStep((s) => Math.min(s + 1, 7));

  const previous = () =>
    setStep((s) => Math.max(s - 1, 0));

  const buildPrompt = () => {
    const sections = [
      ["Role", model.customRole || model.selectedRole],
      ["Audience", model.customAudience || model.selectedAudience],
      ["Goal", model.customGoal || model.selectedGoal],
      ["Context", model.customContext || model.selectedContext],
      ["Task", model.customTask || model.selectedTask],
      ["Constraints", model.customConstraints || model.selectedConstraints],
      ["Output Format", model.customOutput || model.selectedOutput],
    ]
      .filter(([, value]) => (value || "").toString().trim())
      .map(([label, value]) => `# ${label}\n${value.toString().trim()}`);

    return [
      "You are an enterprise prompt engineer.",
      "Create a complete, production-ready prompt using the details below.",
      "",
      ...sections,
      "",
      "Return only the final prompt and keep it clear, specific, and ready to use.",
    ].join("\n");
  };

 

  const stepValid = (s) => {
    switch (s) {
      case 0:
        return (
          (model.selectedGoal || "").toString().trim() ||
          (model.customGoal || "").toString().trim()
        );
      case 1:
        return (
          (model.selectedAudience || "").toString().trim() ||
          (model.customAudience || "").toString().trim()
        );
      case 2:
        return (
          (model.selectedRole || "").toString().trim() ||
          (model.customRole || "").toString().trim()
        );
      case 3:
        return (
          (model.selectedContext || "").toString().trim() ||
          (model.customContext || "").toString().trim()
        );
      case 4:
        return (
          (model.selectedTask || "").toString().trim() ||
          (model.customTask || "").toString().trim()
        );
      case 5:
        return (
          (model.selectedOutput || "").toString().trim() ||
          (model.customOutput || "").toString().trim()
        );
      case 6:
        return (
          (model.selectedConstraints || "").toString().trim() ||
          (model.customConstraints || "").toString().trim()
        );
      default:
        return true;
    }
  };

  const generate = () => {
    const prompt = buildPrompt();
    onGenerate(prompt);
  };

  return (
    <div className="rounded-xl border bg-white shadow-sm">

      <div className="border-b p-6">

        <h2 className="text-xl font-semibold">
          Enterprise Prompt Builder
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Step {step + 1} of {steps.length}
        </p>

        <div className="mt-6 flex gap-2">

          {steps.map((item, index) => (
            <div
              key={item}
              className={`h-2 flex-1 rounded-full ${
                index <= step
                  ? "bg-blue-600"
                  : "bg-slate-200"
              }`}
            />
          ))}

        </div>

      </div>

      <div className="p-8">

        {step === 0 && (
          <GoalStep
            selected={model.selectedGoal}
            custom={model.customGoal}
            onSelect={(v) => update("selectedGoal", v)}
            onCustomChange={(v) => update("customGoal", v)}
          />
        )}

        {step === 1 && (
          <AudienceStep
            selected={model.selectedAudience}
            custom={model.customAudience}
            onSelect={(v) => update("selectedAudience", v)}
            onCustomChange={(v) => update("customAudience", v)}
          />
        )}

        {step === 2 && (
          <RoleStep
            selected={model.selectedRole}
            custom={model.customRole}
            onSelect={(v) => update("selectedRole", v)}
            onCustomChange={(v) => update("customRole", v)}
          />
        )}

        {step === 3 && (
          <ContextStep
            selected={model.selectedContext}
            custom={model.customContext}
            onSelect={(v) => update("selectedContext", v)}
            onCustomChange={(v) => update("customContext", v)}
          />
        )}

        {step === 4 && (
          <TaskStep
            selected={model.selectedTask}
            custom={model.customTask}
            onSelect={(v) => update("selectedTask", v)}
            onCustomChange={(v) => update("customTask", v)}
          />
        )}

        {step === 5 && (
          <OutputStep
            selected={model.selectedOutput}
            custom={model.customOutput}
            onSelect={(v) => update("selectedOutput", v)}
            onCustomChange={(v) => update("customOutput", v)}
          />
        )}

        {step === 6 && (
          <ConstraintsStep
            selected={model.selectedConstraints}
            custom={model.customConstraints}
            onSelect={(v) => update("selectedConstraints", v)}
            onCustomChange={(v) => update("customConstraints", v)}
          />
        )}

        {step === 7 && (
          <ReviewStep
            model={model}
            prompt={buildPrompt()}
          />
        )}

      </div>

      <div className="flex justify-between border-t p-6">

        <button
          onClick={previous}
          disabled={step === 0}
          className="rounded-lg border px-5 py-2 disabled:opacity-40"
        >
          Previous
        </button>

        {step < 7 ? (
          <button
            onClick={next}
            disabled={!stepValid(step)}
            className="rounded-lg bg-blue-600 px-5 py-2 text-white disabled:opacity-40"
          >
            Next
          </button>
        ) : (
          <button
            onClick={generate}
            className="rounded-lg bg-green-600 px-5 py-2 text-white"
          >
            Generate Prompt
          </button>
        )}

      </div>

    </div>
  );
}