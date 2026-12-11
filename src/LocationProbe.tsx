import { useLocation } from "react-router";

/** Shows where the router is, so a test can assert on redirects and navigation. */
export function LocationProbe() {
  const { pathname, search, hash } = useLocation();
  return <output data-testid="location">{`${pathname}${search}${hash}`}</output>;
}
