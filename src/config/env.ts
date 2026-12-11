declare global {
  interface Window {
    APP_CONFIG?: Partial<Record<string, string>>;
  }
}

type EnvName = Extract<keyof ImportMetaEnv, `VITE_${string}`>;

/** What the container wrote to `/config.js` wins over the `.env` files, then the fallback. */
const read = (name: EnvName, fallback: string): string =>
  window.APP_CONFIG?.[name]?.trim() || import.meta.env[name]?.trim() || fallback;

const readBool = (name: EnvName, fallback: boolean): boolean => {
  const value = read(name, String(fallback));
  const normalized = value.toLowerCase();
  if (normalized !== "true" && normalized !== "false") {
    throw new Error(`${name} must be "true" or "false", got "${value}"`);
  }
  return normalized === "true";
};

export const config = {
  apiBaseUrl: read("VITE_API_BASE_URL", "/api").replace(/\/+$/, ""),
  otelEnabled: readBool("VITE_OTEL_ENABLED", false),
  /** How this app identifies itself on its traces. */
  service: {
    name: read("VITE_OTEL_SERVICE_NAME", "react-template"),
    version: read("VITE_SERVICE_VERSION", "unknown"),
  },
  /** True on the dev server and in tests, false in a built app. Follows `NODE_ENV`. */
  isDev: import.meta.env.DEV,
  /**
   * Vite's `--mode`: which `.env` files were loaded. Fixed at build time, so it does not tell
   * the environments running the same image apart.
   */
  mode: import.meta.env.MODE,
} as const;
