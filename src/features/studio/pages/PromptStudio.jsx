import PageHeader from "../../../components/ui/PageHeader";

import PromptWorkbench from "../layouts/PromptWorkbench";

import PromptStudioProvider from "../state/PromptStudioProvider";

export default function PromptStudio() {
  return (
    <PromptStudioProvider>
      <div className="space-y-6">
        <PageHeader
          title="Prompt Studio"
          description="Enterprise Prompt Engineering Platform"
          breadcrumbs={[{ label: "Home" }, { label: "Prompt Studio" }]}
          actions={<span className="text-sm text-slate-500">Press <strong>Ctrl+K</strong> to search</span>}
        />

        <PromptWorkbench />
      </div>
    </PromptStudioProvider>
  );
}