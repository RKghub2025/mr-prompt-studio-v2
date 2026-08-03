import { BookOpenCheck, ShieldCheck, Sparkles } from "lucide-react";
import ChallengeCard from "./ChallengeCard";
import buildLearningChallenges from "../utils/buildLearningChallenges";

export default function LearningChallengesDashboard({
  course,
  completedChallenges,
  onCompleteChallenge,
}) {
  const challenges = buildLearningChallenges(course);
  const completedCount = challenges.filter((challenge) =>
    completedChallenges.includes(challenge.id)
  ).length;
  const progress = challenges.length
    ? Math.round((completedCount / challenges.length) * 100)
    : 0;

  return (
    <section className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
              <BookOpenCheck size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                Learning Challenges
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">
                Scenario-based reinforcement
              </h2>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Apply what you learned in the lessons through concise, role-based challenge exercises. Each card connects directly to the chapter content.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Your Progress
          </p>
          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold text-slate-900">{progress}%</p>
              <p className="text-sm text-slate-500">
                {completedCount} of {challenges.length} challenges completed
              </p>
            </div>
            <div className="h-20 w-20 rounded-3xl bg-blue-50 p-4 text-blue-600">
              <ShieldCheck size={32} />
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600">
              <Sparkles size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                Reinforce lessons
              </p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900">
                Practice, then reflect
              </h2>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            These challenges are based on existing lesson content and use the course JSON without duplication.
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        {challenges.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            completed={completedChallenges.includes(challenge.id)}
            onComplete={onCompleteChallenge}
          />
        ))}
      </div>
    </section>
  );
}
