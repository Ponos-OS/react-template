import { describe, expect, it } from "vitest";

import { detectLanguage, isLanguage, languageOfPath, swapLanguage, withLanguage } from "./routing";

describe("isLanguage", () => {
  it.each([
    ["en", true],
    ["de", true],
    ["fr", false],
    ["profiles", false],
    ["", false],
    [undefined, false],
  ])("%s is %s", (value, expected) => {
    expect(isLanguage(value)).toBe(expected);
  });
});

describe("languageOfPath", () => {
  it.each([
    ["/de/profiles/12", "de"],
    ["/en", "en"],
    ["/", undefined],
    ["/profiles/12", undefined],
    ["/fr/profiles", undefined],
    ["", undefined],
  ])("%s is in %s", (pathname, expected) => {
    expect(languageOfPath(pathname)).toBe(expected);
  });
});

describe("detectLanguage", () => {
  it("prefers what was stored over the browser", () => {
    expect(detectLanguage("de", ["en-GB"])).toBe("de");
  });

  it.each([
    [["de-AT", "en"], "de"],
    [["en-GB"], "en"],
    [["fr-FR", "de-DE", "en"], "de"],
    [["fr", "es"], "en"],
    [[], "en"],
  ])("takes the first supported language of %j: %s", (preferred, expected) => {
    expect(detectLanguage(null, preferred)).toBe(expected);
  });
});

describe("withLanguage", () => {
  it.each([
    ["/", "en", "/en"],
    ["/profiles/new", "de", "/de/profiles/new"],
    [
      "/profiles/0b8f7e2c-3a41-4f6b-8c55-6e2d9a1f4b77/edit",
      "en",
      "/en/profiles/0b8f7e2c-3a41-4f6b-8c55-6e2d9a1f4b77/edit",
    ],
    ["/?tab=runs", "de", "/de?tab=runs"],
    ["/knowledge?city=Berlin#top", "de", "/de/knowledge?city=Berlin#top"],
  ])("%s in %s is %s", (path, language, expected) => {
    expect(withLanguage(path, language as "en" | "de")).toBe(expected);
  });
});

describe("swapLanguage", () => {
  it.each([
    ["/en", "de", "/de"],
    ["/en/", "de", "/de"],
    ["/en/profiles/12/edit", "de", "/de/profiles/12/edit"],
    ["/de/knowledge/types", "en", "/en/knowledge/types"],
    ["/profiles/12", "de", "/de/profiles/12"],
    ["/fr/profiles", "de", "/de/fr/profiles"],
  ])("%s in %s is %s", (pathname, language, expected) => {
    expect(swapLanguage(pathname, language as "en" | "de")).toBe(expected);
  });
});
