const STATUS_COLORS = {
  Active: 'bg-emerald-100 text-emerald-800',
  Inactive: 'bg-slate-100 text-slate-600',
  Converted: 'bg-emerald-100 text-emerald-800',
  Lost: 'bg-rose-100 text-rose-700',
  Pending: 'bg-amber-100 text-amber-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Overdue: 'bg-rose-100 text-rose-700',
};

export default function StatusPill({ status }) {
  const color = STATUS_COLORS[status] || 'bg-blue-100 text-blue-800';
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${color}`}>
      {status}
    </span>
  );
}
