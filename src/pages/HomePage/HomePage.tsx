import { useTranslation } from "react-i18next";

export function HomePage() {
  const { t } = useTranslation();
  return (
    <article className="mx-auto max-w-3xl space-y-3 py-8">
      <h1 className="text-4xl font-semibold">{t("home.title")}</h1>
      <p className="text-lg text-ink-muted">{t("home.intro")}</p>
    </article>
  );
}
