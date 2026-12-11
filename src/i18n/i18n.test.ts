import { describe, expect, it } from "vitest";

import de from "./de.json";
import en from "./en.json";
import { createI18n } from "./index";

type Tree = { [key: string]: string | Tree };

function flatten(tree: Tree, prefix = ""): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>((all, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string"
      ? { ...all, [path]: value }
      : { ...all, ...flatten(value, path) };
  }, {});
}

const placeholders = (text: string) => [...text.matchAll(/{{(\w+)}}/g)].map((m) => m[1]).sort();

const tags = (text: string) => [...text.matchAll(/<\/?([A-Za-z][\w-]*)\s*\/?>/g)].map((m) => m[1]);

describe("translations", () => {
  const english = flatten(en as Tree);
  const german = flatten(de as Tree);

  it("have exactly the same keys in English and German", () => {
    expect(Object.keys(german).sort()).toEqual(Object.keys(english).sort());
  });

  it("use the same placeholders in both languages", () => {
    for (const [key, text] of Object.entries(english)) {
      expect(placeholders(german[key]), key).toEqual(placeholders(text));
    }
  });

  it("use the same tags in both languages", () => {
    for (const [key, text] of Object.entries(english)) {
      expect(tags(german[key]).sort(), key).toEqual(tags(text).sort());
    }
  });

  it("have no empty text", () => {
    for (const [key, text] of [...Object.entries(english), ...Object.entries(german)]) {
      expect(text.trim(), key).not.toBe("");
    }
  });

  it("actually translate: every label except names and shared words differs in German", () => {
    const same = Object.keys(english).filter((key) => english[key] === german[key]);

    expect(same.sort()).toEqual(["app.title", "language.de", "language.en"]);
  });

  it("switches language at run time", async () => {
    const i18n = createI18n("en");
    expect(i18n.t("home.title")).toBe("Welcome");

    await i18n.changeLanguage("de");

    expect(i18n.t("home.title")).toBe("Willkommen");
  });
});
