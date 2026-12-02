<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/wordmark-dark.svg">
    <img src=".github/assets/wordmark-light.svg" alt="raikiri" width="400">
  </picture>
</p>

<p align="center">
  Open-source trading for crypto exchanges, centralised and on-chain.<br>
  Live market data, strategies on paper and a terminal for every venue, in one place.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-LGPL--3.0-1f6feb?style=flat-square" alt="LGPL-3.0"></a>
  <img src="https://img.shields.io/badge/C%2B%2B-23-1f6feb?style=flat-square" alt="C++23">
  <a href="https://github.com/TeachPenguinsFly/raikiri/actions/workflows/build.yml"><img src="https://github.com/TeachPenguinsFly/raikiri/actions/workflows/build.yml/badge.svg" alt="build"></a>
</p>

<p align="center">
  <a href="#requirements">Requirements</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#venues">Venues</a> ·
  <a href="ARCHITECTURE.md">How it works</a> ·
  <a href="https://teachpenguinsfly.github.io/raikiri/">Documentation</a>
</p>

<p align="center">
  <img src=".github/assets/terminal.png" alt="The raikiri terminal: one market's chart with every venue's price, the venues side by side and the order book" width="100%">
</p>

## What it does

- Market data for 43 crypto venues through one interface.
- Strategies run locally on paper, against a simulated exchange. Live execution is offered and supported only in
  [raikiri Pro](https://teachpenguinsfly.github.io/raikiri/docs/pro/).
- A web terminal: one chart with every venue's price, quotes side by side, single or merged order books.
- One market list across spot, perpetuals and options.
- Candle history from one minute to one day, kept in PostgreSQL.
- An options desk over Deribit, OKX, Bybit, Binance, Gate and Derive, with smile and term structure.
- Strategies are C++ classes reading market data from shared memory on the same machine.
- A risk check on every order and per-venue request budgets below the rate limits.
- Python and C++ SDKs, a web API with an OpenAPI spec, Prometheus metrics.

## Requirements

- Linux or macOS
- A C++23 compiler: GCC 14, Clang 18 or a current Xcode
- CMake 3.28+, Ninja, Conan 2
- Node.js 22 for the terminal
- Docker, only for chart history (PostgreSQL)

## Quick start

```sh
git clone https://github.com/TeachPenguinsFly/raikiri.git
cd raikiri
make deps && make build
make up
```

The terminal opens at <http://127.0.0.1:5173>. Market data needs no API keys.

- `make up VENUES="binance bybit"` starts only those venues; `make venues` lists the names.
- `make dup` also starts PostgreSQL in Docker for chart history; run `make web` beside it for the terminal.

## Venues

<!-- venues:begin -->
43 venues. Spot markets on 29, perpetual futures (perp) on 40, dated futures on 1 and options on 6.

### Trading and market data

<table>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/apex.png" width="28" height="28" alt=""><br><b>ApeX</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/aster.png" width="28" height="28" alt=""><br><b>Aster</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/binance.svg" width="28" height="28" alt=""><br><b>Binance</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"> <img src=".github/assets/market-options.svg" height="16" alt="options"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bingx.png" width="28" height="28" alt=""><br><b>BingX</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bitfinex.png" width="28" height="28" alt=""><br><b>Bitfinex</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bitget.png" width="28" height="28" alt=""><br><b>Bitget</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td></tr>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bitunix.png" width="28" height="28" alt=""><br><b>Bitunix</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/blofin.png" width="28" height="28" alt=""><br><b>BloFin</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bybit.svg" width="28" height="28" alt=""><br><b>Bybit</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"> <img src=".github/assets/market-options.svg" height="16" alt="options"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/coinbase.png" width="28" height="28" alt=""><br><b>Coinbase</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/deribit.svg" width="28" height="28" alt=""><br><b>Deribit</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"> <img src=".github/assets/market-futures.svg" height="16" alt="futures"> <img src=".github/assets/market-options.svg" height="16" alt="options"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/edgex.png" width="28" height="28" alt=""><br><b>edgeX</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td></tr>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/gate.svg" width="28" height="28" alt=""><br><b>Gate</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"> <img src=".github/assets/market-options.svg" height="16" alt="options"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/htx.png" width="28" height="28" alt=""><br><b>HTX</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/hyperliquid.svg" width="28" height="28" alt=""><br><b>Hyperliquid</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/kraken.png" width="28" height="28" alt=""><br><b>Kraken</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/kucoin.png" width="28" height="28" alt=""><br><b>KuCoin</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/lighter.png" width="28" height="28" alt=""><br><b>Lighter</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td></tr>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/mexc.png" width="28" height="28" alt=""><br><b>MEXC</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/okx.svg" width="28" height="28" alt=""><br><b>OKX</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"> <img src=".github/assets/market-options.svg" height="16" alt="options"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/phemex.png" width="28" height="28" alt=""><br><b>Phemex</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/toobit.png" width="28" height="28" alt=""><br><b>Toobit</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/weex.png" width="28" height="28" alt=""><br><b>WEEX</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/xt.png" width="28" height="28" alt=""><br><b>XT</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td></tr>
</table>

### Market data only

<table>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/arcus.png" width="28" height="28" alt=""><br><b>Arcus</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/backpack.png" width="28" height="28" alt=""><br><b>Backpack</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bithumb.png" width="28" height="28" alt=""><br><b>Bithumb</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bitstamp.png" width="28" height="28" alt=""><br><b>Bitstamp</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/bullish.png" width="28" height="28" alt=""><br><b>Bullish</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/cryptocom.png" width="28" height="28" alt=""><br><b>Crypto.com</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td></tr>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/derive.png" width="28" height="28" alt=""><br><b>Derive</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"> <img src=".github/assets/market-options.svg" height="16" alt="options"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/dydx.png" width="28" height="28" alt=""><br><b>dYdX</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/extended.svg" width="28" height="28" alt=""><br><b>Extended</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/grvt.png" width="28" height="28" alt=""><br><b>GRVT</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/lbank.png" width="28" height="28" alt=""><br><b>LBank</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"> <img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/nado.png" width="28" height="28" alt=""><br><b>Nado</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td></tr>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/ondoperps.png" width="28" height="28" alt=""><br><b>Ondo</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/ostium.png" width="28" height="28" alt=""><br><b>Ostium</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/pacifica.png" width="28" height="28" alt=""><br><b>Pacifica</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/paradex.png" width="28" height="28" alt=""><br><b>Paradex</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/polymarketperps.png" width="28" height="28" alt=""><br><b>Polymarket</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/upbit.png" width="28" height="28" alt=""><br><b>Upbit</b><br><img src=".github/assets/market-spot.svg" height="16" alt="spot"></td></tr>
<tr><td align="center" width="140"><img src="frontend/packages/ui/src/assets/exchanges/vest.png" width="28" height="28" alt=""><br><b>Vest</b><br><img src=".github/assets/market-perp.svg" height="16" alt="perp"></td></tr>
</table>
<!-- venues:end -->

[Everything each venue supports](docs/README.md#venue-table)

## Learn more

- [How it works](ARCHITECTURE.md): processes, shared memory, the order path, speed
- [Documentation](https://teachpenguinsfly.github.io/raikiri/docs/): writing a strategy, the client API, running gateways, configuration, adding a venue
- [Client SDKs](sdk/python/README.md): Python and C++, with [examples](examples/README.md)

## License

LGPL-3.0, see [`LICENSE`](LICENSE). Your strategy can link raikiri and stay closed source. If you
distribute changes to raikiri itself, you publish them under the same license.

raikiri comes with no warranty, and trading can lose money. Start on the simulated venue with
small size, and follow each venue's terms and your local law.
