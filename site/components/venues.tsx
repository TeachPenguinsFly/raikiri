import venues from '@/lib/venues.json';
import { asset } from '@/lib/shared';

const tagColor: Record<string, string> = {
  spot: 'text-rk-green',
  perp: 'text-rk-sky',
  futures: 'text-rk-red',
  options: 'text-rk-amber',
};

export function Venues({ filter = 'all', compact = false }: { filter?: 'all' | 'trading' | 'data'; compact?: boolean }) {
  const list = venues.filter((v) => filter === 'all' || (filter === 'trading' ? v.trading : !v.trading));
  return (
    <ul
      className={`not-prose my-6 grid gap-2 ${compact ? 'grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]' : 'grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))]'}`}
    >
      {list.map((v) => (
        <li key={v.id} className="flex items-center gap-2.5 rounded-lg border bg-fd-card px-3 py-2 transition-colors hover:border-fd-primary/50">
          <img src={asset(`/venues/${v.file}`)} alt="" width={24} height={24} className="size-6 shrink-0 rounded-md" />
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">{v.name}</div>
            {!compact && (
              <div className="flex gap-1.5 font-mono text-[10px] uppercase tracking-wide">
                {v.markets.map((m) => (
                  <span key={m} className={tagColor[m]}>
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
