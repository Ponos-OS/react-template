#!/bin/sh
# A browser cannot read the container's environment, and the image is built once for every
# environment, so the container writes every VITE_* variable to /config.js when it starts (nginx
# serves it, see nginx.conf). Never needs editing: variables are declared in src/config/env.ts.
set -eu

awk 'BEGIN {
  printf "window.APP_CONFIG = {"
  for (name in ENVIRON) {
    if (name !~ /^VITE_/) continue
    value = ENVIRON[name]
    gsub(/\\/, "&&", value)
    gsub(/"/, "\\\"", value)
    gsub(/\n/, "\\n", value)
    printf "%s\"%s\":\"%s\"", separator, name, value
    separator = ","
  }
  print "};"
}' > /tmp/config.js
