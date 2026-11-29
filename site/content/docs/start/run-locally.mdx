---
title: What runs and where
description: The processes make up starts, their ports, files and logs.
---

`make up` runs `scripts/dev_up.sh`, which starts one process per venue plus the API server. `make dup` adds the
PostgreSQL copiers.

## Processes

| Process | Started by | Count | Listens on | What it does |
| :-- | :-- | --: | :-- | :-- |
| `gatewayd` | `make up` | one per venue and market | none | Holds the venue's sockets, writes its data to shared memory, sends orders |
| `admind` | `make up` | 1 | `127.0.0.1:8787` HTTP, `:8788` WebSocket | Serves the terminal and your scripts |
| terminal (Vite) | `make up`, `make web` | 1 | `127.0.0.1:5173` | The web UI |
| `persisterd` | `make dup` | one per gateway | none | Copies each journal into PostgreSQL |
| `candled` | `make dup` | 1 | none | One-minute candles, backfilled from venue history |
| PostgreSQL | `make db-up` | 1 | `localhost:5432` | Docker `postgres:16`, database `raikiri` |
| `strategyd` | you | per strategy set | `--port` | Runs strategies and the risk gate |
| `apid` | you | 1 | its own port | Signed client API for other machines |

## Files

Everything lives under `RAIKIRI_DATA_DIR`, by default `/tmp/raikiri-dev`.

| Path | Contents |
| :-- | :-- |
| `<venue>.log` | gateway log; on exit it prints instruments loaded and BBO, depth, trade and funding counts |
| `admind.log` | API server log |
| `journal/gatewayd-<venue>/` | the gateway's binary journal |
| shared-memory segments | one per gateway, named after the venue; `make down` leaves them for inspection |

## Environment

| Variable | Default | Meaning |
| :-- | :-- | :-- |
| `RAIKIRI_DATA_DIR` | `/tmp/raikiri-dev` | data, logs and segments |
| `RAIKIRI_CONFIG_DIR` | `config` | where `venues.yaml` (rate limits) lives |
| `RAIKIRI_PG_DSN` | unset | PostgreSQL; set by `make dup` |
| `VENUES` | all | space-separated venues to start |
| `PORT`, `STREAM_PORT`, `WEB_PORT` | 8787, 8788, 5173 | ports |
| `PRESET` | `dev-asan` | CMake preset the binaries come from |

## Check a single venue

```sh
# one venue, one symbol, twenty seconds of live data, then a summary
build/dev-asan/apps/gatewayd/gatewayd --venue=bybit --symbol=BTCUSDT --duration 20
```

If a venue renames a channel or stops publishing a stream, its count is zero. Unit tests against recorded fixtures
will not notice that, the live count will.
