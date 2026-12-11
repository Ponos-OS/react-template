/**
 * The variables the app reads. Set them on the container, or in a `.env` file in development.
 * All of them are visible in the browser, so none may hold a secret.
 */
interface ImportMetaEnv {
  /**
   * @description The API base URL.
   * @default "/api"
   */
  readonly VITE_API_BASE_URL?: string;
  /**
   * @description Whether `fetch` requests are traced and the traces sent to `/v1/traces`.
   * @default "false"
   */
  readonly VITE_OTEL_ENABLED?: string;
  /**
   * @description The service name on the traces.
   * @default "react-template"
   */
  readonly VITE_OTEL_SERVICE_NAME?: string;
  /**
   * @description The service version on the traces.
   * @default "unknown"
   */
  readonly VITE_SERVICE_VERSION?: string;
}

/** Makes reading an undeclared variable a type error. */
interface ViteTypeOptions {
  strictImportMetaEnv: unknown;
}
