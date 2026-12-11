import { useTranslation } from "react-i18next";

import { LocalizedLink } from "../../i18n/localized";
import { buttonClass } from "../ui";

export function ServerErrorPage() {
  const { t } = useTranslation();
  return (
    <section role="alert" className="space-y-3 py-12 text-center">
      <p className="text-5xl font-semibold text-ink-muted">{"500"}</p>
      <h2 className="text-lg font-semibold">{t("errors.serverErrorHeading")}</h2>
      <p className="text-ink-muted">{t("errors.serverErrorBody")}</p>
      <LocalizedLink
        to="/"
        reloadDocument
        className={buttonClass({ variant: "primary", size: "sm" })}
      >
        {t("errors.backHome")}
      </LocalizedLink>
    </section>
  );
}
