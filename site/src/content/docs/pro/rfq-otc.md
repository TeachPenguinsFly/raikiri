---
title: RFQ and OTC desk
description: Firm quotes to clients from live books, priced by tier and size, hedged automatically.
---

Pro includes an RFQ engine for desks that quote clients directly. A client asks for a price, gets a firm quote built from
the live books of every connected venue, and can trade on it until it expires. The desk hedges the trade on the
exchanges.

## How a quote is made

1. A client requests a quote for an asset, side and size, over the API or from the desk.
2. The engine reads the depth of every venue for that asset and works out what the size would cost to hedge.
3. It adds the client's spread: a base by tier, extra for larger sizes, and a skew that leans against the desk's
   current position.
4. The quote goes back with a time to live, five seconds by default.
5. If the client accepts within that time, the desk fills them and sends the hedge as a routed parent order.

## Pricing rules

Rules are set per client tier, in basis points:

| Setting | Meaning |
| :-- | :-- |
| base spread | the starting spread for the tier |
| size steps | extra spread above notional thresholds |
| skew | how far the price leans per unit of open position, with a cap |
| minimum and maximum | bounds on the final spread |
| time to live | how long a quote is firm |
| maximum notional | the largest quote the rule will give |
| last look | whether the desk can reject an accepted quote |
| hedge | automatic or manual, and the algorithm to hedge with |

## For the client

Clients connect with their own API keys, with permissions, symbol lists, rate limits and an IP allowlist per key. Every
quote, acceptance and fill is recorded in the audit log.
