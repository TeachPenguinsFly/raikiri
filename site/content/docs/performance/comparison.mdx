---
title: Compared with others
description: How raikiri differs from other open-source trading frameworks.
---

Each of these projects is good at what it was built for. This table compares design choices, not speed, because none of
them publishes latency numbers measured the same way. Details of other projects are taken from their public
repositories and docs in November 2026; check them for current state.

| | raikiri | Hummingbot | NautilusTrader | Freqtrade | CCXT |
| :-- | :-- | :-- | :-- | :-- | :-- |
| What it is | trading framework and terminal | trading bot framework | trading platform, backtest and live | trading bot | exchange library |
| Core language | C++23 | Python, Cython | Rust, Python API | Python | JS, Python, PHP, C#, Go |
| License | LGPL-3.0 | Apache-2.0 | LGPL-3.0 | GPL-3.0 | MIT |
| Process model | one process per venue, shared memory between them | one process | one process | one process | library inside your process |
| Money type | 64-bit fixed point everywhere | Decimal | fixed point | float | strings or floats, configurable |
| Market data path | venue WebSocket into shared memory | WebSocket per connector | WebSocket per adapter | via CCXT | REST, WebSocket in its pro classes |
| Order transport | WebSocket trade API where the venue has one, REST otherwise | per connector | per adapter | via CCXT | REST, some WebSocket |
| Built-in UI | web terminal across all venues | CLI, dashboard | none | web UI, Telegram | none |
| Rate limits | per-venue budget file, REST and WebSocket | per connector | per adapter | via CCXT | per exchange |
| Backtesting | simulated venue and replay; full engine in Pro | yes | yes | yes | no |

## When to pick raikiri

- You trade the same assets on many venues at once and want their books in one place, read in nanoseconds.
- You want a strategy in C++ with no garbage collector between the quote and the order.
- You need an audit trail: binary journals per process and every risk decision recorded.

## When to pick something else

- You want Python strategies end to end and a big community of examples: Hummingbot or Freqtrade.
- You want one engine for research backtests and live trading with a Python API: NautilusTrader.
- You need one function call against a hundred exchanges and latency is not a concern: CCXT.
