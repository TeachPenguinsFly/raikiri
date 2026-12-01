// admind: http and websocket view of a running deployment; binds loopback, and only the stream checks a token

#include <raikiri/admin/assets.hpp>
#include <raikiri/admin/history.hpp>
#include <raikiri/admin/margin.hpp>
#include <raikiri/admin/registry.hpp>
#include <raikiri/admin/routes.hpp>
#include <raikiri/admin/stream.hpp>
#include <raikiri/admin/stream_token.hpp>
#include <raikiri/admin/terms.hpp>
#include <raikiri/audit/file_sink.hpp>
#include <raikiri/audit/file_store.hpp>
#include <raikiri/audit/query.hpp>
#include <raikiri/audit/routes.hpp>
#include <raikiri/books/file_store.hpp>
#include <raikiri/books/routes.hpp>
#include <raikiri/common/platform.hpp>
#include <raikiri/common/time.hpp>
#include <raikiri/common/version.hpp>
#include <raikiri/config/secret.hpp>
#include <raikiri/http/server.hpp>
#include <raikiri/introspect/files.hpp>
#include <raikiri/introspect/routes.hpp>
#include <raikiri/log/log.hpp>
#include <raikiri/net/io_context.hpp>
#include <raikiri/optiondata/routes.hpp>
#include <raikiri/optiondata/shm_market.hpp>
#include <raikiri/optionrisk/infra.hpp>
#include <raikiri/optionrisk/routes.hpp>
#include <raikiri/reference/routes.hpp>
#include <raikiri/reference/segment.hpp>

#include <unistd.h>

#include <algorithm>
#include <atomic>
#include <chrono>
#include <csignal>
#include <cstdio>
#include <cstdlib>
#include <map>
#include <memory>
#include <set>
#include <string>
#include <string_view>

namespace {

std::atomic<bool> g_stop{false};

void on_signal(int) {
    g_stop.store(true, std::memory_order_relaxed);
}

} // namespace

constexpr std::string_view k_usage = R"(usage: admind [--address 127.0.0.1] [--port 8787] [--stream-port 8788]
              [--upstream <name>=<port>]...
              [--dsn <postgres-dsn>]
              [--stream-secret env:NAME|file:PATH|exec:CMD]
              [--audit-dir <dir>]
              [--asset-marks <marks.json>] [--asset-cache <dir>]
              [--asset-profiles <https-url>] [--asset-coin-images <https-url>] [--asset-stock-images <https-url>]
)";

int main(int argc, char** argv) {
    for (int i = 1; i < argc; ++i) {
        const std::string_view arg{argv[i]};
        if (arg == "--help" || arg == "-h") {
            std::fputs(k_usage.data(), stdout);
            return 0;
        }
        if (arg == "--version") {
            std::printf("raikiri %.*s\n", static_cast<int>(raikiri::k_version.size()), raikiri::k_version.data());
            return 0;
        }
    }
    const raikiri::log::Scope logging{"admind"};
    using namespace raikiri;

    std::string address = "127.0.0.1";
    std::uint16_t port = 8787;
    // name -> loopback port, proxied under /v1/x/<name>/
    std::map<std::string, std::uint16_t> upstreams;
    std::uint16_t stream_port = 0;
    std::string dsn;
    std::string stream_secret_ref;
    std::string audit_dir;
    // the coin catalogue behind /v1/assets: scripts/coin_icons.py's marks.json, and where fetched images are kept
    std::string asset_marks_path;
    std::string asset_cache_dir;
    admin::AssetHosts asset_hosts;
    const auto asset_host = [](std::string_view url, admin::AssetHost& into) {
        if (auto parsed = admin::AssetHost::parse(url); parsed.has_value()) {
            into = std::move(*parsed);
            return true;
        }
        return false;
    };
    bool asset_hosts_ok = true;
    for (int i = 1; i < argc; ++i) {
        const std::string_view arg{argv[i]};
        if (arg == "--address" && i + 1 < argc) {
            address = argv[++i];
        } else if (arg == "--upstream" && i + 1 < argc) {
            const std::string_view spec{argv[++i]};
            if (const auto eq = spec.find('='); eq != std::string_view::npos) {
                upstreams.emplace(std::string{spec.substr(0, eq)},
                                  static_cast<std::uint16_t>(std::atoi(std::string{spec.substr(eq + 1)}.c_str())));
            }
        } else if (arg == "--port" && i + 1 < argc) {
            port = static_cast<std::uint16_t>(std::atoi(argv[++i]));
        } else if (arg == "--stream-port" && i + 1 < argc) {
            stream_port = static_cast<std::uint16_t>(std::atoi(argv[++i]));
        } else if (arg == "--dsn" && i + 1 < argc) {
            dsn = argv[++i];
        } else if (arg == "--stream-secret" && i + 1 < argc) {
            stream_secret_ref = argv[++i];
        } else if (arg == "--audit-dir" && i + 1 < argc) {
            audit_dir = argv[++i];
        } else if (arg == "--asset-marks" && i + 1 < argc) {
            asset_marks_path = argv[++i];
        } else if (arg == "--asset-cache" && i + 1 < argc) {
            asset_cache_dir = argv[++i];
        } else if (arg == "--asset-profiles" && i + 1 < argc) {
            asset_hosts_ok = asset_host(argv[++i], asset_hosts.profiles) && asset_hosts_ok;
        } else if (arg == "--asset-coin-images" && i + 1 < argc) {
            asset_hosts_ok = asset_host(argv[++i], asset_hosts.coin_images) && asset_hosts_ok;
        } else if (arg == "--asset-stock-images" && i + 1 < argc) {
            asset_hosts_ok = asset_host(argv[++i], asset_hosts.stock_images) && asset_hosts_ok;
        }
    }
    if (stream_port == 0) {
        stream_port = static_cast<std::uint16_t>(port + 1);
    }
    if (dsn.empty()) {
        if (const char* env = std::getenv("RAIKIRI_PG_DSN"); env != nullptr) {
            dsn = env;
        }
    }
    if (audit_dir.empty()) {
        const char* data_dir = std::getenv("RAIKIRI_DATA_DIR");
        audit_dir = std::string{data_dir != nullptr ? data_dir : "raikiri-data"} + "/audit";
    }
    if (!asset_hosts_ok) {
        RLOG_ERROR("admind: an --asset-* host takes https://host[:port][/prefix]");
        return 2;
    }
    std::signal(SIGINT, on_signal);
    std::signal(SIGTERM, on_signal);

    auto stream_tokens = std::make_unique<admin::StreamTokens>();
    if (stream_secret_ref.empty()) {
        if (!stream_tokens->randomize()) {
            RLOG_ERROR("admind: cannot draw a random stream secret");
            return 1;
        }
        RLOG_INFO("admind: stream tokens signed with a per-process secret");
    } else {
        const auto ref = config::SecretRef::parse(stream_secret_ref);
        if (!ref.has_value() || config::is_plaintext(ref->scheme)) {
            RLOG_ERROR("admind: --stream-secret takes an env:, file: or exec: reference, not a value");
            return 2;
        }
        config::DefaultSecretProvider provider;
        if (const auto resolved = provider.resolve(*ref, stream_tokens->secret());
            !resolved.has_value() || stream_tokens->secret().size() < 16) {
            RLOG_ERROR("admind: stream secret from {} unusable ({})",
                       config::to_string(ref->scheme),
                       resolved.has_value() ? "shorter than 16 bytes" : config::to_string(resolved.error()));
            return 2;
        }
        RLOG_INFO("admind: stream secret from {}", config::to_string(ref->scheme));
    }

    const LiveClock clock;
    admin::Registry registry;
    const auto shm_dir = platform::runtime_dir() + "/shm";
    std::set<std::string> warned;
    // a second admind on the same gateways must not write order_intents beside the first
    const auto warn_refused = [&registry, &warned] {
        for (std::size_t i = 0; i < registry.size(); ++i) {
            const auto* gw = registry.at(i);
            if (gw == nullptr || warned.contains(gw->name)) {
                continue;
            }
            if (!gw->lease.has_value()) {
                RLOG_WARN("admind: another process produces order_intents on {}; manual orders there are refused",
                          gw->name);
                warned.insert(gw->name);
            } else if (!gw->client.reader_listed()) {
                RLOG_WARN("admind: {} has no free reader slot; reading unlisted", gw->name);
                warned.insert(gw->name);
            }
        }
    };
    auto attached = registry.discover(shm_dir, ::getpid());
    warn_refused();
    if (attached == 0) {
        RLOG_INFO("admind: no gateway segments under {} yet", shm_dir);
    }
    for (const auto& account : registry.accounts(clock.mono(), clock.wall())) {
        RLOG_INFO("admind: attached to {} — {} instruments, owner {}",
                  account.account,
                  account.gateway.instruments,
                  account.gateway.alive ? "alive" : "not answering");
    }

    std::unique_ptr<admin::History> history;
    if (dsn.empty()) {
        RLOG_WARN("admind: no DSN — history paths will answer 503");
    } else {
        history = std::make_unique<admin::History>(dsn);
        history->set_catalogue([&registry](InstrumentId id) -> admin::Scales {
            const auto row = registry.catalogue_row(id);
            if (!row.has_value()) {
                return {};
            }
            const auto& base = base_of(*row->instrument);
            return {.tick_size = base.tick_size, .lot_size = base.lot_size};
        });
        if (history->connected()) {
            RLOG_INFO("admind: postgres reachable");
        } else {
            RLOG_WARN("admind: postgres not answering, will retry per request");
        }
    }

    books::FileBookStore book_store{books::default_path()};
    books::Registry book_registry{book_store, [&clock] { return clock.wall(); }};
    if (const auto loaded = book_registry.load(); !loaded.has_value()) {
        RLOG_ERROR("admind: {} — {}; hand orders go to the shared manual book",
                   books::default_path(),
                   books::to_string(loaded.error()));
    }
    if (history != nullptr) {
        history->set_books([&book_registry](std::uint16_t id) -> std::optional<admin::BookLabel> {
            const auto* book = book_registry.find(id);
            if (book == nullptr) {
                return std::nullopt;
            }
            return admin::BookLabel{.kind = std::string{to_string(book->kind)}, .name = book->name};
        });
    }

    // one desk per process; two would mint colliding client order ids
    admin::ManualDesk desk{registry, &book_registry};

    const introspect::FileStatsSource stats_source{introspect::stats_dir(platform::runtime_dir())};
    const auto wall_ns = [&clock] { return clock.wall().ns; };
    const introspect::GetMachineStats machine_stats{stats_source, wall_ns};
    const introspect::GetGatewayStats gateway_stats{stats_source, wall_ns};
    const introspect::CacheRoutes cache{machine_stats, gateway_stats};
    const introspect::MetricsRoute metrics{machine_stats};
    const admin::StreamTokenRoute token_route{*stream_tokens, [&clock] { return clock.wall(); }};
    reference::ShmReferenceFeed reference_feed{
        reference::ref_segment_path(), "admind", [&clock] { return clock.mono().ns; }};
    const reference::ReferenceRoute reference_route{reference_feed, wall_ns};
    const optiondata::ShmOptionMarket option_market{registry};
    const optiondata::ListUnderlyings option_underlyings{option_market};
    const optiondata::GetChain option_chain{option_market, [&clock] { return clock.wall(); }};
    optiondata::GetSurface option_surface{option_market, [&clock] { return clock.wall(); }};
    const optiondata::OptionRoutes option_routes{option_underlyings, option_chain, option_surface};
    const audit::FileStore audit_store{audit_dir};
    const audit::QueryAudit audit_query{audit_store};
    const audit::GetChainStatus audit_status{audit_store, [&clock] { return clock.wall(); }};
    const audit::AuditRoutes audit_routes{audit_query, audit_status};
    const optionrisk::ShmHoldings option_holdings{registry};
    const optionrisk::IndexSettlements option_settlements{option_market};
    optionrisk::FileSettlementLedger option_ledger{optionrisk::settlement_ledger_path()};
    std::optional<optionrisk::HistoryRealized> option_realized;
    if (history != nullptr) {
        option_realized.emplace(*history, registry);
    }
    optionrisk::OptionRisk option_risk{{.holdings = &option_holdings,
                                        .market = &option_market,
                                        .settlements = &option_settlements,
                                        .ledger = &option_ledger,
                                        .realized = option_realized.has_value() ? &*option_realized : nullptr},
                                       [&clock] { return clock.wall(); }};
    const optionrisk::RiskRoutes option_risk_routes{option_risk};
    const books::BookRoutes book_routes{book_registry};

    // leverage and margin-mode changes are journalled here, beside strategyd's stream
    auto margin_journal = audit::FileSink::open(audit_dir + "/admind", audit::SinkOptions{}, clock);
    if (!margin_journal.has_value()) {
        RLOG_ERROR("admind: cannot open the audit stream under {}; leverage changes are refused", audit_dir);
    }
    admin::ShmMarginGateway margin_gateway{registry, [&clock] { return clock.mono(); }};
    admin::MarginDesk margin_desk{margin_gateway,
                                  margin_journal.has_value() ? margin_journal->get() : nullptr,
                                  [&clock] { return clock.wall(); }};
    const admin::MarginRoutes margin_routes{margin_desk};
    admin::ShmTermsGateway terms_gateway{registry, [&clock] { return clock.mono(); }};
    admin::TermsDesk terms_desk{terms_gateway, [&clock] { return clock.wall(); }};
    const admin::TermsRoutes terms_routes{terms_desk};

    // what admind keeps warm on its own schedule; GET /cache/jobs says when each last ran and how long it took
    admin::MarketsCache markets_cache{registry};
    admin::Jobs jobs;
    jobs.add("markets", std::chrono::seconds{15}, [&markets_cache] { markets_cache.refresh(); });

    net::IoContext io;

    std::optional<admin::AssetMarks> asset_marks;
    if (!asset_marks_path.empty()) {
        asset_marks = admin::AssetMarks::load(asset_marks_path);
        if (asset_marks.has_value()) {
            RLOG_INFO("admind: {} asset marks from {}", asset_marks->size(), asset_marks_path);
        } else {
            RLOG_ERROR("admind: cannot read asset marks from {}; coins are found by search, images are off",
                       asset_marks_path);
        }
    }
    std::optional<admin::IconStore> asset_icons;
    if (!asset_cache_dir.empty()) {
        asset_icons.emplace(asset_cache_dir);
    }
    admin::RestAssetUpstream asset_upstream{io, asset_hosts};
    admin::AssetDesk asset_desk{asset_upstream,
                                asset_marks.has_value() ? &*asset_marks : nullptr,
                                asset_icons.has_value() ? &*asset_icons : nullptr,
                                [&clock] { return clock.mono(); }};
    const admin::AssetRoutes asset_routes{asset_desk};

    http::Server server{io,
                        address,
                        port,
                        [&jobs,
                         &clock,
                         cache,
                         metrics,
                         token_route,
                         reference_route,
                         option_risk_routes,
                         option_routes,
                         audit_routes,
                         book_routes,
                         &margin_routes,
                         &terms_routes,
                         &asset_routes,
                         routes = admin::make_router(
                             registry,
                             history.get(),
                             &desk,
                             [&clock] { return clock.mono(); },
                             [&clock] { return clock.wall(); },
                             upstreams,
                             &book_registry,
                             &markets_cache,
                             [&machine_stats] { return introspect::live_channels(machine_stats().gateways); })](
                            const http::Request& req, http::Reply reply) {
                            // answered from the loop's pump once the gateway replies; nothing here waits on it
                            if (margin_routes(req, [reply](http::Response response) { reply(std::move(response)); })) {
                                return;
                            }
                            if (terms_routes(req, [reply](http::Response response) { reply(std::move(response)); })) {
                                return;
                            }
                            // answered when the catalogue does, from the same loop
                            if (asset_routes(req, [reply](http::Response response) { reply(std::move(response)); })) {
                                return;
                            }
                            reply([&]() -> http::Response {
                                if (auto answer = jobs.route(req, clock.mono()); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = cache(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = metrics(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = token_route(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = reference_route(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = option_risk_routes(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = option_routes(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = audit_routes(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                if (auto answer = book_routes(req); answer.has_value()) {
                                    return std::move(*answer);
                                }
                                return routes(req);
                            }());
                        }};
    if (!server.start()) {
        RLOG_ERROR("admind: cannot bind {}:{}", address, port);
        return 1;
    }
    RLOG_INFO("admind: listening on http://{}:{}", address, server.port());

    admin::Stream stream{io, registry, clock, *stream_tokens, address, stream_port};
    if (!stream.start()) {
        RLOG_ERROR("admind: cannot bind stream on {}:{}", address, stream_port);
        return 1;
    }
    RLOG_INFO("admind: stream on ws://{}:{}/v1/stream", address, stream.port());

    constexpr std::uint64_t k_rescan_ns = 2ULL * 1'000'000'000ULL;
    constexpr std::uint64_t k_idle_ns = 250ULL * 1'000'000ULL;
    // how often a pending leverage request looks for its gateway's reply
    constexpr std::uint64_t k_margin_poll_ns = 20ULL * 1'000'000ULL;
    // a venue clears an expired position on its next pull, so this must have seen it before then
    constexpr std::uint64_t k_option_sweep_ns = 10ULL * 1'000'000'000ULL;
    auto rescan_due = clock.mono().ns;
    auto option_sweep_due = clock.mono().ns;

    while (!g_stop.load(std::memory_order_relaxed)) {
        if (const auto mono = clock.mono().ns; mono >= rescan_due) {
            rescan_due = mono + k_rescan_ns;
            book_registry.refresh();
            const auto found = registry.discover(shm_dir, ::getpid());
            warn_refused();
            if (found > attached) {
                for (const auto& account : registry.accounts(clock.mono(), clock.wall())) {
                    RLOG_INFO("admind: attached to {} — {} instruments", account.account, account.gateway.instruments);
                }
                attached = found;
                // a new gateway's listings belong in the ranked list now, not at the next scheduled run
                jobs.run_now("markets", clock.mono());
            }
        }
        if (const auto mono = clock.mono().ns; mono >= option_sweep_due) {
            option_sweep_due = mono + k_option_sweep_ns;
            option_risk.sweep();
        }
        const auto jobs_due = jobs.tick(clock.mono()).ns;
        (void)stream.poll();
        margin_desk.pump();
        terms_desk.pump();
        const auto mono = clock.mono().ns;
        const auto margin_due = margin_desk.pending() || terms_desk.pending() ? mono + k_margin_poll_ns
                                                                              : mono + k_idle_ns;
        const auto until = std::min({stream.next_due().ns, rescan_due, jobs_due, margin_due, mono + k_idle_ns});
        if (until > mono) {
            (void)server.run_for(std::chrono::nanoseconds{until - mono});
        }
    }
    stream.stop();
    server.stop();
    RLOG_INFO("admind: down");
    return 0;
}
