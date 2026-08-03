import PageHeader from "../../../components/ui/PageHeader";

import LearningProvider from "../state/LearningProvider";
import { useWorkflow } from "../../../state/WorkflowProvider";
import PromptRepository from "../../studio/repository/PromptRepository";
import { useNavigate } from "react-router-dom";

import LearningSidebar from "../components/LearningSidebar";
import LearningToolbar from "../components/LearningToolbar";
import LearningContent from "../components/LearningContent";

import LearningProgress from "../components/LearningProgress";
import ContinueLearningCard from "../components/ContinueLearningCard";
import BookmarkPanel from "../components/BookmarkPanel";
import FavoritesPanel from "../components/FavoritesPanel";
import LearningPathsDashboard from "../components/LearningPathsDashboard";
import FrameworkExplorerDashboard from "../components/FrameworkExplorerDashboard";
import TechniqueExplorerDashboard from "../components/TechniqueExplorerDashboard";
import PracticeModeDashboard from "../components/PracticeModeDashboard";
import LearningChallengesDashboard from "../components/LearningChallengesDashboard";
import LearningDashboard from "../components/LearningDashboard";

import useLearning from "../hooks/useLearning";

function LearningHubContent() {
  const {
    course,

    selectedChapter,
    setSelectedChapter,

    search,
    setSearch,

    bookmarks,
    favorites,

    completedLessons,
    completeLesson,
    completedChallenges,
    completeChallenge,
    completedPracticeExercises,

    readingProgress,

    viewMode,
    openLessonWorkspace,
    openDashboardWorkspace,
    openPathsWorkspace,
    openFrameworksWorkspace,
    openChallengesWorkspace,
    openTechniquesWorkspace,
    openPracticeWorkspace,

    setSelectedPath,
    paths,
    activePath,
    continuePath,

    practiceExerciseCount,
    practiceExerciseCompletedCount,
    challengeTotalCount,
    frameworkCount,
    techniqueCount,
  } = useLearning();

  const navigate = useNavigate();
  const workflow = useWorkflow();

  if (!course) {
    return (
      <div className="flex h-full items-center justify-center">
        Loading Learning Hub...
      </div>
    );
  }

  const currentChapter =
    course.getChapter(selectedChapter) ??
    course.chapters[0];

  const isCurrentChapterCompleted =
    completedLessons.includes(
      currentChapter?.id
    );

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Prompt Engineering Academy"
        description={course.description ?? `Master ${course.title}`}
        breadcrumbs={[{ label: "Home" }, { label: "Learning Hub" }]}
        actions={<span className="text-sm text-slate-500">Press <strong>Ctrl+K</strong> to search</span>}
      >
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
          <button
            onClick={openDashboardWorkspace}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              viewMode === "dashboard"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={openPathsWorkspace}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              viewMode === "paths"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Learning Paths
          </button>

          <button
            onClick={openLessonWorkspace}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              viewMode === "lesson"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Lesson Workspace
          </button>

          <button
            onClick={openPracticeWorkspace}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              viewMode === "practice"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Practice Mode
          </button>

          <button
            onClick={openChallengesWorkspace}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              viewMode === "challenges"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Learning Challenges
          </button>

          <button
            onClick={openFrameworksWorkspace}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              viewMode === "frameworks"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Framework Explorer
          </button>

          <button
            onClick={openTechniquesWorkspace}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              viewMode === "techniques"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Technique Explorer
          </button>
        </div>
      </PageHeader>

      {viewMode === "dashboard" ? (
        <LearningDashboard
          course={course}
          currentChapter={currentChapter}
          activePath={activePath}
          readingProgress={readingProgress}
          paths={paths}
          completedLessons={completedLessons}
          completedChallenges={completedChallenges}
          completedPracticeExercises={completedPracticeExercises}
          practiceExerciseCount={practiceExerciseCount}
          practiceExerciseCompletedCount={practiceExerciseCompletedCount}
          challengeTotalCount={challengeTotalCount}
          frameworkCount={frameworkCount}
          techniqueCount={techniqueCount}
          onContinueLearning={setSelectedChapter}
          onOpenLessonWorkspace={openLessonWorkspace}
          onOpenPathsWorkspace={openPathsWorkspace}
          onOpenFrameworksWorkspace={openFrameworksWorkspace}
          onOpenTechniquesWorkspace={openTechniquesWorkspace}
          onOpenPracticeWorkspace={openPracticeWorkspace}
          onOpenChallengesWorkspace={openChallengesWorkspace}
        />
      ) : viewMode === "paths" ? (
        <LearningPathsDashboard
          paths={paths}
          activePath={activePath}
          onSelectPath={setSelectedPath}
          onContinuePath={continuePath}
          onOpenWorkspace={openLessonWorkspace}
        />
      ) : viewMode === "frameworks" ? (
        <FrameworkExplorerDashboard course={course} />
      ) : viewMode === "techniques" ? (
        <TechniqueExplorerDashboard course={course} />
      ) : viewMode === "practice" ? (
        <PracticeModeDashboard
          chapter={currentChapter}
          onOpenLessonWorkspace={openLessonWorkspace}
        />
      ) : viewMode === "challenges" ? (
        <LearningChallengesDashboard
          course={course}
          completedChallenges={completedChallenges}
          onCompleteChallenge={completeChallenge}
        />
      ) : (
        <>
          <div className="mt-6 grid grid-cols-12 gap-6">

            <div className="col-span-12 lg:col-span-8">
              <ContinueLearningCard
                chapter={currentChapter}
                onContinue={setSelectedChapter}
              />
            </div>

            <div className="col-span-12 lg:col-span-4 space-y-4">
              <LearningProgress
                progress={readingProgress}
                chaptersCompleted={
                  Math.floor(
                    (readingProgress / 100) *
                      course.totalChapters
                  )
                }
                totalChapters={course.totalChapters}
              />

              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Active Path
                </div>

                <div className="mt-1 text-sm font-medium text-slate-800">
                  {activePath?.title ?? "None selected"}
                </div>

                {currentChapter?.id ? (
                  <div className="mt-3 space-y-2">
                    <button
                      onClick={() =>
                        completeLesson(currentChapter.id)
                      }
                      className={`w-full rounded-lg px-3 py-2 text-sm font-medium transition ${
                        isCurrentChapterCompleted
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                      disabled={isCurrentChapterCompleted}
                    >
                      {isCurrentChapterCompleted
                        ? "Lesson Completed"
                        : "Mark Lesson Complete"}
                    </button>

                    <button
                      onClick={openPracticeWorkspace}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                      Practice This Lesson
                    </button>

                    <button
                      onClick={() => {
                        // Start presentation-only workflow and navigate to studio, passing workflow state via navigation
                        const wf = {
                          step: 3,
                          source: "learning",
                          chapterId: currentChapter?.id ?? null,
                        };

                        workflow.startWorkflow({ step: 3, meta: wf });

                        // Save the lesson content into PromptRepository and navigate to studio
                        try {
                          PromptRepository.save(
                            currentChapter?.content ?? ""
                          );
                        } catch {
                          // ignore repository errors for presentation flow
                        }

                        navigate("/studio", { state: { workflow: wf } });
                      }}
                      className="w-full rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                    >
                      Start Prompt Engineering Workflow
                    </button>
                  </div>
                ) : null}
              </div>
            </div>

          </div>

          <div className="mt-6 flex flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <LearningSidebar />

            <div className="flex flex-1 flex-col">

              <LearningToolbar
                course={course}
                search={search}
                onSearch={setSearch}
              />

              <div className="grid flex-1 grid-cols-12 overflow-hidden">

                <div className="col-span-12 overflow-y-auto xl:col-span-9">
                  <LearningContent />
                </div>

                <aside className="hidden xl:col-span-3 xl:flex flex-col gap-4 overflow-y-auto border-l border-slate-200 bg-slate-50 p-5">

                  <BookmarkPanel
                    course={course}
                    bookmarks={bookmarks}
                  />

                  <FavoritesPanel
                    course={course}
                    favorites={favorites}
                  />

                </aside>

              </div>

            </div>

          </div>
        </>
      )}

    </div>
  );
}

export default function LearningHub() {
  return (
    <LearningProvider>
      <LearningHubContent />
    </LearningProvider>
  );
}