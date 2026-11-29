---
title: Strategies and backtesting
description: Run your own strategies in the raikiri kernel, backtest them on recorded history and paper trade on live data.
---

Pro gives you the path from an idea to a live strategy: research data, a backtester, paper trading on live prices, and a
runtime with the risk gate in front of every order. Your strategies stay yours: they are deployed privately and never
shared.

## Run strategies

Strategies are C++ classes in the framework's [strategy interface](/raikiri/guides/strategy/), run by `strategyd` with
one book across every venue. Each has its own limits, its own journal and its own controls in the desk.

## Backtest in Python

Write a strategy in Python, paste it into the desk, and replay it over history.

```python
from btengine import Algorithm

class SmaCross(Algorithm):
    def initialize(self):
        self.set_lookback(days=21)
        self.btc = self.add_perp("BTC", venue="binance", resolution="1h")
        self.fast, self.slow = self.sma(self.btc, 20), self.sma(self.btc, 50)
        self.set_warmup(50)

    def on_data(self, data):
        if self.fast.value > self.slow.value and not self.portfolio[self.btc].invested:
            self.set_holdings(self.btc, 0.95)
        elif self.fast.value < self.slow.value and self.portfolio[self.btc].invested:
            self.liquidate(self.btc)
```

| | |
| :-- | :-- |
| Model | a class with `initialize` and `on_data`, in the style of QuantConnect LEAN |
| Data | one-minute candles, funding and open interest per venue |
| Orders | market, limit and stop, returning tickets |
| Costs | the venue's fees and a slippage model (2 bp by default) |
| Liquidation | a position past its liquidation price is liquidated at the bar it crosses |
| Output | statistics, equity curve, trades and charts |

A bar is simulated conservatively. A strategy decides at the bar's close and its orders are first tested on the next
bar. Inside a bar, where the candle cannot say what came first, the order of events is the one least kind to the
strategy.

## Research data

The desk records the venues it connects to, so history comes from the same feeds the strategies trade on. Recorded
sessions are kept for research and replay.

## Paper trading

Before real money, a strategy runs on live prices with simulated fills. Results are kept per strategy.
