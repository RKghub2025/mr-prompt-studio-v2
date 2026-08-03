import { useMemo, useState } from "react";
import usePromptStudioContext from "../state/usePromptStudioContext";
import ExportCard from "./ExportCard";
import ExportPreviewDialog from "./ExportPreviewDialog";

function buildMarkdown({ prompt, improved, evaluation, comparison, versions }) {
  const lines = [];

  lines.push("# Prompt\n");
  lines.push(prompt || "");
  lines.push("\n## Improved Prompt\n");
  lines.push(improved || "");
  lines.push("\n## Evaluation\n");

  if (evaluation) {
    lines.push(`Overall Score: ${evaluation?.score?.overall ?? "N/A"}`);
    if (evaluation.score) {
      Object.keys(evaluation.score).forEach((k) => {
        if (k === "overall") return;
        lines.push(`${k}: ${evaluation.score[k]}`);
      });
    }

    lines.push(`\nFramework: ${evaluation?.framework?.name ?? evaluation?.framework ?? "N/A"}`);
  } else {
    lines.push("No evaluation available.");
  }

  lines.push("\n## Comparison Summary\n");
  lines.push(comparison?.summary ?? "No comparison available.");

  lines.push("\n## Version History\n");
  if (Array.isArray(versions) && versions.length) {
    versions.forEach((v) => {
      lines.push(`- v${v.versionNumber ?? v.displayNumber ?? "?"}: ${v.action ?? ""} (${v.timestamp ?? ""})`);
    });
  } else {
    lines.push("No versions available.");
  }

  return lines.join("\n");
}

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function ExportCenterPanel() {
  const studio = usePromptStudioContext();

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewContent, setPreviewContent] = useState("");
  const [previewFilename, setPreviewFilename] = useState("");

  const comparisonSummary = (() => {
    try {
      if (studio.versions && studio.versions.length) {
        const baseId = studio.versions[0]?.id;
        if (baseId && studio.compareVersions) {
          const cmp = studio.compareVersions(baseId);
          return cmp?.summary ?? "Comparison available";
        }
      }
    } catch {
      return "Comparison unavailable.";
    }

    return "Comparison unavailable.";
  })();

  const exportData = useMemo(() => {
    return {
      prompt: studio.prompt,
      improved: studio.improvedPrompt,
      evaluation: studio.evaluation,
      comparison: { summary: comparisonSummary },
      versions: studio.versions,
      history: studio.history,
    };
  }, [studio, comparisonSummary]);

  const handlePreview = (type, format) => {
    let content = "";
    let filename = `export.${format}`;

    if (type === "prompt") {
      if (format === "md") content = `# Prompt\n\n${studio.prompt}`;
      else if (format === "json") content = JSON.stringify({ prompt: studio.prompt }, null, 2);
      else content = studio.prompt;
      filename = `prompt.${format}`;
    }

    if (type === "improved") {
      if (format === "md") content = `## Improved Prompt\n\n${studio.improvedPrompt}`;
      else if (format === "json") content = JSON.stringify({ improved: studio.improvedPrompt }, null, 2);
      else content = studio.improvedPrompt;
      filename = `improved.${format}`;
    }

    if (type === "evaluation") {
      if (format === "md") content = buildMarkdown(exportData);
      else if (format === "json") content = JSON.stringify({ evaluation: studio.evaluation }, null, 2);
      else content = `Overall: ${studio.evaluation?.score?.overall ?? "N/A"}\nFramework: ${studio.evaluation?.framework?.name ?? studio.evaluation?.framework ?? "N/A"}`;
      filename = `evaluation.${format}`;
    }

    if (type === "comparison") {
      if (format === "md") content = `## Comparison Summary\n\n${comparisonSummary}`;
      else if (format === "json") content = JSON.stringify({ comparison: studio.comparison ?? { summary: comparisonSummary } }, null, 2);
      else content = comparisonSummary;
      filename = `comparison.${format}`;
    }

    if (type === "versions") {
      if (format === "md") content = buildMarkdown(exportData);
      else if (format === "json") content = JSON.stringify({ versions: studio.versions }, null, 2);
      else content = (studio.versions || []).map((v) => `v${v.versionNumber ?? v.displayNumber ?? "?"}: ${v.action ?? ""}`).join("\n");
      filename = `versions.${format}`;
    }

    setPreviewContent(content ?? "");
    setPreviewFilename(filename);
    setPreviewOpen(true);
  };

  const handleExport = (type, format) => {
    let content = previewContent;
    let filename = previewFilename;

    if (!content) {
      handlePreview(type, format);
      content = previewContent;
      filename = previewFilename;
    }

    const mime = format === "json" ? "application/json" : format === "md" ? "text/markdown" : "text/plain";

    downloadBlob(previewContent || content, filename || `export.${format}`, mime);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border-b px-4 py-3">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Export Center</div>
        <div className="mt-1 text-sm font-medium text-slate-800">Export Prompt Studio artifacts for enterprise consumption.</div>
      </div>

      <div className="space-y-3">
        <ExportCard
          title="Current Prompt"
          description="Export the current prompt text in multiple formats."
          onPreview={() => handlePreview("prompt", "md")}
          onExport={() => handleExport("prompt", "md")}
        />

        <ExportCard
          title="Improved Prompt"
          description="Export the improved prompt produced by the studio."
          onPreview={() => handlePreview("improved", "md")}
          onExport={() => handleExport("improved", "md")}
        />

        <ExportCard
          title="Evaluation Results"
          description="Export evaluation results and scores."
          onPreview={() => handlePreview("evaluation", "md")}
          onExport={() => handleExport("evaluation", "md")}
        />

        <ExportCard
          title="Prompt Comparison"
          description="Export comparison summary between current and selected versions."
          onPreview={() => handlePreview("comparison", "md")}
          onExport={() => handleExport("comparison", "md")}
        />

        <ExportCard
          title="Version History"
          description="Export version history as markdown, JSON, or text."
          onPreview={() => handlePreview("versions", "md")}
          onExport={() => handleExport("versions", "md")}
        />
      </div>

      <ExportPreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        content={previewContent}
        filename={previewFilename}
      />
    </div>
  );
}
