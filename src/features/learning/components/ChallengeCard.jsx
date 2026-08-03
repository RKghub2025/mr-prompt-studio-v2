import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

const difficultyStyles = {
  Beginner: "bg-emerald-100 text-emerald-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-rose-100 text-rose-800",
};

export default function ChallengeCard({
  challenge,
  completed,
  onComplete,
}) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${difficultyStyles[challenge.difficulty] ?? "bg-slate-100 text-slate-700"}`}
            >
              {challenge.difficulty}
            </span>

            <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500">
              {challenge.chapterTitle}
            </span>
          </div>

          <h3 className="text-xl font-semibold text-slate-900">
            {challenge.title}
          </h3>

          <p className="text-sm leading-6 text-slate-600">
            {challenge.objective}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <div className="font-semibold text-slate-900">
            {completed ? "Completed" : "Not complete"}
          </div>
          {completed && (
            <div className="mt-2 flex items-center gap-2 text-emerald-600">
              <CheckCircle2 size={16} />
              Challenge complete
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-4 text-sm text-slate-700">
        <div>
          <p className="font-semibold text-slate-900">Scenario</p>
          <p className="mt-2 leading-6">{challenge.scenario}</p>
        </div>

        <div>
          <p className="font-semibold text-slate-900">Task</p>
          <p className="mt-2 leading-6">{challenge.task}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setShowHint((previous) => !previous)}
          className="inline-flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300"
        >
          <span>Hint</span>
          {showHint ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        <button
          type="button"
          onClick={() => setShowSolution((previous) => !previous)}
          className="inline-flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300"
        >
          <span>{showSolution ? "Hide Reference" : "Reveal Reference"}</span>
          {showSolution ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {showHint && (
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
          <p className="font-semibold text-slate-900">Hint</p>
          <p className="mt-2">{challenge.hint}</p>
        </div>
      )}

      {showSolution && (
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
          <p className="font-semibold text-slate-900">Reference Solution</p>
          <p className="mt-2 whitespace-pre-line">{challenge.solution}</p>
        </div>
      )}

      <div className="mt-6 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={() => onComplete(challenge.id)}
          className={`w-full rounded-2xl px-4 py-3 text-sm font-semibold transition ${completed ? "border border-emerald-200 bg-emerald-50 text-emerald-700" : "bg-blue-600 text-white hover:bg-blue-700"}`}
          disabled={completed}
        >
          {completed ? "Challenge Completed" : "Mark Complete"}
        </button>
      </div>
    </article>
  );
}
