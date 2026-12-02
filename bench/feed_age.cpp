// what a strategy sees of one gateway's quotes: for each change of a quote cell, the venue's time, the gateway's
// receive time and the time this reader saw it. `--busy` spins; without it the scan waits as strategyd does when idle
#include <raikiri/common/time.hpp>
#include <raikiri/domain/instrument.hpp>
#include <raikiri/domain/market_data.hpp>
#include <raikiri/shm/records.hpp>
#include <raikiri/shm/segment.hpp>

#include <sys/resource.h>

#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <vector>

namespace {

struct Row {
    std::uint64_t seen_ns;
    std::uint64_t recv_ns;
    std::uint64_t event_ns;
    std::uint32_t slot;
    double bid;
    double ask;
};

} // namespace

int main(int argc, char** argv) {
    using namespace raikiri;
    if (argc < 5) {
        std::fputs("usage: feed_age <segment path> <seconds> <out.csv> <BASE>... [--busy]\n", stderr);
        return 2;
    }
    const std::string path = argv[1];
    const std::uint64_t seconds = std::strtoull(argv[2], nullptr, 10);
    const std::string out_path = argv[3];
    bool busy = false;
    std::vector<std::string> bases;
    for (int i = 4; i < argc; ++i) {
        if (std::strcmp(argv[i], "--busy") == 0) {
            busy = true;
        } else {
            bases.emplace_back(argv[i]);
        }
    }

    auto client = shm::SegmentClient::attach(path);
    if (!client) {
        std::fprintf(stderr, "feed_age: cannot attach %s\n", path.c_str());
        return 1;
    }
    auto channels = shm::open_gateway_channels(*client);
    if (!channels) {
        std::fputs("feed_age: segment has no gateway channels\n", stderr);
        return 1;
    }

    struct Watched {
        std::uint32_t slot;
        std::string base;
        double tick;
        std::uint32_t seen{0};
    };

    std::vector<Watched> watched;
    for (const auto& instrument : channels->catalogue->all()) {
        const auto& base = base_of(instrument);
        for (const auto& name : bases) {
            if (base.local_symbol.view() == name + "/USDT") {
                watched.push_back({base.id.symbol().raw, name, static_cast<double>(base.tick_size.raw) / 1e9});
            }
        }
    }
    if (watched.empty()) {
        std::fputs("feed_age: none of the symbols is in the catalogue\n", stderr);
        return 1;
    }

    const LiveClock clock;
    std::vector<Row> rows;
    rows.reserve(4'000'000);
    const auto until = clock.wall().ns + seconds * 1'000'000'000ULL;
    for (;;) {
        const shm::SegmentClient::Awaited awaited{.client = &*client, .seen = client->changes()};
        bool any = false;
        for (auto& w : watched) {
            const auto version = channels->bbo->cells[w.slot].version_now();
            if (version == w.seen || (version & 1U) != 0) {
                continue;
            }
            Bbo bbo{};
            if (channels->bbo->read(w.slot, bbo) != 0) {
                const auto now = clock.wall().ns;
                w.seen = version;
                any = true;
                rows.push_back({now,
                                bbo.ts_init.ns,
                                bbo.ts_event.ns,
                                w.slot,
                                static_cast<double>(bbo.bid.raw) * w.tick,
                                static_cast<double>(bbo.ask.raw) * w.tick});
            }
        }
        if (!any) {
            if (clock.wall().ns >= until) {
                break;
            }
            if (!busy) {
                shm::SegmentClient::wait_changes({&awaited, 1}, 500'000);
            }
        }
    }

    std::FILE* out = std::fopen(out_path.c_str(), "w");
    if (out == nullptr) {
        return 1;
    }
    std::fputs("recv_ns,exch_ts_ms,symbol,bid,ask,gateway_recv_ns\n", out);
    for (const auto& row : rows) {
        const char* base = "";
        for (const auto& w : watched) {
            if (w.slot == row.slot) {
                base = w.base.c_str();
            }
        }
        std::fprintf(out,
                     "%llu,%.3f,%s,%.10g,%.10g,%llu\n",
                     static_cast<unsigned long long>(row.seen_ns),
                     static_cast<double>(row.event_ns) / 1e6,
                     base,
                     row.bid,
                     row.ask,
                     static_cast<unsigned long long>(row.recv_ns));
    }
    std::fclose(out);

    rusage usage{};
    getrusage(RUSAGE_SELF, &usage);
    const double cpu = static_cast<double>(usage.ru_utime.tv_sec + usage.ru_stime.tv_sec) +
                       static_cast<double>(usage.ru_utime.tv_usec + usage.ru_stime.tv_usec) / 1e6;
    std::printf("rows=%zu cpu_s=%.3f busy=%d\n", rows.size(), cpu, busy ? 1 : 0);
    return 0;
}
