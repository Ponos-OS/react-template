import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

import { LANGUAGES, type Language } from "../../i18n";
import { useLanguageSwitch } from "../../i18n/navigation";
import { storeLanguage } from "../../i18n/storage";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const switchLanguage = useLanguageSwitch();

  function change(language: Language) {
    void switchLanguage(language);
    storeLanguage(language);
  }

  return (
    <div className="relative text-sm">
      <label htmlFor="language" className="sr-only">
        {t("language.label")}
      </label>
      <select
        id="language"
        value={i18n.language}
        onChange={(event) => change(event.target.value as Language)}
        className="cursor-pointer appearance-none rounded-full border border-line bg-surface py-2.5 pr-9 pl-4 text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink"
      >
        {LANGUAGES.map((language) => (
          <option key={language} value={language}>
            {t(`language.${language}`)}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        size={16}
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-muted"
      />
    </div>
  );
}
