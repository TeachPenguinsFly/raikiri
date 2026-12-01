#include <raikiri/venues/binance/account.hpp>
#include <raikiri/venues/binance/book.hpp>
#include <raikiri/venues/binance/catalogue.hpp>
#include <raikiri/venues/binance/envelope.hpp>
#include <raikiri/venues/binance/market_data.hpp>
#include <raikiri/venues/binance/orders.hpp>
#include <raikiri/venues/binance/positions.hpp>
#include <raikiri/venues/binance/terms.hpp>
#include <raikiri/venues/binance/ws_api.hpp>

#include <gtest/gtest.h>

#include <array>

#include "harness.hpp"

namespace raikiri::venues::binance {
namespace {

using wire::malformed::hammer;

TEST(Malformed, Binance) {
    hammer("binance",
           {
               {"rest_option_exchange_info.json",
                [](std::string_view f) {
                    static InstrumentBuffer storage;
                    (void)parse_option_exchange_info(f, storage);
                }},
               {"ws_option_mark.json",
                [](std::string_view f) {
                    static OptionMarkBuffer storage;
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_option_marks(*inner, storage);
                    }
                }},
               {"ws_option_book_ticker.json",
                [](std::string_view f) {
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_book_ticker(*inner);
                    }
                }},
               {"ws_book_ticker.json",
                [](std::string_view f) {
                    (void)parse_event(f);
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_book_ticker(*inner);
                    }
                }},
               {"*ws_*trade.json",
                [](std::string_view f) {
                    (void)parse_event(f);
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_trade(*inner);
                    }
                }},
               {"ws_mark_price.json",
                [](std::string_view f) {
                    (void)parse_event(f);
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_mark_price(*inner);
                    }
                }},
               {"ws_depth_*",
                [](std::string_view f) {
                    static LevelBuffer storage;
                    (void)parse_event(f);
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_depth_update(*inner, storage);
                    }
                }},

               {"rest_depth_s*",
                [](std::string_view f) {
                    static LevelBuffer storage;
                    (void)parse_depth_snapshot(f, storage);
                }},
               {"*rest_book_tickers.json",
                [](std::string_view f) {
                    static BookTickerBuffer storage;
                    (void)parse_book_tickers(f, storage);
                }},
               {"rest_exchange_info.json",
                [](std::string_view f) {
                    static InstrumentBuffer storage;
                    (void)parse_exchange_info(f, storage);
                }},
               {"rest_funding_info.json",
                [](std::string_view f) {
                    static FundingInfoBuffer storage;
                    (void)parse_funding_info(f, storage);
                }},
               {"rest_premium_index.json",
                [](std::string_view f) {
                    static PremiumBuffer storage;
                    (void)parse_premium_index(f, storage);
                }},
               {"rest_server_time.json", [](std::string_view f) { (void)parse_server_time(f); }},
               {"rest_option_account.json",
                [](std::string_view f) {
                    static OptionAccountBuffer storage;
                    (void)parse_option_account(f, storage);
                }},
               {"rest_option_margin_account.json",
                [](std::string_view f) {
                    static OptionAccountBuffer storage;
                    (void)parse_option_account(f, storage);
                }},
               {"rest_option_order.json", [](std::string_view f) { (void)parse_order(f); }},
               {"rest_option_open_orders.json",
                [](std::string_view f) {
                    static OrderBuffer storage;
                    (void)parse_option_orders(f, storage);
                }},
               {"rest_option_user_trades.json",
                [](std::string_view f) {
                    static TradeBuffer storage;
                    (void)parse_option_user_trades(f, storage);
                }},
               {"rest_option_positions.json",
                [](std::string_view f) {
                    static std::array<WirePositionRisk, 8> storage{};
                    (void)parse_option_positions(f, storage);
                }},
               {"rest_option_bill.json",
                [](std::string_view f) {
                    static OptionBillBuffer storage;
                    (void)parse_option_bill(f, storage);
                }},
               {"ws_option_order_*",
                [](std::string_view f) {
                    (void)parse_event(f);
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_order_update(*inner);
                    }
                }},
               {"rest_account.json",
                [](std::string_view f) {
                    static BalanceBuffer storage;
                    (void)parse_account(f, storage);
                }},
               {"rest_income.json",
                [](std::string_view f) {
                    static IncomeBuffer storage;
                    (void)parse_income(f, storage);
                }},
               {"rest_error_*", [](std::string_view f) { (void)parse_rest_error(f); }},
               {"ws_api_*", [](std::string_view f) { (void)parse_ws_api_reply(f); }},

               {"spot_ws_book_ticker.json",
                [](std::string_view f) {
                    (void)parse_event(f);
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_book_ticker(*inner);
                    }
                }},
               {"spot_ws_depth_*",
                [](std::string_view f) {
                    static LevelBuffer storage;
                    if (const auto inner = unwrap(f); inner.has_value()) {
                        (void)parse_depth_update(*inner, storage);
                    }
                }},
               {"spot_rest_depth_seed.json",
                [](std::string_view f) {
                    static LevelBuffer storage;
                    (void)parse_depth_snapshot(f, storage);
                }},
               {"spot_rest_exchange_info.json",
                [](std::string_view f) {
                    static InstrumentBuffer storage;
                    (void)parse_exchange_info(f, storage);
                }},
               {"spot_rest_ticker_24h.json",
                [](std::string_view f) {
                    static Ticker24hBuffer storage;
                    (void)parse_ticker_24h(f, storage);
                }},
               {"rest_symbol_config.json",
                [](std::string_view f) {
                    (void)parse_symbol_config(f, "ETHUSDT");
                    (void)parse_symbol_config(f, "BTCUSDT");
                }},
               {"rest_leverage.json", [](std::string_view f) { (void)parse_rest_error(f); }},
               {"rest_commission_rate.json", [](std::string_view f) { (void)parse_commission_rate(f); }},
               {"rest_leverage_bracket.json",
                [](std::string_view f) {
                    (void)parse_leverage_brackets(f, "ETHUSDT");
                    (void)parse_leverage_brackets(f, "BTCUSDT");
                }},
               {"rest_margin_type.json", [](std::string_view f) { (void)parse_rest_error(f); }},
               {"rest_open_interest.json", [](std::string_view f) { (void)parse_open_interest(f); }},
           });
}

} // namespace
} // namespace raikiri::venues::binance
