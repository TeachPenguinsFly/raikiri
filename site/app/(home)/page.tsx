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
    text: 'Live books from every venue on one screen, on your laptop.',
    href: '/docs/start/quickstart',
  },
  {
    icon: Code2,
    title: 'Write a strategy',
    text: 'A C++ class with callbacks. It links raikiri and stays closed source.',
    href: '/docs/guides/strategy',
  },
  {
    icon: Waypoints,
    title: 'Trade from Python',
    text: 'Signed HTTP and WebSocket API with Python and C++ SDKs.',
    href: '/docs/guides/client-api',
  },
  {
    icon: BookOpen,
    title: 'Read the internals',
    text: 'Processes, shared memory, the life of an order, fixed-point money.',
    href: '/docs/concepts/architecture',
  },
];

const features = [
  {
    icon: Boxes,
    title: 'One process per venue',
    text: 'Each exchange runs in its own gatewayd. A ban or a dropped socket stays there; the rest keep trading.',
  },
  {
    icon: Cpu,
    title: 'Shared memory, no broker',
    text: 'Gateways write quotes, trades and fills into memory-mapped segments. Strategies read them in place.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk gate on every order',
    text: 'Notional, price band and open-order limits per strategy. Nothing trades until capital is declared.',
  },
  {
    icon: Layers,
    title: 'Smart order routing',
    text: 'Split an order across venues by price after fees, with TWAP and VWAP and depth caps per child.',
  },
  {
    icon: Gauge,
    title: 'Rate limits handled',
    text: 'A request budget per venue at about 90% of its published limit, for REST and WebSocket.',
  },
  {
    icon: Database,
    title: 'Everything recorded',
    text: 'Binary SBE journals per process, copied into PostgreSQL in the background, readable with replay.',
  },
];

const audiences = [
  {
    who: 'For quant developers',
    what: 'Prototype in Python against the paper API, then run the same orders on real venues through the client SDK.',
    href: '/docs/guides/client-api',
    cta: 'Client API',
  },
  {
    who: 'For prop desks',
    what: 'One execution layer for 43 venues, with a risk gate, journals and an audit trail you can read.',
    href: '/docs/concepts/order-path',
    cta: 'Life of an order',
  },
  {
    who: 'For institutions',
    what: 'raikiri Pro adds routing across accounts, RFQ and OTC, treasury, prediction markets and a managed deployment.',
    href: '/docs/pro',
    cta: 'raikiri Pro',
  },
];

export default function HomePage() {
  return (
    <main className="relative flex-1 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-[36rem] bg-[radial-gradient(50rem_24rem_at_70%_0%,rgb(56_189_248/0.14),transparent_70%),radial-gradient(30rem_18rem_at_10%_10%,rgb(47_211_166/0.06),transparent_70%)]"
      />

      <section className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 pt-20 pb-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border bg-fd-card px-3 py-1 font-mono text-xs text-fd-muted-foreground">
            <span className="size-1.5 rounded-full bg-rk-green" />
            v0.1.0-beta.1 · LGPL-3.0 · C++23
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            Trade every crypto venue from one machine
          </h1>
          <p className="mt-6 max-w-xl text-lg text-fd-muted-foreground text-pretty">
            raikiri connects to 43 exchanges, normalises their data into shared memory and sends your orders through one
            risk gate, so the only code you write is the strategy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/docs/start/quickstart"
              className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              Quickstart <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center rounded-lg border bg-fd-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
            >
              Documentation
            </Link>
            <a
              href={repoUrl}
              className="inline-flex items-center rounded-lg px-4 py-2.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border bg-fd-card shadow-2xl shadow-black/40">
          <div className="flex items-center gap-1.5 border-b px-4 py-3">
            <span className="size-2.5 rounded-full bg-fd-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-fd-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-fd-muted-foreground/30" />
            <span className="ms-3 font-mono text-xs text-fd-muted-foreground">terminal</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
            <span className="text-fd-muted-foreground">$ </span>git clone {repoUrl}.git{'\n'}
            <span className="text-fd-muted-foreground">$ </span>cd raikiri && make deps && make build{'\n'}
            <span className="text-fd-muted-foreground">$ </span>make up{'\n'}
            {'  '}<span className="text-rk-green">gatewayd</span> binance → /tmp/raikiri-dev/binance.log{'\n'}
            {'  '}<span className="text-rk-green">gatewayd</span> bybit → /tmp/raikiri-dev/bybit.log{'\n'}
            {'  '}<span className="text-fd-muted-foreground">… 41 more</span>{'\n'}
            {'  '}<span className="text-rk-sky">admind</span> → http://127.0.0.1:8787{'\n'}
            {'  '}<span className="text-rk-sky">terminal</span> → http://127.0.0.1:5173
          </pre>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-fd-border md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-fd-background px-6 py-5">
              <div className="font-mono text-3xl font-semibold tracking-tight tabular-nums">{s.value}</div>
              <div className="mt-1 text-sm text-fd-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Start building</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map(({ icon: Icon, title, text, href }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-xl border bg-fd-card p-5 transition-colors hover:border-fd-primary/50 hover:bg-fd-accent"
            >
              <Icon className="size-5 text-fd-primary" />
              <div className="mt-4 flex items-center gap-1 font-medium">
                {title}
                <ArrowRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-1.5 text-sm text-fd-muted-foreground">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <img
          src={asset('/img/terminal.png')}
          alt="The raikiri terminal: one market's chart with every venue's price, the venues side by side and the order book"
          className="w-full rounded-xl border shadow-2xl shadow-black/40"
        />
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">What is in the box</h2>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <div className="flex size-9 items-center justify-center rounded-lg border bg-fd-card">
                <Icon className="size-4 text-fd-primary" />
              </div>
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <div className="divide-y rounded-xl border">
          {audiences.map((a) => (
            <Link
              key={a.who}
              href={a.href}
              className="group grid gap-2 px-6 py-6 transition-colors hover:bg-fd-accent md:grid-cols-[14rem_1fr_auto] md:items-center md:gap-8"
            >
              <span className="font-medium">{a.who}</span>
              <span className="text-sm text-fd-muted-foreground">{a.what}</span>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-fd-primary">
                {a.cta} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">43 venues, CEX and DEX</h2>
          <Link href="/docs/venues" className="text-sm font-medium text-fd-primary">
            What each supports →
          </Link>
        </div>
        <Venues compact />
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-2xl border bg-fd-card px-8 py-10 md:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-[radial-gradient(circle,rgb(56_189_248/0.18),transparent_70%)]"
          />
          <p className="font-mono text-xs uppercase tracking-widest text-fd-primary">raikiri Pro</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance">
            The private desk we run ourselves, deployed for you
          </h2>
          <p className="mt-4 max-w-2xl text-fd-muted-foreground">
            Routing across accounts, RFQ and OTC flows, a treasury across exchanges and chains, prediction markets, and a
            strategy runtime with backtesting.
          </p>
          <Link
            href="/docs/pro"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            See what Pro adds <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
