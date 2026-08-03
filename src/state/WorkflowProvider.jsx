/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";

const STEP_MAP = {
  1: "Select Exercise",
  2: "Practice Exercise",
  3: "Open in Prompt Studio",
  4: "Improve Prompt",
  5: "Evaluate Prompt",
  6: "Compare Versions",
  7: "Save to Prompt Library",
};

const TOTAL_STEPS = Object.keys(STEP_MAP).length;

const WorkflowContext = createContext(null);

export default function WorkflowProvider({ children, initialWorkflow }) {
  const [currentStep, setCurrentStep] = useState(initialWorkflow?.step ?? 1);
  const [completedSteps, setCompletedSteps] = useState(() =>
    new Set(initialWorkflow?.completedSteps ?? [])
  );

  const start = (step = 1) => {
    setCurrentStep(step);
    setCompletedSteps(new Set());
  };

  const reset = () => {
    setCurrentStep(1);
    setCompletedSteps(new Set());
  };

  const complete = (step = null) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      next.add(step ?? currentStep);
      return next;
    });
  };

  const advance = () => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      next.add(currentStep);
      return next;
    });

    setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const nextStep = useMemo(() => Math.min(currentStep + 1, TOTAL_STEPS), [currentStep]);

  const progress = useMemo(() => {
    const completedCount = completedSteps.size;
    return Math.round((completedCount / TOTAL_STEPS) * 100);
  }, [completedSteps]);

  const isCompleted = useMemo(() => completedSteps.size >= TOTAL_STEPS, [completedSteps]);

  const value = {
    start,
    advance,
    complete,
    reset,
    currentStep,
    nextStep,
    progress,
    isCompleted,
    stepName: STEP_MAP[currentStep] ?? "",
  };

  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}

export function useWorkflow() {
  const ctx = useContext(WorkflowContext);

  if (!ctx) throw new Error("useWorkflow must be used within a WorkflowProvider");

  return ctx;
}
