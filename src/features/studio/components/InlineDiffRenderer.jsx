const tokenSplitter = (text = "") =>
  String(text)
    .split(/(\s+)/)
    .filter(Boolean);

const buildLcsMatrix = (a, b) => {
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () =>
    Array(m + 1).fill(0)
  );

  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  return dp;
};

const buildDiffSequence = (original, improved) => {
  const a = tokenSplitter(original);
  const b = tokenSplitter(improved);
  const dp = buildLcsMatrix(a, b);
  const sequence = [];
  let i = a.length;
  let j = b.length;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      sequence.unshift({ type: "equal", token: a[i - 1] });
      i -= 1;
      j -= 1;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      sequence.unshift({ type: "added", token: b[j - 1] });
      j -= 1;
    } else if (i > 0) {
      sequence.unshift({ type: "removed", token: a[i - 1] });
      i -= 1;
    }
  }

  return sequence;
};

const renderFragment = (fragment, side) => {
  const className =
    fragment.type === "added"
      ? "bg-emerald-100 text-emerald-900"
      : fragment.type === "removed"
      ? "bg-rose-100 text-rose-900"
      : "text-slate-700";

  if (side === "original" && fragment.type === "added") {
    return null;
  }

  if (side === "improved" && fragment.type === "removed") {
    return null;
  }

  return (
    <span
      key={`${fragment.type}-${fragment.token}-${Math.random()}`}
      className={`${className} ${fragment.type !== "equal" ? "rounded px-1" : ""}`}
    >
      {fragment.token}
    </span>
  );
};

const renderTokens = (diff, side) => {
  if (!diff.length) {
    return (
      <span className="text-slate-500">No content.</span>
    );
  }

  return diff.map((fragment) => renderFragment(fragment, side));
};

export default function InlineDiffRenderer({
  original,
  improved,
  sectionStatus,
  originalLabel = "Original",
  improvedLabel = "Improved",
}) {
  const diff = buildDiffSequence(original, improved);
  const originalFragments = diff.filter(
    (fragment) => fragment.type !== "added"
  );
  const improvedFragments = diff.filter(
    (fragment) => fragment.type !== "removed"
  );

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-semibold text-slate-900">
            Inline Diff
          </div>
          <div className="text-xs text-slate-500">
            {sectionStatus === "added" && "New section added in the target version."}
            {sectionStatus === "removed" && "Section removed from the target version."}
            {sectionStatus === "modified" && "Section content changed; inline edit highlights are shown."}
            {sectionStatus === "unchanged" && "Section content is unchanged."}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-emerald-100 px-2 py-1 text-emerald-800">Added</span>
          <span className="rounded-full bg-rose-100 px-2 py-1 text-rose-800">Removed</span>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-700">Unchanged</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {originalLabel}
          </div>
          <div className="min-h-[6rem] whitespace-pre-wrap rounded-3xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700">
            {renderTokens(originalFragments, "original")}
          </div>
        </div>

        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {improvedLabel}
          </div>
          <div className="min-h-[6rem] whitespace-pre-wrap rounded-3xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700">
            {renderTokens(improvedFragments, "improved")}
          </div>
        </div>
      </div>
    </div>
  );
}
