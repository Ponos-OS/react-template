import { GraphQLClient } from "graphql-request";

import { config } from "../../config/env";
import { getSdk } from "../generated/graphql/sdk";

export function createGraphqlSdk() {
  // graphql-request needs an absolute URL; the configured one is usually the proxied path.
  const url = new URL(`${config.apiBaseUrl}/graphql`, window.location.origin);
  return getSdk(new GraphQLClient(url.href));
}
