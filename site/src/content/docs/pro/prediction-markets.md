---
title: Prediction markets
description: Eight prediction-market venues on one board, the same event matched across them, and order desks with hard caps.
---

Pro connects prediction-market venues the same way the framework connects exchanges: live books over WebSocket,
normalised prices, and orders through a desk that records everything.

## Venues

| Venue | Data | Orders |
| :-- | :-: | :-: |
| Polymarket | ✓ | ✓ |
| Novig | ✓ | ✓ |
| Kalshi | ✓ | |
| Hyperliquid (outcome markets) | ✓ | |
| Gemini | ✓ | |
| OKX event contracts | ✓ | |
| Limitless | ✓ | |
| Myriad | ✓ | |

## One event, every venue

The matcher pairs the same game or event across venues by league, both sides and start time, and pairs its markets by
kind, period and line. Each paired market shows every venue's best price, and the board updates whenever one of its
books moves. Related events that are not the same market, such as a game and the series it belongs to, are linked in a
graph.

## The desk

- A board of live and upcoming events with each venue's price.
- Charts with history from the desk's own records.
- Both venues' books for an outcome side by side.
- A ticket that buys or sells on either venue, with walk-the-book and a slippage cap.
- Positions and orders across all wallets.

## Order desks

Orders go through a desk process on each venue that:

- writes every order to disk before sending it, and never sends one twice;
- caps each order and each day per venue;
- keeps the venue's heartbeat, so orders are cancelled if the desk goes away;
- stops trading on a single file switch, and pulls every resting order.

## Game state

Markets on games that are postponed, cancelled or already over are flagged from the venues' own sports feeds and a
second public source, so a stale price on a finished game is not mistaken for a trade.

## History

Every open market of every connected venue is stored, with paired markets' price history and each event's state and
result.
