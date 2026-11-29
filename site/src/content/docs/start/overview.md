---
title: What raikiri is
description: An open-source C++ framework for trading on crypto exchanges, and what it does for you.
---

raikiri is a set of small C++ programs that run on one Linux or macOS machine. They connect to crypto exchanges, turn
each exchange's messages into one format, keep that data in shared memory, and send orders back through a single risk
check. A web terminal and an HTTP API sit on top.

Most trading teams build the same plumbing before they can test an idea: exchange connections, symbol mapping, rate
limits, order signing, bookkeeping. raikiri ships that part. A strategy is a plain C++ class that reacts to quotes,
trades and fills, and it can stay closed source.

## What it does

| Area | What you get |
| :-- | :-- |
| Market data | Quotes, depth, trades, funding and option greeks from 43 venues: 29 spot, 40 perpetual, 1 dated futures, 6 options |
| Order entry | 24 venues. WebSocket order entry on Binance, Bybit, OKX, Bitget, Gate, KuCoin, Hyperliquid and Lighter; REST elsewhere |
| Signing | HMAC keys, EVM wallets (EIP-712 and agent wallets) and Lighter's Schnorr key |
| Risk | Per-strategy notional, price band and open-order limits; no new order until a person declares the desk's capital |
| Routing | Split an order across venues by price after fees; TWAP and VWAP |
| Storage | Binary journals per process, copied into PostgreSQL; one-minute candles with backfill from each venue's history |
| Access | Web terminal, HTTP and WebSocket admin API with an OpenAPI spec, Python and C++ SDKs, Prometheus metrics |

## Who it is for

- Small desks and prop traders who want their own execution stack without writing forty exchange adapters.
- Quant developers who prototype in Python and need the same orders to reach real venues.
- Teams that already have strategies and need a fast, auditable path to many venues at once.

## What it is not

raikiri does not hold your funds and it is not a hosted exchange. It ships no trading strategy: the strategies in the
repository are examples. If you want a managed deployment with routing across accounts, RFQ, treasury and prediction
markets, see [raikiri Pro](/raikiri/pro/).

## License

LGPL-3.0. Your strategy can link raikiri and stay closed source. If you distribute changes to raikiri itself, you
publish them under the same license. raikiri comes with no warranty, and trading can lose money.
