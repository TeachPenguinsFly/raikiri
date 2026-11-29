---
title: Technology
description: Languages, libraries and tools raikiri is built with.
---

## Core

| Part | Choice | Why |
| :-- | :-- | :-- |
| Language | C++23 | predictable latency, no garbage collector, direct control over memory layout |
| Networking | Boost.Asio and Beast | WebSocket and HTTP with coroutines on the cold path |
| TLS and HMAC | OpenSSL 3 | |
| JSON on the hot path | simdjson | venue frames parsed in place |
| JSON for config | glaze | typed config structs |
| Journals | SBE (sbepp) with CRC32C frames | compact binary records with a schema |
| Logging | quill | asynchronous, off the hot path |
| Database | PostgreSQL 16 via libpqxx | journals, candles, reference data |
| Build | CMake presets, Ninja, Conan 2 | |
| Tests | GoogleTest, Google Benchmark, ASan, UBSan, TSan | |

## Around it

| Part | Choice |
| :-- | :-- |
| Terminal | React 19, TypeScript, Vite, Tailwind 4; API types generated from the OpenAPI spec |
| SDKs | Python (uv) and C++, same surface, exact decimals in both |
| API contract | OpenAPI 3 for the admin and client APIs |
| Metrics | Prometheus text format |
| CI | GitHub Actions: GCC and Clang builds, sanitizers, clang-format and clang-tidy 18 |
| Releases | Linux x86-64 binaries on every green push to master |

## Rules the code follows

- The hot path allocates no memory once running and returns errors as values. Connection handling, which is not on
  the hot path, uses exceptions and coroutines.
- Prices and sizes are 64-bit fixed-point integers end to end. No `double` touches money.
- Secrets are passed as references (`env:`, `file:`, `exec:`, `op://`), never as values on a command line.
