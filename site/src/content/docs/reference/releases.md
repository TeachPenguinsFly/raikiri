---
title: Releases
description: Versioning, compatibility and where to get binaries.
---

raikiri follows [semantic versioning](https://semver.org). The current version is **0.1.0-beta.1**.

Until 1.0 any minor release may change the API or a shared-memory layout, and its notes say so. A gateway and a kernel
built with different shared-memory layouts refuse to attach rather than misread each other.

Every push to master that passes the build publishes Linux x86-64 binaries. A new version gets its own release and tag;
any other push replaces the `edge` pre-release. See
[RELEASES.md](https://github.com/TeachPenguinsFly/raikiri/blob/master/RELEASES.md) for what each release changed.

## 0.1.0-beta.1

The first public beta.

- 43 venues across spot, perpetuals, dated futures and options, one gateway per venue and market.
- Order entry on 24 venues, WebSocket order entry on 8.
- Signers for HMAC venues, EVM wallets and Lighter's Schnorr key.
- Shared-memory transport, `strategyd` with one book across gateways, routing with TWAP and VWAP.
- SBE journals copied into PostgreSQL, one-minute candles with backfill.
- Web terminal, admin and client APIs, Python and C++ SDKs.
