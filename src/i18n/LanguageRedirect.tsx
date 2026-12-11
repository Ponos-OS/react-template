import { Navigate, useLocation } from "react-router";

import { detectLanguage, withLanguage } from "./routing";
import { storedLanguage } from "./storage";

/** For a URL without a language: moves the whole path under the stored language, else the browser's, else English. */
export function LanguageRedirect() {
  const { pathname, search, hash } = useLocation();
  const language = detectLanguage(storedLanguage(), navigator.languages);

  return <Navigate replace to={withLanguage(`${pathname}${search}${hash}`, language)} />;
}
