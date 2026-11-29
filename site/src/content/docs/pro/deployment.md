---
title: Deployment and support
description: How a Pro deployment is set up, watched and updated.
---

## Where it runs

Pro runs on Linux machines in your cloud account or ours. Gateways sit close to each venue's servers, and one hub holds
the database, the web desk and the login. Each edge keeps its own order journals, kill switch and alerts, so a lost link
to the hub does not stop trading or silence alerts.

## The desk

One web application behind a login, with a switch between the crypto desk and the prediction-market desk. Nothing in
the browser talks to a third party: every request goes to the desk's own API, which fetches, shapes and caches data.

## Watching it

- Health checks on every process and every machine.
- Metrics for business numbers, latency, processes and machines, with dashboards.
- Alerts and trade notifications to Telegram.

## Releases

Every build records the exact source revision of each component and a hash of each binary, and release builds refuse an
uncommitted tree. Updates roll one service at a time, with the previous binary kept for rollback.

## Security

- Keys are referenced, never pasted: environment, file, command or 1Password.
- Keys live only on the machine that signs with them.
- Order and transfer limits are enforced in the signing process, not in the UI.
