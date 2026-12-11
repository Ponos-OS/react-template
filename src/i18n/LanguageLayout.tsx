import { useLayoutEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Outlet, useParams } from "react-router";

import { LanguageRedirect } from "./LanguageRedirect";
import { isLanguage } from "./routing";

/**
 * Shows its pages in the language of the URL. The first time, nothing is shown until the texts are in that language; after a switch the header stays and the page below it is rebuilt.
 */
export function LanguageLayout() {
  const { lang } = useParams();
  const { i18n } = useTranslation();
  const language = isLanguage(lang) ? lang : undefined;
  const [shown, setShown] = useState(false);
  if (!shown && language && i18n.language === language) {
    setShown(true);
  }

  useLayoutEffect(() => {
    if (!language) {
      return;
    }
    document.documentElement.lang = language;
    if (i18n.language !== language) {
      void i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  if (!language) {
    return <LanguageRedirect />;
  }
  if (i18n.language !== language && !shown) {
    return null;
  }
  return <Outlet />;
}
