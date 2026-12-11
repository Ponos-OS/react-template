import { useTranslation } from "react-i18next";
import { Outlet } from "react-router";

import { LocalizedLink, LocalizedNavLink } from "../../i18n/localized";
import { ErrorBoundary } from "../ErrorBoundary";
import { LanguageSwitcher } from "../LanguageSwitcher";

export function Shell() {
  const { t, i18n } = useTranslation();
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6">
      <header className="flex flex-wrap items-center justify-between gap-4 py-5">
        <LocalizedLink to="/" className="text-lg font-semibold">
          {t("app.title")}
        </LocalizedLink>
        <nav aria-label={t("nav.label")} className="flex flex-wrap items-center gap-5 text-sm">
          <LocalizedNavLink
            to="/about"
            className="rounded-full px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink aria-[current=page]:bg-surface-raised aria-[current=page]:text-ink"
          >
            {t("nav.about")}
          </LocalizedNavLink>
          <LanguageSwitcher />
        </nav>
      </header>
      <main className="flex-1 pb-16">
        <ErrorBoundary>
          <Outlet key={i18n.language} />
        </ErrorBoundary>
      </main>
      <footer className="border-t border-line py-6 text-sm text-ink-muted">
        {t("app.tagline")}
      </footer>
    </div>
  );
}
