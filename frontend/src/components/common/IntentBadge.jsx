export default function IntentBadge({ score = 0 }) {
  let label = 'Low Intent';
  let style = 'bg-slate-100 text-slate-700';

  if (score >= 70) {
    label = 'High Intent';
    style = 'bg-emerald-100 text-emerald-800';
  } else if (score >= 40) {
    label = 'Medium Intent';
    style = 'bg-amber-100 text-amber-800';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${style}`}>
      <span>{score}</span>
      <span>•</span>
      <span>{label}</span>
    </span>
  );
}
