# React Template

A template for React projects built with Vite.

## Configuration

| Container variable  | Development variable     | Default          | Purpose                         |
| ------------------- | ------------------------ | ---------------- | ------------------------------- |
| `API_URL`           | `VITE_API_BASE_URL`      | `/api`           | The API base URL.               |
| `OTEL_ENABLED`      | `VITE_OTEL_ENABLED`      | `false`          | Traces `fetch` requests.        |
| `OTEL_SERVICE_NAME` | `VITE_OTEL_SERVICE_NAME` | `react-template` | The service name on the traces. |
| `SERVICE_VERSION`   | `VITE_SERVICE_VERSION`   | `unknown`        | The service version on them.    |

The container's nginx proxies `/api/` to `API_UPSTREAM` (default `http://127.0.0.1:8000`) and `/v1/traces` to `OTLP_UPSTREAM` (default `http://127.0.0.1:4318`). In development, the targets are `API_PROXY_TARGET` (default `http://localhost:8000`) and `OTLP_PROXY_TARGET` (default `http://localhost:4318`).
