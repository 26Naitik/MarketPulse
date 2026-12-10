export default function FormInput({
  label,
  id,
  error,
  type = 'text',
  options = [],
  className = '',
  ...props
}) {
  const inputClasses = `w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 ${
    error ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300 bg-white'
  } ${className}`;

  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      {type === 'select' ? (
        <select id={id} className={inputClasses} {...props}>
          {options.map((opt) => {
            const val = typeof opt === 'string' ? opt : opt.value;
            const lbl = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={val} value={val}>
                {lbl}
              </option>
            );
          })}
        </select>
      ) : (
        <input id={id} type={type} className={inputClasses} {...props} />
      )}
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  );
}
