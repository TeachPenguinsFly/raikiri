---
title: Simulate and replay
description: Run the whole pipeline against a simulated venue, and read back what happened.
---

## The simulated venue

`sim` is a venue adapter like any other, with a local matching engine instead of an exchange. It seeds its own capital,
so a strategy can trade at once.

```sh
make demo
```

`make demo` builds a release binary set, starts `gatewayd` on the simulated venue and `strategyd` with the demo maker,
runs for ten seconds, and prints a latency table at the end.

## Paper API

To try the client SDKs without a venue, use the [paper deployment](/raikiri/guides/client-api/#try-it-without-a-venue).

## Replay a journal

Every process writes a binary journal. `replay` decodes it.

```sh
replay /tmp/raikiri-dev/journal/gatewayd-binance --stats
replay /tmp/raikiri-dev/journal/gatewayd-binance | head -20     # records as text
```

Use it to check what a gateway received at a given moment, or to count records per type after a session.

## Backtesting

The open framework ships the simulated venue and journal replay. A backtesting engine with fill models and parameter
sweeps is part of [raikiri Pro](/raikiri/pro/strategies/).
