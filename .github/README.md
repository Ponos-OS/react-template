# React Template

A template for React projects built with Vite.

## Configuration

The variables, with their descriptions and defaults, are in [`src/vite-env.d.ts`](../src/vite-env.d.ts).

The container's nginx proxies `/api/` to `API_UPSTREAM` (default `http://127.0.0.1:8000`) and `/v1/traces` to `OTLP_UPSTREAM` (default `http://127.0.0.1:4318`). In development, the targets are `API_PROXY_TARGET` (default `http://localhost:8000`) and `OTLP_PROXY_TARGET` (default `http://localhost:4318`).
