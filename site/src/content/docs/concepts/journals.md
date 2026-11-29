---
title: Journals and storage
description: How every process records what it saw and did, and how that reaches PostgreSQL.
---

Each process appends what it saw and did to its own journal: a memory-mapped file in SBE, a compact binary format with
a schema (`schema/journal.xml`). Every frame carries a CRC32C.

| Store | Written by | Holds |
| :-- | :-- | :-- |
| Journal files | every process | quotes, trades, orders, fills, risk decisions |
| PostgreSQL | `persisterd`, `candled` | the same records as rows, one-minute candles |
| Audit log | `strategyd`, `apid` | who changed what: capital, limits, keys |

`persisterd` copies journals into PostgreSQL in the background, so trading never waits on the database. If the
database is down, journals keep growing and the copy catches up later.

## Reading a journal

```sh
replay /tmp/raikiri-dev/journal/gatewayd-bybit --stats       # counts per record type
replay /tmp/raikiri-dev/journal/gatewayd-bybit | head        # records as text
```

## Schema

`sql/migrations/` holds the PostgreSQL schema. `make db-migrate` applies it, and `make db-shell` opens `psql`.
