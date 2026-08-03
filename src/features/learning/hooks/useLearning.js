import useLearningContext from "../state/useLearningContext";
import buildLearningPaths from "../utils/learningPaths";
import { buildPracticeExercises } from "../utils/practiceMode";
import buildLearningChallenges from "../utils/buildLearningChallenges";
import { buildFrameworkExplorer } from "../utils/frameworkExplorer";
import { buildTechniqueExplorer } from "../utils/techniqueExplorer";

export default function useLearning() {
  const {
    loading,

    course,

    search,
    setSearch,

    selectedChapter,
    setSelectedChapter,

    selectedSection,
    setSelectedSection,

    viewMode,
    setViewMode,

    selectedPath,
    setSelectedPath,

    bookmarks,
    toggleBookmark,

    favorites,
    toggleFavorite,

    completedLessons,
    completeLesson,

    completedChallenges,
    completeChallenge,

    completedPracticeExercises,
    completePracticeExercise,
  } = useLearningContext();

  const currentChapter =
    course?.getChapter(selectedChapter) ??
    null;

  const readingProgress =
    course && course.totalChapters > 0
      ? Math.round(
          (completedLessons.length /
            course.totalChapters) *
            100
        )
      : 0;

  const paths = buildLearningPaths(
    course,
    completedLessons
  );

  const activePath =
    paths.find((path) => path.id === selectedPath) ??
    paths[0] ??
    null;

  const practiceExercises = buildPracticeExercises(currentChapter);
  const practiceExerciseCount = practiceExercises.length;
  const practiceExerciseCompletedCount = completedPracticeExercises.length;
  const challengeDefinitions = buildLearningChallenges(course);
  const challengeTotalCount = challengeDefinitions.length;
  const frameworkCount = buildFrameworkExplorer(course).length;
  const techniqueCount = buildTechniqueExplorer(course).length;

  function openLessonWorkspace() {
    setViewMode("lesson");
  }

  function openDashboardWorkspace() {
    setViewMode("dashboard");
  }

  function openPathsWorkspace() {
    setViewMode("paths");
  }
  function openChallengesWorkspace() {
    setViewMode("challenges");
  }
  function openFrameworksWorkspace() {
    setViewMode("frameworks");
  }

  function openTechniquesWorkspace() {
    setViewMode("techniques");
  }

  function openPracticeWorkspace() {
    setViewMode("practice");
  }

  function continuePath(pathId) {
    const path =
      paths.find((item) => item.id === pathId) ?? null;

    if (!path) return;

    setSelectedPath(path.id);

    const nextLesson =
      path.lessons.find(
        (lesson) => !lesson.completed
      ) ?? path.lessons[0];

    if (nextLesson) {
      setSelectedChapter(nextLesson.id);
      setViewMode("lesson");
    }
  }

  return {
    loading,

    course,

    currentChapter,

    search,
    setSearch,

    selectedChapter,
    setSelectedChapter,

    selectedSection,
    setSelectedSection,

    viewMode,
    openLessonWorkspace,
    openDashboardWorkspace,
    openPathsWorkspace,
    openChallengesWorkspace,
    openFrameworksWorkspace,
    openTechniquesWorkspace,
    openPracticeWorkspace,

    selectedPath,
    setSelectedPath,

    paths,
    activePath,
    continuePath,

    bookmarks,
    toggleBookmark,

    favorites,
    toggleFavorite,

    completedLessons,
    completeLesson,

    completedChallenges,
    completeChallenge,

    completedPracticeExercises,
    completePracticeExercise,

    practiceExerciseCount,
    practiceExerciseCompletedCount,
    challengeTotalCount,
    frameworkCount,
    techniqueCount,

    readingProgress,
  };
}