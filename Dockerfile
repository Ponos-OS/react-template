FROM node:24-slim AS build

WORKDIR /build
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . ./
RUN pnpm run build


FROM nginxinc/nginx-unprivileged:stable-alpine AS app

# The entrypoint renders the template with the container's environment into /etc/nginx/conf.d.
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --chmod=755 config.sh /docker-entrypoint.d/40-config.sh
COPY --from=build /build/dist /usr/share/nginx/html

ENV API_UPSTREAM=http://127.0.0.1:8000
ENV OTLP_UPSTREAM=http://127.0.0.1:4318

EXPOSE 8080
