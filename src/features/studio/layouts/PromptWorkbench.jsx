import usePromptStudioContext from "../state/usePromptStudioContext";

import BuilderPanel from "../panels/BuilderPanel";
import EditorPanel from "../panels/EditorPanel";
import AnalysisPanel from "../panels/AnalysisPanel";
import HistoryPanel from "../components/workbench/HistoryPanel";
import VersionHistoryPanel from "../components/workbench/VersionHistoryPanel";
import { useNavigate } from "react-router-dom";
import { useWorkflow } from "../../../state/WorkflowProvider";
import ExportCenterPanel from "../components/ExportCenterPanel";

function WorkflowHeader() {
  const workflow = useWorkflow();
  const navigate = useNavigate();

  const handleClear = () => {
    workflow.resetWorkflow();
  };

  const handleContinue = () => {
    const nextStep = Math.min(workflow.currentStep + 1, workflow.totalSteps);

    workflow.advance();

    if (nextStep >= workflow.totalSteps) {
      // when workflow reaches final step, navigate to library and pass workflow state
      navigate("/library", {
        state: {
          workflow: {
            step: nextStep,
            completedSteps: workflow.completedSteps,
          },
        },
      });
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm flex items-center justify-between">
      <div>
        <div className="text-xs font-semibold text-slate-500">Prompt Engineering Workflow</div>

        <div className="mt-1 text-sm font-medium text-slate-800">Current: {workflow.stepName}</div>
        <div className="mt-1 text-xs text-slate-500">Progress: {workflow.progress}%</div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleClear}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
        >
          Clear Workflow
        </button>

        <button
          onClick={handleContinue}
          className="rounded-lg bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default function PromptWorkbench() {
  const studio = usePromptStudioContext();
  

  return (
    <div className="grid gap-5 xl:grid-cols-12 2xl:gap-6">
      {/* Workflow orchestrator header (presentation only) */}
      <div className="xl:col-span-12 mb-4">
        <WorkflowHeader />
      </div>
      <aside className="xl:col-span-3">
        {studio.isBuilderOpen ? (
          <BuilderPanel onClose={studio.closeBuilder} />
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b p-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Guided Prompt Builder
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Build a structured enterprise prompt with a guided workflow.
              </p>
            </div>

            <div className="p-5">
              <button
                onClick={studio.openBuilder}
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                Open Guided Prompt Builder
              </button>
            </div>
          </div>
        )}
      </aside>

      <main className="xl:col-span-5">
        <EditorPanel />
      </main>

      <aside className="xl:col-span-4 space-y-5 2xl:space-y-6">
        <HistoryPanel
          history={studio.history}
          onRestore={studio.restoreHistoryItem}
          onDelete={studio.deleteHistoryItem}
          onClear={studio.clearHistory}
        />

        <VersionHistoryPanel
          versions={studio.versions}
          currentPrompt={studio.prompt}
          onSaveVersion={studio.saveCurrentVersion}
          onRestore={studio.restoreVersion}
          onDelete={studio.deleteVersion}
          onClear={studio.clearVersions}
          onSaveComment={studio.saveVersionComment}
          onCompareVersions={studio.compareVersions}
        />

        <AnalysisPanel />

        <div>
          <ExportCenterPanel />
        </div>
      </aside>
    </div>
  );
}