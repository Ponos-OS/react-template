import { afterEach, describe, expect, it, vi } from "vitest";

import { createGraphqlSdk } from "./client";

describe("createGraphqlSdk", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("sends the operation to the API's GraphQL endpoint and returns its data", async () => {
    const fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { hello: "Hello, Ada" } }), {
        headers: { "content-type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fetch);

    const data = await createGraphqlSdk().Hello({ name: "Ada" });

    expect(data).toEqual({ hello: "Hello, Ada" });
    const [url, init] = fetch.mock.calls[0];
    expect(String(url)).toBe(`${window.location.origin}/api/graphql`);
    expect(JSON.parse(init.body)).toMatchObject({ variables: { name: "Ada" } });
  });
});
