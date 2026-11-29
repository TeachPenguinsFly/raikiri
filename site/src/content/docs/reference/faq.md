---
title: FAQ
description: Short answers to common questions.
---

## Do I need API keys to try it?

No. Market data from every venue is public. Keys are needed only to trade.

## Does it run on Windows?

Not natively. It builds and runs on Linux and macOS; on Windows use WSL2.

## Can I write strategies in Python?

Strategies inside `strategyd` are C++. Python programs trade through the client API and the Python SDK, from the same
machine or another one. Pro adds a Python backtester.

## Is my strategy code covered by the LGPL?

No. A strategy that links raikiri can stay closed source. Changes you distribute to raikiri itself are published under
the LGPL.

## Where are my keys stored?

Wherever you keep them. raikiri reads them by reference (`env:`, `file:`, `exec:`, `op://`) and holds them in locked
memory that is zeroed on exit.

## Why does the risk gate refuse my first order?

No order passes until a person declares the desk's capital. Use `POST /v1/risk/capital`, the Risk page, or
`--seed-capital` for a first figure.

## A venue shows no data.

Check its log under `/tmp/raikiri-dev/`. A count of zero for a stream means the venue renamed a channel or stopped
publishing it. Some venues block certain regions; try `curl` to the venue's API from the same machine.

## Is it production ready?

It is in public beta. Market data runs on all 43 venues and order entry is implemented on 24, but not every order path
has run against a real account yet. Start on the simulated venue, then with the smallest size a venue allows.
