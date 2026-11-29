---
title: Write a strategy
description: A strategy is a C++ class with callbacks. This page builds one that joins the best bid.
---

A strategy overrides the callbacks it needs and talks to the kernel through `Context`. It runs on `strategyd`'s single
thread, so it needs no locks.

```cpp title="join_bid.cpp"
#include <raikiri/strategy/factory.hpp>
#include <raikiri/strategy/strategy.hpp>

using namespace raikiri;

// rests one lot post-only at the best bid and follows the bid as it moves
class JoinBid final : public strategy::Strategy {
public:
    void on_bbo(strategy::Context& ctx, const Bbo& bbo) override {
        if (bbo.bid.is_undef() || bbo.bid == price_) {
            return;
        }
        if (resting_.valid()) {
            (void)ctx.cancel(resting_);
        }
        const auto id = ctx.submit({.instrument = bbo.instrument,
                                    .side = Side::Buy,
                                    .flags = OrderFlags::PostOnly,
                                    .price = bbo.bid,
                                    .qty = QtyLots::from_raw(1)});
        resting_ = id.value_or(ClientOrderId{});
        price_ = bbo.bid;
    }

private:
    ClientOrderId resting_{};
    PriceTicks price_{};
};

const bool registered = strategy::register_type<JoinBid>("join-bid");
```

Run it against one gateway:

```sh
strategyd --gateway=bybit --strategy join-bid
```

## Callbacks

| Callback | Called when |
| :-- | :-- |
| `on_start`, `on_stop` | the strategy is attached or detached |
| `on_bbo` | the best bid or ask changes on a subscribed instrument |
| `on_trade` | a public trade prints |
| `on_funding` | a perpetual's funding rate updates |
| `on_order_event` | one of your orders is acknowledged, filled, cancelled or rejected |
| `on_timer` | a timer you set fires |

## What `Context` gives you

| Call | Does |
| :-- | :-- |
| `submit(order)` | sends an order; returns `std::expected<ClientOrderId, RejectReason>` |
| `cancel(id)` | cancels one order |
| position, unrealised PnL | per instrument, folded from your fills |
| timers | one-shot and repeating |
| `set_target(...)` | declares the position to hold and lets the kernel send the orders |

## Capital first

No new order passes until a person declares the desk's capital, through `POST /v1/risk/capital` or the Risk page.
A fresh data directory refuses everything but cancels. `--seed-capital <dollars>` sets a first figure from the command
line and never replaces one a person set. Only the simulated venue seeds itself.

## Limits

`--risk <path>` points `strategyd` at a limits file: per-strategy notional, price band and open-order limits. A refused
order comes back as a `RejectReason`, and the decision is written to the audit log.

## A complete example

[`demo_maker.hpp`](https://github.com/TeachPenguinsFly/raikiri/blob/master/libs/strategies/include/raikiri/strategies/demo_maker.hpp)
quotes both sides. `make demo` runs it end to end against the simulated venue and prints a latency table.
