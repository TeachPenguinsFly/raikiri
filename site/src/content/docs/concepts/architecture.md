---
title: Architecture
description: The processes raikiri runs, how they talk, and why each venue gets its own process.
---

raikiri runs as a few small programs on one machine. Gateways talk to exchanges, strategies read the gateways' memory,
and everything each process sees or does lands in its own journal.

```mermaid
flowchart TB
    X["exchanges"] -- "WebSocket · REST" --> G["gatewayd · one per venue"]
    G -- "shared memory" --> K["strategyd · strategies + risk gate"]
    K -- "order ring" --> G
    G & K --> J["journals"] --> P[("PostgreSQL")]
    G -- "trades" --> C["candled"] --> P
    G & P --> A["admind"]
    A --> T(["terminal"])
    A --> D["apid"] --> R(["your programs"])
```

## The processes

| Process | Role |
| :-- | :-- |
| `gatewayd` | One per exchange and market, such as Binance perpetuals or Deribit options. Holds the venue's connections, turns its messages into raikiri's records, signs and sends orders. |
| `strategyd` | Runs strategies on one thread with one book across every gateway it reads. Holds the risk gate. |
| `admind` | HTTP and WebSocket server for the terminal and your scripts. |
| `apid` | Client API for programs on other machines, in front of `admind`: API keys, HMAC signing, permissions, idempotency, audit log. |
| `persisterd` | Copies each process's journal into PostgreSQL in the background. |
| `candled` | Folds every trade into one-minute candles and fills missed minutes from each venue's public history. |
| `refd` | Optional: one reference price per asset across venues. |

## One process per venue

Exchanges fail on their own schedule: a socket drops, an IP is banned for an hour, a channel is renamed. With each
venue in its own process the failure stays there. That gateway's data stops updating, every reader sees its heartbeat
stop, and the other venues carry on. A gateway can be restarted, rebuilt or replaced without touching the rest.

## Life of a quote

1. The venue sends a WebSocket frame. `gatewayd` parses it in place with simdjson.
2. Prices and sizes become fixed-point ticks and lots. A value that is not a multiple of the instrument's tick or lot
   is refused, since it means the venue changed its format.
3. The gateway writes the quote into its seqlock table in shared memory, stamped with the venue's clock and the local
   receive time.
4. `strategyd` reads the newest value in place and calls `on_bbo` on each strategy that subscribed.
5. `admind` reads the same table and streams it to the terminal.

There is no broker in between. Reading a quote costs well under a nanosecond; see [Benchmarks](/raikiri/performance/benchmarks/).

## Threading

Each gateway runs its venue I/O on its own event loop. `strategyd` runs strategies on one thread, so a strategy never
needs a lock. A reader with nothing to do sleeps until a gateway writes again. Pinning threads to
cores is supported by the benchmarks on Linux; the daemons do not pin yet.

## Crash and restart

Every process can be killed at any moment. A gateway rebuilds its state from the venue on start. `strategyd` restores
open orders from its journal and waits for the venue to confirm them before it trades. Shared-memory segments carry a
layout version, and a gateway and a kernel built with different layouts refuse to attach rather than misread each
other.
