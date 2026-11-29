---
title: HTTP and WebSocket APIs
description: The admin API that the terminal uses and the client API for programs on other machines.
---

raikiri has two HTTP APIs, each described by an OpenAPI file in the repository.

| API | Served by | For | Contract |
| :-- | :-- | :-- | :-- |
| Admin | `admind`, loopback, port 8787 HTTP and 8788 WebSocket | the terminal and local scripts | [`schema/admin-api.yaml`](https://github.com/TeachPenguinsFly/raikiri/blob/master/schema/admin-api.yaml) |
| Client | `apid` | programs on other machines, signed with API keys | [`schema/client-api.yaml`](https://github.com/TeachPenguinsFly/raikiri/blob/master/schema/client-api.yaml) |

## Admin API

```sh
curl http://127.0.0.1:8787/v1/balances
```

The terminal's TypeScript types are generated from `admin-api.yaml`, so the spec and the UI cannot drift apart. Live data
streams over the WebSocket port.

## Client API

Every request carries `X-Raikiri-Timestamp` and `X-Raikiri-Signature`, an HMAC-SHA256 over five fields joined by
newlines:

```txt
timestamp \n METHOD \n /api/v1/path \n query-without-the-question-mark \n body
```

The timestamp must be within 5 seconds of the server's clock. Every `POST` and `DELETE` needs an `Idempotency-Key`; a
repeat returns the first result with `Idempotent-Replay: true` and does nothing, so a retried request never places a
second order. Keys carry permissions (`read`, `trade`, `algo`), allowed accounts and symbols, a rate limit and an IP
allowlist.

The [Python and C++ SDKs](/raikiri/guides/client-api/) sign requests for you.

## Errors

Refusals carry a machine-readable reason. A risk refusal names the limit that refused it; a venue refusal carries the
venue's own code and text.

## Metrics

Processes expose metrics in the Prometheus text format.
