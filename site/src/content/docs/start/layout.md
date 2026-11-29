---
title: Repository layout
description: Where each part of raikiri lives in the repository.
---

```txt
raikiri/
├── apps/            the programs: gatewayd, strategyd, admind, apid, persisterd, candled, refd, replay, launcher
├── libs/
│   ├── shm/         shared-memory segments, seqlock tables and rings
│   ├── venues/      one adapter per exchange (43 + a simulated venue)
│   ├── exec/        what each venue supports: order types, transports, signing
│   ├── oms/         order state and the risk gate
│   ├── joe/         routing, TWAP and VWAP
│   ├── strategy/    the interface strategies implement
│   ├── journal/     the SBE journals
│   ├── candles/     one-minute candles and each venue's history reader
│   ├── clientapi/   the signed client API behind apid
│   └── ...          book, portfolio, options, reference prices, logging, HTTP
├── schema/          admin-api.yaml, client-api.yaml (OpenAPI), journal.xml (SBE)
├── sdk/             Python and C++ client SDKs
├── examples/        eight programs in each language, plus a paper deployment
├── frontend/        the terminal: React, Vite, Tailwind
├── bench/           benchmarks (make bench)
├── tests/           unit and integration tests
├── config/          venues.yaml: rate limits per venue
├── sql/migrations/  PostgreSQL schema
└── deploy/          Linux build in Docker and systemd units
```

## Where to start reading

| If you want to | Read |
| :-- | :-- |
| see how a venue is wired | `libs/venues/bybit` |
| follow an order | `libs/oms`, then `apps/strategyd/main.cpp` |
| understand the transport | `libs/shm`, then [Shared memory](/raikiri/concepts/shared-memory/) |
| write a strategy | `libs/strategies/include/raikiri/strategies/demo_maker.hpp` |
| call the API | `schema/admin-api.yaml` |
