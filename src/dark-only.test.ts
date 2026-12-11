import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      return sources(path);
    }
    return /\.(tsx?|css)$/.test(name) && !name.includes(".test.") && !name.endsWith(".d.ts")
      ? [path]
      : [];
  });
}

describe("dark mode only", () => {
  it("has no theme switch: no light styles, no dark variants, no colour-scheme media queries", () => {
    const offenders = sources("src").filter((path) =>
      /prefers-color-scheme|\bdark:|\blight:/.test(readFileSync(path, "utf8")),
    );

    expect(offenders).toEqual([]);
  });

  it("declares a dark colour scheme for the whole document", () => {
    expect(readFileSync("src/index.css", "utf8")).toContain("color-scheme: dark");
    expect(readFileSync("index.html", "utf8")).toContain('content="dark"');
  });
});
