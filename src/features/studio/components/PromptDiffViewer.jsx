import { useMemo, useState } from "react";
import PromptComparer from "../services/PromptComparer";
import InlineDiffRenderer from "./InlineDiffRenderer";

const statusStyles = {
  added: "border-emerald-300 bg-emerald-50",
  removed: "border-rose-300 bg-rose-50",
  modified: "border-amber-300 bg-amber-50",
  unchanged: "border-slate-200 bg-slate-50",
};

const statusLabels = {
  added: "Added",
  removed: "Removed",
  modified: "Modified",
  unchanged: "Unchanged",
};

const truncate = (value, limit = 220) => {
  if (!value) return "";
  return value.length > limit
    ? `${value.slice(0, limit)}...`
    : value;
};

const getSectionKey = (key) =>
  typeof key === "string" ? key : String(key ?? "Prompt");

export default function PromptDiffViewer({
  original,
  improved,
  comparison,
  originalLabel = "Saved Version",
  improvedLabel = "Current Prompt",
}) {
  const [hideUnchanged, setHideUnchanged] = useState(false);
  const [collapsed, setCollapsed] = useState(true);

  const originalSections = useMemo(
    () => PromptComparer.extractSectionMap(original),
    [original]
  );

  const improvedSections = useMemo(
    () => PromptComparer.extractSectionMap(improved),
    [improved]
  );

  const sectionKeys = useMemo(() => {
    const keys = new Set([
      ...originalSections.keys(),
      ...improvedSections.keys(),
    ]);

    if (keys.size > 0) {
      return [...keys];
    }

    return ["Prompt"];
  }, [originalSections, improvedSections]);

  const sections = useMemo(() => {
    const added = comparison?.added ?? [];
    const removed = comparison?.removed ?? [];
    const changed = comparison?.changed ?? [];

    return sectionKeys.map((key) => {
      const normalizedKey = getSectionKey(key);
      const status = added.includes(normalizedKey)
        ? "added"
        : removed.includes(normalizedKey)
        ? "removed"
        : changed.includes(normalizedKey)
        ? "modified"
        : "unchanged";

      return {
        key: normalizedKey,
        status,
        original: originalSections.get(key) ?? original,
        improved: improvedSections.get(key) ?? improved,
      };
    });
  }, [sectionKeys, originalSections, improvedSections, comparison, original, improved]);

  const visibleSections = hideUnchanged
    ? sections.filter((section) => section.status !== "unchanged")
    : sections;

  return (
    <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            Prompt Diff Viewer
          </h4>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Review differences between prompts with side-by-side highlighting and display controls for unchanged content.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setHideUnchanged((current) => !current)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            {hideUnchanged ? "Show Unchanged" : "Hide Unchanged"}
          </button>

          <button
            type="button"
            onClick={() => setCollapsed(false)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            Expand All
          </button>

          <button
            type="button"
            onClick={() => setCollapsed(true)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="space-y-4 min-w-[720px]">
          {visibleSections.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              No differences detected between prompts.
            </div>
          ) : (
            visibleSections.map((section) => (
              <div
                key={section.key}
                className={`rounded-3xl border px-4 py-4 ${statusStyles[section.status]}`}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
                      <span>{section.key}</span>
                      <span className="rounded-full bg-white px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                        {statusLabels[section.status]}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {section.status === "added" && "Prompt content was added."}
                      {section.status === "removed" && "Prompt content was removed."}
                      {section.status === "modified" && "Prompt content was modified."}
                      {section.status === "unchanged" && "Prompt content remains unchanged."}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-100 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {originalLabel}
                    </div>
                    <pre className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
                      {collapsed
                        ? truncate(section.original)
                        : section.original || "—"}
                    </pre>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-100 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {improvedLabel}
                    </div>
                    <pre className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
                      {collapsed
                        ? truncate(section.improved)
                        : section.improved || "—"}
                    </pre>
                  </div>
                </div>

                {!collapsed && section.status !== "unchanged" && (
                  <div className="mt-4">
                    <InlineDiffRenderer
                      original={section.original || ""}
                      improved={section.improved || ""}
                      sectionStatus={section.status}
                      originalLabel={originalLabel}
                      improvedLabel={improvedLabel}
                    />
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
