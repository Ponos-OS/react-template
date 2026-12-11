import { useTranslation } from "react-i18next";

export function AboutPage() {
  const { t } = useTranslation();
  return (
    <article className="mx-auto max-w-3xl space-y-3 py-8">
      <h1 className="text-4xl font-semibold">{t("about.title")}</h1>
      <p className="text-lg text-ink-muted">{t("about.intro")}</p>
    </article>
  );
}
