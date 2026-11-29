---
title: Rate limits
description: config/venues.yaml sets a request budget per venue so you are not banned.
---

`config/venues.yaml` sets each venue's rate limits. `RAIKIRI_CONFIG_DIR` names the directory that holds it (default:
`config` under the working directory). A venue that is not listed, or has no `limits`, is not limited.

```yaml title="config/venues.yaml (excerpt)"
venues:
  binance:
    limits:
      - { name: weight, window_ms: 60000, max: 2160, reserve: 216, match: ["/fapi/"] }
      - { name: ws_streams, kind: ws_streams, market: perp, max: 150 }
      - { name: ws_sockets, kind: ws_sockets, market: perp, max: 17 }
      - { name: ws_subscribe, kind: ws_messages, scope: socket, market: perp, window_ms: 250, max: 1 }
      - { name: ws_connects_spot, kind: ws_connects, market: spot, window_ms: 300000, max: 240 }
    default_cost: 40
    costs:
      - { match: "/fapi/v1/order", cost: 1 }
      - { match: "/fapi/v1/depth?limit=100", cost: 5 }
```

The limits are sliding windows set at about 90% of the venue's figure. A sliding window also stays inside a venue that
counts fixed windows. Some venues escalate repeated 429s into an IP ban, which is why this file matters.

## Keys

| Key | Meaning |
| :-- | :-- |
| `name` | label used in logs and metrics |
| `kind` | what is counted, default `rest` |
| `window_ms` | window length for `rest`, `ws_messages` and `ws_connects` |
| `max` | most allowed in any stretch of `window_ms`, or the ceiling for the other kinds |
| `reserve` | part of `max` only order traffic may spend (`rest` only) |
| `match` | path prefixes the limit meters (`rest` only); omitted means every request |
| `scope` | `socket` or `ip`, for `ws_messages` only |
| `market` | `perp` or `spot`; omitted applies to both |

## Kinds

| Kind | Counts |
| :-- | :-- |
| `rest` | REST cost per window over the paths in `match` |
| `ws_messages` | outbound socket frames per window, per `scope` |
| `ws_connects` | connection attempts per window, per IP |
| `ws_streams` | subscriptions one socket may carry |
| `ws_sockets` | sockets one IP may hold |
| `ws_channels` | subscriptions across all sockets of the IP |
| `ws_frame` | subscriptions one subscribe frame may carry |

A REST request spends from every `rest` limit whose `match` prefixes its path, or from none of them if any one would
refuse. `costs` lists `{ match, cost }` rules in the venue's own units: the longest match wins, a `?k=v` in a rule must
appear in the query, and an unmatched request costs `default_cost` (1 unless set). `reserve` keeps part of the budget
for orders, so a burst of market-data requests cannot block a cancel.
