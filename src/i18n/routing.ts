import { LANGUAGES, type Language } from "./index";

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.includes(value as Language);
}

/** The language a pathname is in; none for a path without a language segment. */
export function languageOfPath(pathname: string): Language | undefined {
  const first = pathname.split("/")[1];
  return isLanguage(first) ? first : undefined;
}

/** The stored choice, else the first language the browser prefers that the app speaks, else English. */
export function detectLanguage(stored: Language | null, preferred: readonly string[]): Language {
  if (stored) {
    return stored;
  }
  const primaryTags = preferred.map((tag) => tag.split("-")[0].toLowerCase());
  return primaryTags.find(isLanguage) ?? "en";
}

/** Puts the language in front of an in-app path, keeping its query and hash. */
export function withLanguage(path: string, language: Language): string {
  const suffix = /[?#].*$/s.exec(path)?.[0] ?? "";
  const pathname = path.slice(0, path.length - suffix.length);
  return `/${language}${pathname === "/" ? "" : pathname}${suffix}`;
}

/** The same page in another language: replaces the language segment of a pathname. */
export function swapLanguage(pathname: string, language: Language): string {
  const [, first, ...rest] = pathname.split("/");
  const page = isLanguage(first) ? `/${rest.join("/")}` : pathname;
  return withLanguage(page, language);
}
