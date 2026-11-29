import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Code2,
  Cpu,
  Database,
  Gauge,
  Layers,
  ShieldCheck,
  Terminal,
  Waypoints,
} from 'lucide-react';
import { Venues } from '@/components/venues';
import { asset, repoUrl } from '@/lib/shared';

const stats = [
  { value: '43', label: 'venues: spot, perp, futures, options' },
  { value: '24', label: 'with order entry, 8 over WebSocket' },
  { value: '83 ns', label: 'between two processes, p50' },
  { value: '0.7 ns', label: 'to read the latest quote' },
];

const paths = [
  {
    icon: Terminal,
    title: 'Run the terminal',
    text: 'Build raikiri and open live books from every venue.',
    href: '/docs/start/quickstart',
  },
  {
    icon: Code2,
    title: 'Write a strategy',
    text: 'Strategies are C++ classes with callbacks.',
    href: '/docs/guides/strategy',
  },
  {
    icon: Waypoints,
    title: 'Client API',
    text: 'Trade from another machine with the Python or C++ SDK.',
    href: '/docs/guides/client-api',
  },
  {
    icon: BookOpen,
    title: 'Architecture',
    text: 'Processes, shared memory and the order path.',
    href: '/docs/concepts/architecture',
  },
];

const features = [
  {
    icon: Boxes,
    title: 'One process per venue',
    text: 'Each exchange runs in its own gatewayd, so a failure on one venue does not affect the others.',
  },
  {
    icon: Cpu,
    title: 'Shared memory, no broker',
    text: 'Gateways write quotes, trades and fills to memory-mapped segments that strategies read in place.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk gate on every order',
    text: 'Notional, price band and open-order limits per strategy.',
  },
  {
    icon: Layers,
    title: 'Order routing',
    text: 'Split an order across venues by price after fees. TWAP and VWAP.',
  },
  {
    icon: Gauge,
    title: 'Rate limits',
    text: 'Per-venue REST and WebSocket budgets set below each venue\'s published limits.',
  },
  {
    icon: Database,
    title: 'Journals',
    text: 'Each process writes a binary journal, copied to PostgreSQL in the background.',
  },
];


export default function HomePage() {
  return (
    <main className="relative flex-1 overflow-hidden">

      <section className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 pt-20 pb-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-surface2 px-3 py-1 font-mono text-xs text-neutral2">
            <span className="size-1.5 rounded-full bg-rk-green" />
            v0.1.0-beta.1 · LGPL-3.0 · C++23
          </p>
          <h1 className="text-[40px] font-book leading-[1.05] tracking-[-0.02em] text-balance sm:text-[52px]">
            Trading infrastructure for 43 crypto venues
          </h1>
          <p className="mt-6 max-w-xl text-[19px] leading-[1.5] tracking-[-0.01em] text-neutral2 text-pretty">
            An open-source C++ framework that connects to 43 crypto exchanges, normalises their market data into shared
            memory and sends orders through one risk check.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/docs/start/quickstart"
              className="inline-flex items-center gap-2 rounded-xl bg-fd-primary px-5 py-3 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              Quickstart <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center rounded-xl bg-surface2 px-5 py-3 text-sm font-medium transition-colors hover:bg-surface3"
            >
              Documentation
            </Link>
            <a
              href={repoUrl}
              className="inline-flex items-center rounded-lg px-4 py-2.5 text-sm font-medium text-neutral2 transition-colors hover:text-fd-foreground"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-surface2">
          <div className="flex items-center gap-1.5 border-b px-4 py-3">
            <span className="size-2.5 rounded-full bg-fd-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-fd-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-fd-muted-foreground/30" />
            <span className="ms-3 font-mono text-xs text-neutral2">terminal</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
            <span className="text-neutral2">$ </span>git clone {repoUrl}.git{'\n'}
            <span className="text-neutral2">$ </span>cd raikiri && make deps && make build{'\n'}
            <span className="text-neutral2">$ </span>make up{'\n'}
            {'  '}<span className="text-rk-green">gatewayd</span> binance → /tmp/raikiri-dev/binance.log{'\n'}
            {'  '}<span className="text-rk-green">gatewayd</span> bybit → /tmp/raikiri-dev/bybit.log{'\n'}
            {'  '}<span className="text-neutral2">… 41 more</span>{'\n'}
            {'  '}<span className="text-rk-sky">admind</span> → http://127.0.0.1:8787{'\n'}
            {'  '}<span className="text-rk-sky">terminal</span> → http://127.0.0.1:5173
          </pre>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-fd-border md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface2 px-6 py-6">
              <div className="text-[32px] font-book leading-none tracking-[-0.02em] tabular-nums">{s.value}</div>
              <div className="mt-1 text-sm text-neutral2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <h2 className="text-[28px] font-medium leading-tight tracking-[-0.015em]">Documentation</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map(({ icon: Icon, title, text, href }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-2xl bg-surface2 p-5 transition-colors hover:bg-surface3"
            >
              <Icon className="size-5 text-rk-sky" />
              <div className="mt-4 flex items-center gap-1 font-medium">
                {title}
                <ArrowRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-1.5 text-sm text-neutral2">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <img
          src={asset('/img/terminal.png')}
          alt="The raikiri terminal: one market's chart with every venue's price, the venues side by side and the order book"
          className="w-full rounded-2xl"
        />
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <h2 className="text-[28px] font-medium leading-tight tracking-[-0.015em]">Features</h2>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <div className="flex size-9 items-center justify-center rounded-xl bg-surface2">
                <Icon className="size-4 text-rk-sky" />
              </div>
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral2">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-[28px] font-medium leading-tight tracking-[-0.015em]">43 venues, CEX and DEX</h2>
          <Link href="/docs/venues" className="text-sm font-medium text-fd-primary">
            What each supports →
          </Link>
        </div>
        <Venues compact />
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-surface2 px-8 py-12 md:px-12">
          <h2 className="max-w-2xl text-[36px] font-book leading-[1.1] tracking-[-0.02em] text-balance">
            raikiri Pro
          </h2>
          <p className="mt-4 max-w-2xl text-neutral2">
            A private edition with routing across accounts, an RFQ engine, treasury, prediction-market trading and a
            Python backtester, deployed per client.
          </p>
          <Link
            href="/docs/pro"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-fd-primary px-5 py-3 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            Read more <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
