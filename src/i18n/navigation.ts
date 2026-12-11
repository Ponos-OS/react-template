import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, type NavigateOptions } from "react-router";

import type { Language } from "./index";

import { isLanguage, swapLanguage, withLanguage } from "./routing";

export function useLanguage(): Language {
  const { i18n } = useTranslation();
  return isLanguage(i18n.language) ? i18n.language : "en";
}

export function useLocalizedNavigate() {
  const navigate = useNavigate();
  const language = useLanguage();
  return useCallback(
    (to: string, options?: NavigateOptions) => navigate(withLanguage(to, language), options),
    [navigate, language],
  );
}

/** Goes to the same page, query and hash included, in another language. */
export function useLanguageSwitch() {
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();
  return useCallback(
    (language: Language) => navigate(`${swapLanguage(pathname, language)}${search}${hash}`),
    [navigate, pathname, search, hash],
  );
}
