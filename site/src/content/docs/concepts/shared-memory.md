---
title: Shared memory
description: How gateways and strategies exchange data without a broker, and which channel each kind of data uses.
---

A gateway writes into a shared-memory segment that it alone owns. Every reader maps that segment and reads it in place.
There is no broker, queue or socket between them.

Each kind of data gets the channel that matches what losing it would cost:

| Data | Channel | Why |
| :-- | :-- | :-- |
| Quotes, depth, funding, greeks, venue positions | Table, newest value wins (seqlock) | Only the latest value matters, so a slow reader skips ahead |
| Trades and order events | Broadcast ring that reports gaps | A missed fill would leave the book wrong, so an overrun is reported |
| Order commands | One-way ring that never drops (SPSC) | A cancel has to arrive even under load |

## Seqlock tables

The writer bumps a sequence number, writes the record, and bumps it again. A reader copies the record and checks that
the number did not change and is even. If it changed, the reader copies again. Readers never block the writer and the
writer never waits for a reader.

## Broadcast rings

One writer, any number of readers, each with its own cursor. When a reader falls more than a ring's length behind, it
is told how many records it missed. A strategy treats a gap in fills as a reason to reconcile with the
venue.

## Command rings

Single producer, single consumer, bounded. `submit` returns `std::expected<ClientOrderId, RejectReason>`, so a
strategy always learns whether its order went down the ring.

## Versions

Each segment starts with a header holding a magic number and the layout version. Until 1.0 a minor release may change
a layout, and its release notes say so.
