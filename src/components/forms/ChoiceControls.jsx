/* Radio group and checkbox (T058). Label + control share one hit target (no dead zones). */
export function RadioGroup({ name, legend, legendMode = 'visible', options, value, onChange, error, variant = 'dot', className = '' }) {
  const legendClass = legendMode === 'visible' ? 'mb-2 text-[16px] leading-6 font-medium text-midnight-navy' : 'sr-only';
  return (
    <fieldset className={className} aria-describedby={error ? `${name}-error` : undefined}>
      <legend className={legendClass}>{legend}</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map((o) =>
          variant === 'pill' ? (
            <label key={o.value} className="cursor-pointer">
              <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="peer sr-only" />
              <span className="inline-flex min-h-9 items-center rounded-button border border-hairline px-5 text-[16px] peer-checked:border-electric-blue peer-checked:bg-electric-blue peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-black">
                {o.label}
              </span>
            </label>
          ) : (
            <label key={o.value} className="flex cursor-pointer items-center gap-2 text-[15px] leading-6">
              <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="size-4 accent-signal-green" />
              {o.label}
            </label>
          ),
        )}
      </div>
      {error ? (
        <p id={`${name}-error`} className="mt-1 text-[14px] leading-5 font-medium text-inline-link">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export function Checkbox({ id, checked, onChange, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5 text-[14px] leading-5">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-4 shrink-0 accent-signal-green"
        />
        <span>{children}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-[14px] leading-5 font-medium text-inline-link">
          {error}
        </p>
      ) : null}
    </div>
  );
}
