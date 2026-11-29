---
title: Add a venue
description: The shape of a venue adapter and the steps to add one.
---

Each venue is a library under `libs/venues/<name>`. A market-data adapter is about 3,500 lines: catalogue, symbol map,
book, envelope dispatch, REST builder and WebSocket client. Order entry adds a signer, an execution client and the
reconciliation pulls. Bybit is a good one to copy.

```txt
libs/venues/bybit/
├── include/raikiri/venues/bybit/   public headers: book, errors, terms
└── src/
    ├── venue.cpp          registration and wiring
    ├── instruments.cpp    the catalogue: symbols, tick, lot, minimums
    ├── marketdata/        public WebSocket: subscribe, parse, write to shared memory
    ├── userstream/        private WebSocket: acks, fills, positions
    ├── exec_client.cpp    order entry: sign, send, map errors
    ├── rest/              REST calls: snapshots, history, reconciliation
    └── types/             the venue's message shapes
```

## Steps

1. Capture fixtures from the live venue first, into `tests/venues/<name>/fixtures`, with a README that names each
   file's endpoint and capture date.
2. Write the parsers against those bytes. Get tick and lot sizes exactly right; everything downstream is integer
   counts of them.
3. Wire the client and run `gatewayd --venue=<name> --duration 20`. Every stream count must be non-zero.
4. Register the venue in four places: `VenueId` in `libs/domain`, the caps row in `libs/exec`, the factory, and
   `register_adapter()` in `apps/gatewayd/main.cpp`. Registration is explicit because with static self-registration
   the linker can drop a venue from a static library without a diagnostic.
5. Add the venue's rate limits to `config/venues.yaml` at about 90% of its published figures.
6. For chart history, add a kline reader in `libs/candles/src/venues`.
7. Order entry is tested on a real account with the smallest size the venue allows, through the production client API
   path.

## What reviewers check

- Integer prices and sizes: no `double` on any path that carries money.
- Distinct states for "cannot report", "request failed" and "reported zero".
- Reconnects with backoff, and resubscribes that respect the venue's limits.
- No secret in a log line or an error message.
