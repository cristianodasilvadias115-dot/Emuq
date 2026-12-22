# EMUQOR Control

EMUQOR Control is the starting point for the EMUQOR application and automation
platform. The existing browser dashboard remains unchanged; this repository adds
a small, modular TypeScript API foundation without connecting external services.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

```sh
npm ci
npm run dev
```

The API listens on `http://127.0.0.1:3000` by default. It binds to loopback so
it is not exposed to the network by default.

| Variable | Default | Description |
| --- | --- | --- |
| `EMUQOR_HOST` | `127.0.0.1` | Address on which the API listens |
| `EMUQOR_PORT` | `3000` | TCP port, from 1 to 65535 |

Invalid configuration stops startup with an actionable error.

## API

- `GET /health` returns `{"status":"ok"}`.

Other routes return `404`. The health route accepts only `GET`; other methods
return `405`.

## Quality checks

```sh
npm run typecheck
npm test
npm run check
```

The GitHub Actions workflow runs the combined check on pushes to `main` and on
pull requests.

## Security and scope

This is a local development foundation, not a production-ready public API. It
does not yet implement user authentication, external integrations, persistence,
or deployment. Keep it bound to loopback until authentication, authorization,
rate limits, and production hosting have a reviewed design. Do not put
credentials in source control; use the deployment platform's secret manager
when integrations are added.
