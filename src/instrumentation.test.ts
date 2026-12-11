import { afterEach, describe, expect, it, vi } from "vitest";

describe("instrumentation", () => {
  afterEach(() => {
    delete window.APP_CONFIG;
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  async function sendOperation(otelEnabled: string) {
    const fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { hello: "Hello, Ada" } }), {
        headers: { "content-type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetch);
    window.APP_CONFIG = { VITE_OTEL_ENABLED: otelEnabled };

    await import("./instrumentation");
    const { createGraphqlSdk } = await import("./api/graphql/client");
    await createGraphqlSdk().Hello({ name: "Ada" });

    return new Headers(fetch.mock.calls[0][1].headers);
  }

  it("leaves requests alone while tracing is off", async () => {
    expect((await sendOperation("false")).has("traceparent")).toBe(false);
  });

  it("propagates the trace to the API once enabled", async () => {
    expect((await sendOperation("true")).get("traceparent")).toMatch(
      /^00-[0-9a-f]{32}-[0-9a-f]{16}-01$/,
    );
  });
});
