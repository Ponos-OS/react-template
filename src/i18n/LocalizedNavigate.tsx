import { Navigate, type NavigateProps } from "react-router";

import { useLanguage } from "./navigation";
import { withLanguage } from "./routing";

export function LocalizedNavigate({
  to,
  replace,
}: Pick<NavigateProps, "replace"> & { to: string }) {
  const language = useLanguage();
  return <Navigate to={withLanguage(to, language)} replace={replace} />;
}
