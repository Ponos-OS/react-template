/** Import first in `main.tsx`, so `fetch` is patched before anything calls it. */
import { context, propagation, trace } from "@opentelemetry/api";
import { FetchInstrumentation } from "@opentelemetry/browser-instrumentation/experimental/fetch";
import {
  CompositePropagator,
  W3CBaggagePropagator,
  W3CTraceContextPropagator,
} from "@opentelemetry/core";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchSpanProcessor, StackContextManager, TracerProvider } from "@opentelemetry/sdk-trace";
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from "@opentelemetry/semantic-conventions";

import { nameGraphqlSpan } from "./api/graphql/span-name";
import { config } from "./config/env";

if (config.otelEnabled) {
  startTracing();
}

function startTracing() {
  // Same origin: nginx (Vite in development) forwards it to the collector.
  const exporter = new OTLPTraceExporter({ url: `${window.location.origin}/v1/traces` });
  const provider = new TracerProvider({
    resource: resourceFromAttributes({
      [ATTR_SERVICE_NAME]: config.service.name,
      [ATTR_SERVICE_VERSION]: config.service.version,
    }),
    spanProcessors: [new BatchSpanProcessor({ exporter })],
  });

  trace.setGlobalTracerProvider(provider);
  context.setGlobalContextManager(new StackContextManager().enable());
  propagation.setGlobalPropagator(
    new CompositePropagator({
      propagators: [new W3CTraceContextPropagator(), new W3CBaggagePropagator()],
    }),
  );
  new FetchInstrumentation({
    requestHook: nameGraphqlSpan,
    ignoreUrls: [/\/v1\/traces$/],
  }).enable();
}
