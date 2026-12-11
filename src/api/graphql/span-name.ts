import type { Span } from "@opentelemetry/api";

/** Names a GraphQL request's span `query Hello` instead of the generic `POST`. */
export function nameGraphqlSpan(span: Span, request: Request | RequestInit): void {
  if (typeof request.body !== "string") {
    return;
  }

  const operation = /"query":"(?:\\n|\s)*(query|mutation|subscription)\s+(\w+)/.exec(request.body);
  if (!operation) {
    return;
  }

  const [, type, name] = operation;
  span.updateName(`${type} ${name}`);
  span.setAttributes({
    "graphql.operation.type": type,
    "graphql.operation.name": name,
  });
}
