type InjectedKey = "apiBaseUrl" | "otelEnabled" | "serviceName" | "serviceVersion";

declare global {
  interface Window {
    APP_CONFIG?: Partial<Record<InjectedKey, string>>;
  }
}

/** What the container wrote to `/config.js` wins over the `VITE_*` variable, then the fallback. */
const read = (key: InjectedKey, envKey: keyof ImportMetaEnv, fallback: string): string =>
  window.APP_CONFIG?.[key]?.trim() || import.meta.env[envKey]?.trim() || fallback;

const toBool = (name: string, value: string): boolean => {
  const normalized = value.toLowerCase();
  if (normalized !== "true" && normalized !== "false") {
    throw new Error(`${name} must be "true" or "false", got "${value}"`);
  }
  return normalized === "true";
};

interface Config {
  /**
   * Base URL of the API, without a trailing slash.
   * Set by `API_URL` (container) or `VITE_API_BASE_URL`; `/api` by default.
   */
  readonly apiBaseUrl: string;
  /**
   * Whether `fetch` requests are traced and the traces sent to `/v1/traces`.
   * Set by `OTEL_ENABLED` (container) or `VITE_OTEL_ENABLED`; `false` by default.
   */
  readonly otelEnabled: boolean;
  /** How this app identifies itself on its traces. */
  readonly service: {
    /** Set by `OTEL_SERVICE_NAME` (container) or `VITE_OTEL_SERVICE_NAME`; `react-template` by default. */
    readonly name: string;
    /** Set by `SERVICE_VERSION` (container) or `VITE_SERVICE_VERSION`; `unknown` by default. */
    readonly version: string;
  };
  /** True on the dev server and in tests, false in a built app. Follows `NODE_ENV`. */
  readonly isDev: boolean;
  /**
   * Vite's `--mode`: which `.env` files were loaded. Fixed at build time, so it does not tell
   * the environments running the same image apart.
   */
  readonly mode: string;
}

export const config: Config = {
  apiBaseUrl: read("apiBaseUrl", "VITE_API_BASE_URL", "/api").replace(/\/+$/, ""),
  otelEnabled: toBool("OTEL_ENABLED", read("otelEnabled", "VITE_OTEL_ENABLED", "false")),
  service: {
    name: read("serviceName", "VITE_OTEL_SERVICE_NAME", "react-template"),
    version: read("serviceVersion", "VITE_SERVICE_VERSION", "unknown"),
  },
  isDev: import.meta.env.DEV,
  mode: import.meta.env.MODE,
};
