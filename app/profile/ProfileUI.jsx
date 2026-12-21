export const inputCls = 'min-h-12 w-full rounded-[30px] border border-chocolate/[.22] bg-cream px-5 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 placeholder:text-[12px] focus:border-chocolate read-only:bg-surface read-only:text-muted';
export const btnSolid = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[40px] bg-chocolate px-7 text-[13px] text-cream transition hover:bg-ink active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60';
export const btnOutline = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[40px] border border-chocolate/[.22] px-7 text-[13px] text-chocolate transition-colors hover:bg-pale';

export function PageTitle({ title, desc, children }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[22px] font-normal leading-[1.6] text-chocolate sm:text-[26px]">{title}</h1>
        {desc && <p className="mt-0.5 text-xs text-muted">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

export function Field({ label, id, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs text-chocolate">{label}</label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 px-2 text-[11px] text-red-800">{error}</p>
      ) : (
        hint && <p className="mt-1.5 px-2 text-[10px] text-muted">{hint}</p>
      )}
    </div>
  );
}

export function EmptyState({ title, text, children }) {
  return (
    <div className="rounded-[30px] bg-surface px-5 py-14 text-center">
      <h2 className="mb-1.5 mt-2.5 text-lg font-normal">{title}</h2>
      <p className="mb-5 text-xs text-muted">{text}</p>
      {children}
    </div>
  );
}
