---
title: Money is an integer
description: Fixed-point prices and sizes from the wire to the database.
---

Prices and sizes are 64-bit fixed-point integers from the moment a venue frame is parsed until the row lands in
PostgreSQL. Each instrument has a tick (price step) and a lot (size step), and values are stored as counts of those.

```cpp
// libs/domain/include/raikiri/domain/market_data.hpp
struct Bbo {
    InstrumentId instrument{};
    PriceTicks bid{};      // int64 count of the instrument's tick
    PriceTicks ask{};
    QtyLots bid_qty{};     // int64 count of the instrument's lot
    QtyLots ask_qty{};
    UnixNanos ts_event{};  // the venue's clock
    UnixNanos ts_init{};   // when the gateway received it
};

static_assert(sizeof(Bbo) == 56, "Bbo + seqlock header must fit a 64B cache line");
```

A value from a venue that is not an exact multiple of the tick or lot is treated as a format change and refused.
Rounding it would hide the change, and a silent change in a venue's price scale is how a strategy buys at ten times
the price it meant to.

The SDKs keep the same rule at the edge. Python and C++ take prices and quantities as exact decimals and never as
floats.
