export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="not-prose my-8 grid grid-cols-2 overflow-hidden rounded-2xl bg-fd-border gap-px md:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="flex flex-col gap-1 bg-surface2 px-5 py-5">
          <span className="text-[28px] font-book leading-none tracking-[-0.02em] tabular-nums">{s.value}</span>
          <span className="text-xs text-neutral2">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="ms-1.5 inline-flex items-center rounded-md border border-rk-amber/40 bg-rk-amber/10 px-1.5 py-0.5 align-middle font-mono text-[10px] font-medium uppercase tracking-wide text-rk-amber">
      {children}
    </span>
  );
}
