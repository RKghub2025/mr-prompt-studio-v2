import { ArrowRight } from "lucide-react";
import ContinueLearningCard from "./ContinueLearningCard";
import DashboardCard from "./DashboardCard";
import DashboardSection from "./DashboardSection";
import LearningProgress from "./LearningProgress";

export default function LearningDashboard({
  course,
  currentChapter,
  activePath,
  readingProgress,
  paths,
  completedChallenges,
  practiceExerciseCount,
  practiceExerciseCompletedCount,
  challengeTotalCount,
  frameworkCount,
  techniqueCount,
  onContinueLearning,
  onOpenLessonWorkspace,
  onOpenPathsWorkspace,
  onOpenFrameworksWorkspace,
  onOpenTechniquesWorkspace,
  onOpenPracticeWorkspace,
  onOpenChallengesWorkspace,
}) {
  const totalLessons = paths.reduce(
    (count, path) => count + path.totalLessons,
    0
  );
  const pathsCompleted = paths.filter(
    (path) => path.progress === 100
  ).length;
  const challengesCompleted = completedChallenges.length;
  const challengesRemaining = Math.max(
    challengeTotalCount - challengesCompleted,
    0
  );

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              Prompt Engineering Academy
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              Learning Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Your central hub for tracking progress, resuming lessons, and navigating every learning experience without recreating existing capabilities.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLessonWorkspace}
            className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Browse Lessons
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(360px,0.85fr)]">
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <ContinueLearningCard
              chapter={currentChapter}
              onContinue={onContinueLearning}
            />
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <LearningProgress
                progress={readingProgress}
                chaptersCompleted={Math.floor(
                  (readingProgress / 100) *
                    course.totalChapters
                )}
                totalChapters={course.totalChapters}
              />
            </div>
          </div>

          <DashboardSection
            title="Learning Paths"
            subtitle="Navigate the structured journeys already available in the academy."
          >
            <DashboardCard
              title="Current Path"
              description={activePath?.title ?? "No active path"}
              details={[
                {
                  label: "Progress",
                  value: `${activePath?.progress ?? 0}%`,
                },
                {
                  label: "Lessons",
                  value: `${activePath?.completedLessons ?? 0} of ${activePath?.totalLessons ?? 0}`,
                },
              ]}
              action={{
                label: "Open Learning Paths",
                onClick: onOpenPathsWorkspace,
              }}
            />
            <DashboardCard
              title="Paths Overview"
              description={`${paths.length} learning paths`}
              details={[
                {
                  label: "Completed",
                  value: `${pathsCompleted} paths`,
                },
                {
                  label: "Total lessons",
                  value: `${totalLessons}`,
                },
              ]}
              action={{
                label: "Continue Learning",
                onClick: onOpenPathsWorkspace,
              }}
            />
          </DashboardSection>

          <DashboardSection
            title="Explore Skills"
            subtitle="Open specialized explorers for frameworks, techniques, practice, and challenges."
          >
            <DashboardCard
              title="Framework Explorer"
              description={`${frameworkCount} frameworks available`}
              details={[
                {
                  label: "Source",
                  value: "Reused from course content",
                },
              ]}
              action={{
                label: "Open Explorer",
                onClick: onOpenFrameworksWorkspace,
              }}
            />
            <DashboardCard
              title="Technique Explorer"
              description={`${techniqueCount} techniques available`}
              details={[
                {
                  label: "Source",
                  value: "Reused from course content",
                },
              ]}
              action={{
                label: "Open Explorer",
                onClick: onOpenTechniquesWorkspace,
              }}
            />
            <DashboardCard
              title="Practice Mode"
              description={`${practiceExerciseCount} practice exercises available`}
              details={[
                {
                  label: "Completed",
                  value: `${practiceExerciseCompletedCount} exercises`,
                },
              ]}
              action={{
                label: "Continue Practice",
                onClick: onOpenPracticeWorkspace,
              }}
            />
            <DashboardCard
              title="Learning Challenges"
              description={`${challengesCompleted} completed`}
              details={[
                {
                  label: "Remaining",
                  value: `${challengesRemaining} challenges`,
                },
              ]}
              action={{
                label: "Open Challenges",
                onClick: onOpenChallengesWorkspace,
              }}
            />
          </DashboardSection>
        </div>

        <div className="space-y-6">
          <DashboardSection
            title="Quick Actions"
            subtitle="Jump quickly to the experience you need."
          >
            <DashboardCard
              title="Browse Lessons"
              description="Open the lesson workspace and continue from your current chapter."
              action={{
                label: "Open Lessons",
                onClick: onOpenLessonWorkspace,
              }}
            />
            <DashboardCard
              title="Learning Paths"
              description="Return to structured learning journeys."
              action={{
                label: "Open Paths",
                onClick: onOpenPathsWorkspace,
              }}
            />
            <DashboardCard
              title="Framework Explorer"
              description="Explore prompt frameworks without opening a lesson."
              action={{
                label: "Open Explorer",
                onClick: onOpenFrameworksWorkspace,
              }}
            />
            <DashboardCard
              title="Technique Explorer"
              description="Browse techniques derived from course content."
              action={{
                label: "Open Explorer",
                onClick: onOpenTechniquesWorkspace,
              }}
            />
            <DashboardCard
              title="Practice Mode"
              description="Pick up your practice exercises from the current lesson."
              action={{
                label: "Open Practice",
                onClick: onOpenPracticeWorkspace,
              }}
            />
            <DashboardCard
              title="Learning Challenges"
              description="Open scenario-based reinforcement challenges."
              action={{
                label: "Open Challenges",
                onClick: onOpenChallengesWorkspace,
              }}
            />
          </DashboardSection>
        </div>
      </div>
    </div>
  );
}
