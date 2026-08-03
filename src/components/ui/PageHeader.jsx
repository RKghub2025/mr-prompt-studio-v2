import Breadcrumbs from "./Breadcrumbs";
import ActionBar from "./ActionBar";

export default function PageHeader({ title, description, breadcrumbs = [], actions = null }) {
  return (
    <div className="mb-8">
      {breadcrumbs.length ? <Breadcrumbs items={breadcrumbs} /> : null}

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{title}</h1>

          {description && <p className="mt-2 text-slate-600">{description}</p>}
        </div>

        <div>{actions ? <ActionBar>{actions}</ActionBar> : null}</div>
      </div>
    </div>
  );
}