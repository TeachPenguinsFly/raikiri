---
title: Run a gateway
description: Start gatewayd for one venue, choose channels and pass credentials safely.
---

A gateway is one venue and one market. Public market data needs no credentials.

```sh
# Bybit perpetuals, BTCUSDT only, twenty seconds, then a summary
gatewayd --venue=bybit --market=perp --symbol=BTCUSDT --duration 20
```

## Flags

| Flag | Meaning |
| :-- | :-- |
| `--venue=<name>` | adapter name, such as `bybit`, `okx`, `hyperliquid` |
| `--market=spot\|perp` | which market of the venue |
| `--symbol=<sym>` | limit to one or more symbols (repeatable); default is every listed instrument |
| `--channels=bbo,trades,depth,funding` | which streams to subscribe |
| `--feed=<name>` | an adapter-specific feed variant |
| `--duration <sec>` | exit after this long and print counts |
| `--testnet` | the venue's test environment where it has one |
| `--ws-deflate` | WebSocket compression where the venue supports it |
| `--api-key`, `--api-secret`, `--passphrase` | credential references, see below |

## Credentials

Credentials are passed as references and never as values. Anything on a command line is visible to every user on the
host through `ps`.

| Reference | Reads from |
| :-- | :-- |
| `env:NAME` | an environment variable |
| `file:/path` | a file |
| `exec:command` | the output of a command |
| `op://vault/item/field` | 1Password |

```sh
gatewayd --venue=bybit --market=perp \
         --api-key=env:BYBIT_KEY --api-secret=op://trading/bybit/secret
```

Keys are held in locked memory, zeroed on destruction and never copied.

## What to check

On exit the gateway prints the instruments it loaded and its BBO, depth, trade and funding counts. A zero for a stream
means the venue renamed a channel or stopped publishing it.
