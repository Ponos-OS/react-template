import { afterEach, describe, expect, it, vi } from "vitest";

async function loadConfig() {
  vi.resetModules();
  return (await import("./env")).config;
}

describe("config", () => {
  afterEach(() => {
    delete window.APP_CONFIG;
    vi.unstubAllEnvs();
  });

  it("falls back to the defaults", async () => {
    expect(await loadConfig()).toMatchObject({
      apiBaseUrl: "/api",
      otelEnabled: false,
      service: { name: "react-template", version: "unknown" },
    });
  });

  it("prefers what the container injected over the build variables", async () => {
    vi.stubEnv("VITE_API_BASE_URL", "http://localhost:8000");
    vi.stubEnv("VITE_OTEL_ENABLED", "true");
    window.APP_CONFIG = { VITE_API_BASE_URL: "https://api.example.com", VITE_OTEL_ENABLED: "" };

    expect(await loadConfig()).toMatchObject({
      apiBaseUrl: "https://api.example.com",
      otelEnabled: true,
    });
  });

  it("normalizes the values", async () => {
    window.APP_CONFIG = {
      VITE_API_BASE_URL: " https://api.example.com/ ",
      VITE_OTEL_ENABLED: "TRUE",
      VITE_OTEL_SERVICE_NAME: " storefront ",
    };

    expect(await loadConfig()).toMatchObject({
      apiBaseUrl: "https://api.example.com",
      otelEnabled: true,
      service: { name: "storefront" },
    });
  });

  it("rejects a flag that is not a boolean", async () => {
    window.APP_CONFIG = { VITE_OTEL_ENABLED: "yes" };

    await expect(loadConfig()).rejects.toThrow(
      'VITE_OTEL_ENABLED must be "true" or "false", got "yes"',
    );
  });
});
