---
title: Life of an order
description: What happens between a strategy asking for an order and the venue's fill.
---

```mermaid
sequenceDiagram
    participant S as strategy
    participant R as risk gate
    participant G as gatewayd
    participant V as venue
    S->>R: submit(order)
    R-->>S: refused (limit) or accepted
    R->>G: command ring
    G->>V: signed order (WebSocket or REST)
    V-->>G: ack, fills (private stream)
    G-->>S: execution ring → on_order_event
    G->>V: periodic position pull
```

1. A strategy calls `ctx.submit(...)` with an instrument, side, price, quantity and flags such as post-only.
2. The risk gate checks notional, price band and open-order limits for that strategy. It refuses every new order until
   a person has declared the desk's capital. Cancels always pass.
3. The order goes down the gateway's command ring.
4. The gateway signs it and sends it over the venue's trade socket where one exists, or REST otherwise.
5. Acknowledgements and fills come back over the venue's private stream and the execution ring. The strategy sees them
   in `on_order_event`.
6. Periodic pulls compare positions and open orders with what the venue reports.

## Large orders

Orders bigger than one book can take go through the router in `libs/joe`. It splits the quantity across venues by price
after each venue's taker fee, sends each part as a whole number of lots that clears the venue's minimum, and limits
each part to the deepest price it was planned for, so a moving book cannot drag it further. TWAP and VWAP slice an order
over time.

![One order split across four venues](../../../assets/routing.svg)

## Three kinds of "no"

"The venue cannot report", "the request failed" and "the venue reported zero" are three different states in raikiri.
A failed position read is never mistaken for a flat position.
