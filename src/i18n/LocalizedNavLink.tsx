import { createElement } from "react";
import { NavLink, type NavLinkProps } from "react-router";

import { useLanguage } from "./navigation";
import { withLanguage } from "./routing";

export function LocalizedNavLink({ to, ...props }: Omit<NavLinkProps, "to"> & { to: string }) {
  const language = useLanguage();
  // Not JSX: Radix `asChild` injects the menu item's ref, role and handlers, so every prop is forwarded.
  return createElement(NavLink, { ...props, to: withLanguage(to, language) });
}
