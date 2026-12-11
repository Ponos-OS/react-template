#!/bin/sh
# A browser cannot read the container's environment, and the image is built once for every
# environment, so the container turns it into /config.js when it starts (nginx serves it, see
# nginx.conf). Defaults live in src/config/env.ts.
set -eu

printf 'window.APP_CONFIG = {"apiBaseUrl":"%s","otelEnabled":"%s","serviceName":"%s","serviceVersion":"%s"};\n' \
  "${API_URL:-}" "${OTEL_ENABLED:-}" "${OTEL_SERVICE_NAME:-}" "${SERVICE_VERSION:-}" > /tmp/config.js
