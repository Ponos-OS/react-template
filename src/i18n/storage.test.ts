import { afterEach, describe, expect, it } from "vitest";

import { storedLanguage, storeLanguage } from "./storage";

describe("language storage", () => {
  afterEach(() => localStorage.clear());

  it("gives back the stored language", () => {
    storeLanguage("de");

    expect(storedLanguage()).toBe("de");
  });

  it.each([null, "fr"])("has none when %s is stored", (value) => {
    if (value) {
      localStorage.setItem("language", value);
    }

    expect(storedLanguage()).toBeNull();
  });
});
