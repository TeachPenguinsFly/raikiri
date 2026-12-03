import Link from 'next/link';

/** Sidebar card that sets raikiri Pro apart from the open framework documented here. */
export function ProBanner() {
  return (
    <Link
      href="/docs/pro"
      className="group block rounded-lg border border-sky-500/30 bg-sky-500/[0.06] p-3 text-sm transition-colors hover:border-sky-500/60 hover:bg-sky-500/10"
    >
      <span className="flex items-center gap-2 font-medium text-fd-foreground">
        raikiri Pro
        <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
          Managed
        </span>
      </span>
      <span className="mt-1 block text-xs leading-snug text-fd-muted-foreground">
        Our managed edition, run by TPF Labs on our infrastructure.
      </span>
    </Link>
  );
}
