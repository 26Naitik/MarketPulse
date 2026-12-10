export default function ModulePlaceholderPage({
  title,
  phase,
  description,
  collections = [],
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
        Scheduled for {phase}
      </div>
      <h2 className="mt-3 text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">{description}</p>

      {collections.length > 0 && (
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Backend Mongoose Models Already Prepared
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {collections.map((col) => (
              <span
                key={col}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {col}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
