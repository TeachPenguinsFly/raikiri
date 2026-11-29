---
title: Command line
description: Flags of gatewayd, strategyd, admind and replay.
---

Every binary prints its version with `--version` and its usage with `--help`.

## gatewayd

```txt
gatewayd --venue=bybit [--market=spot|perp] [--symbol=BTCUSDT] [--duration <sec>]
         [--channels=bbo,trades,depth,funding] [--feed=<adapter feed>] [--testnet]
         [--api-key=<ref>] [--api-secret=<ref>] [--passphrase=<ref>] [--ws-deflate]
```

## strategyd

```txt
strategyd [--gateway=<account>]... [--duration <sec>] [--strategy-id=<n>]
          [--strategy <type>[:<id>[:<name>[:<config>]]]]... [--port <n>]
          [--risk <path>] [--joe <strategy id>] [--seed-capital <dollars>]
          [--audit-fsync never|batch|entry] [--audit-retain-days <n>] [--restore-wait <sec>]
```

| Flag | Meaning |
| :-- | :-- |
| `--gateway` | an account to attach, repeatable |
| `--strategy` | a registered strategy type, with optional id, name and config |
| `--risk` | the limits file |
| `--joe` | the strategy id that runs routed parent orders |
| `--seed-capital` | a first capital figure if none has been declared |
| `--audit-fsync` | how often the audit log is flushed to disk |
| `--restore-wait` | how long to wait for the venue to confirm open orders after a restart |

## admind

```txt
admind [--address 127.0.0.1] [--port 8787] [--stream-port 8788]
       [--upstream <name>=<port>]... [--dsn <postgres-dsn>]
       [--stream-secret env:NAME|file:PATH|exec:CMD] [--audit-dir <dir>]
```

## replay

```txt
replay <dir> [--prefix <name>] [--stats]
```

## make targets

| Target | Does |
| :-- | :-- |
| `make deps` | installs C++ dependencies with Conan |
| `make build` | builds with the `dev-asan` preset |
| `make test` | runs tests under ASan and UBSan; `PRESET=dev-tsan` for ThreadSanitizer |
| `make up`, `make down` | starts and stops the local stack |
| `make dup` | the local stack with PostgreSQL |
| `make web` | the terminal on :5173 |
| `make demo` | the simulated venue end to end |
| `make bench` | release benchmarks |
| `make db-up`, `db-migrate`, `db-shell` | PostgreSQL in Docker |
| `make fmt` | clang-format 18 over the tree |
