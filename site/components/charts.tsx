'use client';
import { useState } from 'react';

const fmt = (v: number, unit: string) =>
  `${v >= 100 || Number.isInteger(v) ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)}${unit ? ` ${unit}` : ''}`;

function niceStep(v: number) {
  const p = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

/** Axis ticks at round steps from zero to just past the largest value. */
function axis(v: number) {
  const step = niceStep(v / 4);
  const n = Math.ceil(v / step);
  return { max: n * step, ticks: Array.from({ length: n + 1 }, (_, i) => i * step) };
}

function Frame({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <figure className="not-prose my-6 rounded-2xl bg-surface2 p-5">
      <figcaption className="mb-4">
        <div className="text-sm font-medium">{title}</div>
        {note && <div className="mt-0.5 text-xs text-neutral2">{note}</div>}
      </figcaption>
      {children}
    </figure>
  );
}

/** One series, horizontal bars, value labelled at the bar end. */
export function BarChart({
  title,
  note,
  unit = 'ns',
  rows,
}: {
  title: string;
  note?: string;
  unit?: string;
  rows: { label: string; value: number; detail?: string }[];
}) {
  const [hover, setHover] = useState<number | null>(null);
  const { max, ticks } = axis(Math.max(...rows.map((r) => r.value)));
  const W = 640;
  const labelW = 150;
  const plotW = W - labelW - 70;
  const bar = 18;
  const gap = 14;
  const H = rows.length * (bar + gap) + 24;
  const x = (v: number) => labelW + (v / max) * plotW;

  return (
    <Frame title={title} note={note}>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={title}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={0} y2={H - 20} className="stroke-fd-border" strokeWidth={1} />
              <text x={x(t)} y={H - 4} textAnchor="middle" className="fill-neutral3 text-[11px] tabular-nums">
                {t === 0 ? '0' : fmt(t, unit)}
              </text>
            </g>
          ))}
          {rows.map((r, i) => {
            const y = i * (bar + gap) + 4;
            const w = Math.max(x(r.value) - labelW, 4);
            const rad = Math.min(4, w);
            return (
              <g
                key={r.label}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className="cursor-default"
              >
                <rect x={0} y={y - gap / 2} width={W} height={bar + gap} fill="transparent" />
                <text x={labelW - 12} y={y + bar / 2 + 4} textAnchor="end" className="fill-neutral1 text-[12px]">
                  {r.label}
                </text>
                <path
                  d={`M${labelW},${y} h${w - rad} q${rad},0 ${rad},${rad} v${bar - 2 * rad} q0,${rad} -${rad},${rad} h-${w - rad} z`}
                  className="fill-[var(--chart-1)] transition-opacity"
                  opacity={hover === null || hover === i ? 1 : 0.45}
                />
                <text x={labelW + w + 8} y={y + bar / 2 + 4} className="fill-neutral1 text-[12px] tabular-nums">
                  {fmt(r.value, unit)}
                </text>
              </g>
            );
          })}
        </svg>
        {hover !== null && rows[hover].detail && (
          <div
            className="pointer-events-none absolute right-2 top-0 rounded-lg bg-fd-popover px-3 py-2 text-xs shadow-lg"
            role="status"
          >
            <div className="font-medium">{rows[hover].label}</div>
            <div className="text-neutral2">{rows[hover].detail}</div>
          </div>
        )}
      </div>
    </Frame>
  );
}

/** Up to two series over a numeric x, with a legend, end labels and a crosshair. */
export function LineChart({
  title,
  note,
  unit = 'ns',
  xLabel,
  xs,
  series,
}: {
  title: string;
  note?: string;
  unit?: string;
  xLabel: string;
  xs: number[];
  series: { name: string; values: number[] }[];
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = 260;
  const L = 52;
  const R = 150;
  const T = 12;
  const B = 36;
  const { max, ticks } = axis(Math.max(...series.flatMap((s) => s.values)));
  const xMin = 0;
  const xMax = Math.max(...xs);
  const px = (v: number) => L + ((v - xMin) / (xMax - xMin)) * (W - L - R);
  const py = (v: number) => T + (1 - v / max) * (H - T - B);
  const colors = ['var(--chart-1)', 'var(--chart-2)'];

  return (
    <Frame title={title} note={note}>
      <div className="mb-3 flex flex-wrap gap-4 text-xs text-neutral2">
        {series.map((s, i) => (
          <span key={s.name} className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded-full" style={{ background: colors[i] }} />
            {s.name}
          </span>
        ))}
      </div>
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          role="img"
          aria-label={title}
          onMouseLeave={() => setHover(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={L} x2={W - R} y1={py(t)} y2={py(t)} className="stroke-fd-border" strokeWidth={1} />
              <text x={L - 8} y={py(t) + 4} textAnchor="end" className="fill-neutral3 text-[11px] tabular-nums">
                {t === 0 ? '0' : fmt(t, unit)}
              </text>
            </g>
          ))}
          {xs.map((v) => (
            <text key={v} x={px(v)} y={H - B + 18} textAnchor="middle" className="fill-neutral3 text-[11px] tabular-nums">
              {v.toLocaleString('en-US')}
            </text>
          ))}
          <text x={(L + W - R) / 2} y={H - 2} textAnchor="middle" className="fill-neutral3 text-[11px]">
            {xLabel}
          </text>
          {hover !== null && (
            <line x1={px(xs[hover])} x2={px(xs[hover])} y1={T} y2={H - B} className="stroke-neutral3" strokeDasharray="3 3" />
          )}
          {series.map((s, i) => {
            const d = s.values.map((v, j) => `${j ? 'L' : 'M'}${px(xs[j])},${py(v)}`).join(' ');
            const last = s.values.length - 1;
            return (
              <g key={s.name}>
                <path d={d} fill="none" stroke={colors[i]} strokeWidth={2} strokeLinejoin="round" />
                {s.values.map((v, j) => (
                  <circle
                    key={j}
                    cx={px(xs[j])}
                    cy={py(v)}
                    r={hover === j ? 5 : 4}
                    fill={colors[i]}
                    className="stroke-surface2"
                    strokeWidth={2}
                  />
                ))}
                <text x={px(xs[last]) + 10} y={py(s.values[last]) + 4} className="fill-neutral1 text-[12px]">
                  {s.name}
                </text>
              </g>
            );
          })}
          {xs.map((v, j) => {
            const left = j === 0 ? L : (px(xs[j - 1]) + px(v)) / 2;
            const right = j === xs.length - 1 ? W - R : (px(v) + px(xs[j + 1])) / 2;
            return (
              <rect key={v} x={left} y={T} width={right - left} height={H - T - B} fill="transparent" onMouseEnter={() => setHover(j)} />
            );
          })}
        </svg>
        {hover !== null && (
          <div className="pointer-events-none absolute left-14 top-2 rounded-lg bg-fd-popover px-3 py-2 text-xs shadow-lg" role="status">
            <div className="font-medium">
              {xs[hover].toLocaleString('en-US')} {xLabel.toLowerCase()}
            </div>
            {series.map((s, i) => (
              <div key={s.name} className="flex items-center gap-2 text-neutral2">
                <span className="size-2 rounded-full" style={{ background: colors[i] }} />
                {s.name}: <span className="text-neutral1 tabular-nums">{fmt(s.values[hover], unit)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Frame>
  );
}
