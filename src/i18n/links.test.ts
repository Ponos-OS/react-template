import { describe, expect, it } from "vitest";

const sources = import.meta.glob<string>("../**/*.{ts,tsx}", {
  query: "?raw",
  import: "default",
  eager: true,
});

const ROUTER_IMPORTS =
  /import\s*\{[^}]*\b(Link|NavLink|Navigate|useNavigate)\b[^}]*\}\s*from\s*"react-router"/s;
// The helper adds the language; the redirect works out which one.
const ALLOWED = [
  "./localized.tsx",
  "./LocalizedNavLink.tsx",
  "./LocalizedNavigate.tsx",
  "./navigation.ts",
  "./LanguageRedirect.tsx",
];

describe("links", () => {
  it("never reach the router's own link, navigate or redirect outside the helper that adds the language", () => {
    const offenders = Object.entries(sources)
      .filter(([file]) => !/\.test\.tsx?$/.test(file) && !ALLOWED.includes(file))
      .filter(([, source]) => ROUTER_IMPORTS.test(source))
      .map(([file]) => file);

    expect(offenders).toEqual([]);
  });

  it("scans the sources", () => {
    expect(Object.keys(sources)).toEqual(expect.arrayContaining(ALLOWED));
  });
});
