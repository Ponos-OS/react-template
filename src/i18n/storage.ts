import type { Language } from "./index";

import { isLanguage } from "./routing";

const KEY = "language";

export function storedLanguage(): Language | null {
  const value = localStorage.getItem(KEY);
  return isLanguage(value) ? value : null;
}

export function storeLanguage(language: Language) {
  localStorage.setItem(KEY, language);
}
