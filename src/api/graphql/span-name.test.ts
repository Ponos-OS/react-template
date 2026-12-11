import type { Span } from "@opentelemetry/api";

import { describe, expect, it, vi } from "vitest";

import { nameGraphqlSpan } from "./span-name";

function nameOf(body: string) {
  const span = { updateName: vi.fn(), setAttributes: vi.fn() };
  nameGraphqlSpan(span as unknown as Span, { body });
  return span.updateName.mock.calls[0]?.[0];
}

describe("nameGraphqlSpan", () => {
  it("names the span after the operation", () => {
    const query = "\n    mutation CreateNovel($title: String!) { createNovel(title: $title) }";

    expect(nameOf(JSON.stringify({ query }))).toBe("mutation CreateNovel");
  });

  it("leaves other requests alone", () => {
    expect(nameOf(JSON.stringify({ title: "Dune" }))).toBeUndefined();
    expect(nameOf("title=Dune")).toBeUndefined();
  });
});
