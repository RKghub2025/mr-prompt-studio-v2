import MetricCard from "./MetricCard";

const formatNumber = (value) =>
  value === null || value === undefined
    ? "—"
    : String(value);

const formatPercent = (value) =>
  value === null || value === undefined
    ? "—"
    : `${value >= 0 ? "+" : ""}${Math.round(value)}%`;

const formatChange = (value) =>
  value === null || value === undefined
    ? "—"
    : `${value >= 0 ? "+" : ""}${value}`;

const describeTrend = (
  current,
  previous
) => {
  if (current === null || previous === null) {
    return "Prompt length trend is unavailable.";
  }

  if (current === previous) {
    return "Length is stable compared with the last saved prompt.";
  }

  const delta = current - previous;
  const direction = delta > 0 ? "up" : "down";

  return `Prompt length is ${direction} ${Math.abs(delta)} characters compared to the latest saved version.`;
};

const formatDuration = (firstDate, lastDate) => {
  if (!firstDate || !lastDate) {
    return "Timeline summary is unavailable.";
  }

  const first = new Date(firstDate);
  const last = new Date(lastDate);
  const diffMs = Math.max(0, last - first);
  const days = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return "All versions were saved today.";
  }

  return `Saved over ${days} day${days === 1 ? "" : "s"}.`;
};

export default function PromptEvolutionDashboard({
  evaluation,
  versions = [],
  currentPrompt,
}) {
  if (!evaluation) {
    return null;
  }

  const scoredVersions = versions
    .filter((version) =>
      version?.score !== null &&
      version?.score !== undefined
    )
    .sort(
      (a, b) =>
        Number(a.versionNumber) -
        Number(b.versionNumber)
    );

  const latestSaved = scoredVersions.at(-1) ?? null;
  const previousSaved =
    scoredVersions.length > 1
      ? scoredVersions.at(-2)
      : latestSaved;

  const currentScore =
    evaluation?.score?.overall ?? null;
  const previousScore =
    previousSaved?.score ?? null;
  const scoreImprovement =
    currentScore !== null &&
    previousScore !== null
      ? currentScore - previousScore
      : null;

  const improvementPercentage =
    scoreImprovement !== null &&
    previousScore !== null &&
    previousScore !== 0
      ? (scoreImprovement / previousScore) * 100
      : null;

  const currentLength =
    typeof currentPrompt === "string"
      ? currentPrompt.trim().length
      : null;
  const lastSavedLength =
    latestSaved?.content?.trim().length ?? null;

  const firstSaved =
    scoredVersions[0] ?? null;
  const timelineSummary = formatDuration(
    firstSaved?.timestamp,
    latestSaved?.timestamp
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Prompt Evolution Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track prompt refinement metrics across saved versions and current score improvements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {versions.length} saved version{versions.length === 1 ? "" : "s"}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {evaluation?.framework?.name || evaluation?.framework || "Framework unknown"}
          </span>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <MetricCard
          title="Current Prompt Score"
          value={formatNumber(currentScore)}
          note="Latest evaluation from the active prompt."
          accent="blue"
        />

        <MetricCard
          title="Previous Prompt Score"
          value={formatNumber(previousScore)}
          note="Most recent saved version score available in version history."
          accent="slate"
        />

        <MetricCard
          title="Score Improvement"
          value={formatChange(scoreImprovement)}
          note={
            improvementPercentage !== null
              ? `Up ${formatPercent(improvementPercentage)} versus the last saved score.`
              : "No prior saved score available."
          }
          accent={scoreImprovement >= 0 ? "emerald" : "rose"}
          badge={
            improvementPercentage !== null
              ? formatPercent(improvementPercentage)
              : undefined
          }
        />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-3">
        <MetricCard
          title="Framework Currently Used"
          value={evaluation?.framework?.name || evaluation?.framework || "Unknown"}
          subtitle="Selected by the analysis engine for this prompt."
          accent="slate"
        />

        <MetricCard
          title="Improvement Percentage"
          value={formatPercent(improvementPercentage)}
          subtitle="Relative change versus the most recently saved prompt score."
          accent="emerald"
        />

        <MetricCard
          title="Prompt Length Trend"
          value={
            currentLength !== null
              ? `${currentLength} chars`
              : "—"
          }
          subtitle={describeTrend(currentLength, lastSavedLength)}
          accent="amber"
        />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs uppercase tracking-wide text-slate-500">
            Timeline Summary
          </div>
          <div className="mt-3 text-sm text-slate-700">
            {timelineSummary}
          </div>
          <div className="mt-4 space-y-2 text-sm text-slate-600">
            <div>
              <span className="font-semibold text-slate-900">First saved:</span>{" "}
              {firstSaved ? new Date(firstSaved.timestamp).toLocaleDateString() : "N/A"}
            </div>
            <div>
              <span className="font-semibold text-slate-900">Last saved:</span>{" "}
              {latestSaved ? new Date(latestSaved.timestamp).toLocaleDateString() : "N/A"}
            </div>
            <div>
              <span className="font-semibold text-slate-900">Saved versions:</span>{" "}
              {versions.length}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <div className="text-xs uppercase tracking-wide text-slate-500">
            Version History Trend
          </div>
          <div className="mt-3 grid gap-3">
            {scoredVersions.slice(-3).reverse().map((version) => (
              <div
                key={version.id}
                className="rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2 text-sm text-slate-700">
                  <span className="font-semibold">{version.displayNumber || `v${version.versionNumber}`}</span>
                  <span className="text-xs text-slate-500">
                    {new Date(version.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Score {formatNumber(version.score)} • {version.framework || "No framework"}
                </div>
              </div>
            ))}

            {scoredVersions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
                No scored versions available to summarize.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
