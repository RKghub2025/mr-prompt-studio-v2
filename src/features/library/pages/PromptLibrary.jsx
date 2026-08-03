import PageHeader from "../../../components/ui/PageHeader";
import { useNavigate } from "react-router-dom";

import categories from "../constants/categories";

import PromptLibraryLayout from "../layouts/PromptLibraryLayout";

import PromptLibraryProvider from "../state/PromptLibraryProvider";
import usePromptLibraryContext from "../state/usePromptLibraryContext";
import { useWorkflow } from "../../../state/WorkflowProvider";
import PromptRepository from "../../studio/repository/PromptRepository";

import FilterPanel from "../panels/FilterPanel";
import GalleryPanel from "../panels/GalleryPanel";
import PreviewPanel from "../panels/PreviewPanel";

export default function PromptLibrary() {
  return (
    <PromptLibraryProvider>
      <PromptLibraryContent />
    </PromptLibraryProvider>
  );
}

function PromptLibraryContent() {
  const library = usePromptLibraryContext();
  const navigate = useNavigate();
  const workflow = useWorkflow();

  const statistics = {
    total: library.templates.length,
    categories: categories.length - 1,
    favorites: library.favorites.length,
    recent: library.recent.length,
  };

  const handleUseInStudio = (template) => {
    const resolvedTemplate =
      library.useTemplate(template);

    if (!resolvedTemplate?.prompt) {
      return;
    }

    PromptRepository.save(
      resolvedTemplate.prompt
    );

    navigate("/studio");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Prompt Library"
        description="Enterprise Prompt Templates"
        breadcrumbs={[{ label: "Home" }, { label: "Prompt Library" }]}
        actions={<span className="text-sm text-slate-500">Press <strong>Ctrl+K</strong> to search</span>}
      />

      {workflow.currentStep >= 7 ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-emerald-800">Workflow: Saved from Prompt Studio</div>
              <div className="mt-1 text-xs text-emerald-700">The prompt was saved to your library via the enterprise workflow.</div>
            </div>

            <div>
              <button
                onClick={() => navigate("/studio", { state: { workflow: { step: workflow.currentStep } } })}
                className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800"
              >
                Open in Studio
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="rounded-xl border bg-white p-10 shadow-sm">
        <div className="text-center">
          <h2 className="text-2xl font-semibold">
            Enterprise Prompt Library
          </h2>

          <p className="mt-3 text-slate-500">
            Browse enterprise-ready prompt templates,
            search by category,
            preview prompts,
            and load prompts into the library view.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <StatCard
              title="Templates"
              value={statistics.total}
            />

            <StatCard
              title="Favorites"
              value={statistics.favorites}
            />

            <StatCard
              title="Recent"
              value={statistics.recent}
            />

            <StatCard
              title="Categories"
              value={statistics.categories}
            />
          </div>
        </div>
      </div>

      <PromptLibraryLayout
        statistics={statistics}
        filters={<FilterPanel />}
        gallery={
          <GalleryPanel
            templates={library.templates}
            selected={library.selectedTemplate}
            onSelect={library.setSelectedTemplate}
            onFavorite={library.toggleFavorite}
            onUseInStudio={handleUseInStudio}
          />
        }
        preview={
          <PreviewPanel
            template={library.selectedTemplate}
            onUse={library.useTemplate}
            onUseInStudio={handleUseInStudio}
          />
        }
      />
    </div>
  );
}

function StatCard({
  title,
  value,
}) {
  return (
    <div className="rounded-lg border bg-slate-50 p-6">
      <div className="text-sm text-slate-500">
        {title}
      </div>

      <div className="mt-2 text-3xl font-bold">
        {value}
      </div>
    </div>
  );
}