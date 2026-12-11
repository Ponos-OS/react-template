import { Link, type LinkProps } from "react-router";

import { useLanguage } from "./navigation";
import { withLanguage } from "./routing";

export { LocalizedNavLink } from "./LocalizedNavLink";
export { LocalizedNavigate } from "./LocalizedNavigate";

/** The only place that talks to the router's links: every other file passes language-less paths. */
export function LocalizedLink({
  to,
  className,
  reloadDocument,
  children,
  "aria-label": ariaLabel,
}: Pick<LinkProps, "aria-label" | "children" | "className" | "reloadDocument"> & { to: string }) {
  const language = useLanguage();
  return (
    <Link
      to={withLanguage(to, language)}
      className={className}
      reloadDocument={reloadDocument}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
