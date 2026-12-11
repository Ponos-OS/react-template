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
    window.APP_CONFIG = { apiBaseUrl: "https://api.example.com", otelEnabled: "" };

    expect(await loadConfig()).toMatchObject({
      apiBaseUrl: "https://api.example.com",
      otelEnabled: true,
    });
  });

  it("normalizes the values", async () => {
    window.APP_CONFIG = {
      apiBaseUrl: " https://api.example.com/ ",
      otelEnabled: "TRUE",
      serviceName: " storefront ",
    };

    expect(await loadConfig()).toMatchObject({
      apiBaseUrl: "https://api.example.com",
      otelEnabled: true,
      service: { name: "storefront" },
    });
  });

  it("rejects a flag that is not a boolean", async () => {
    window.APP_CONFIG = { otelEnabled: "yes" };

    await expect(loadConfig()).rejects.toThrow('OTEL_ENABLED must be "true" or "false", got "yes"');
  });
});
