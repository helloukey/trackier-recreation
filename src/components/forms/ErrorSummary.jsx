/* After a failed submit (contracts/forms.md): role=alert, focusable, one link per invalid field. */
export default function ErrorSummary({ errors, labels, ref }) {
  const entries = Object.entries(errors);
  return (
    <div ref={ref} role="alert" tabIndex={-1} className="mb-5 rounded-button border border-brand-pink bg-white p-4 text-[14px] leading-5 text-black">
      <p className="font-semibold">Please fix {entries.length === 1 ? 'this field' : `these ${entries.length} fields`}:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {entries.map(([name, msg]) => (
          <li key={name}>
            <a href={`#${name}`} className="text-inline-link underline underline-offset-2">
              {labels[name] ?? name}: {msg}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
