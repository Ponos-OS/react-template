## 🚀 Quick Start

Requires NodeJS 24+ and [pnpm](https://pnpm.io/installation).

```bash
pnpm install --frozen-lockfile
pnpm run playwright:install # the browser the stories are tested in
pnpm run dev
```

## Design & Code Philosophy

- No comments that restate the code; prefer self-documenting names.
- Every new feature, bug fix or behavior change gets unit tests.
- Simpler is better - **do not overcomplicate**. No extra features, focus on what was asked.
- Prefer **early returns over nested conditionals**.
- Avoid overly defensive programming; only handle exceptions when necessary.
- Use the latest library versions and idiomatic approaches as of today.

## Layout

```
src/
├── main.tsx                    # The entrypoint
├── App.tsx                     # Holds the routes
├── config/
│   └── env.ts                  # The runtime configuration
├── instrumentation.ts          # Sets up OpenTelemetry
├── api/                        # Everything that talks to a backend, one folder per protocol
│   ├── graphql/
│   │   └── schema.graphql      # The SDL the SDK is generated from
│   │   └── client.ts           # Client built on the generated SDK
│   │   └── operations/         # Queries and mutations the app sends; each becomes a method of the SDK
│   └── generated/              # Generated SDKs -- not committed, never edited by hand
├── components/                 # Reusable UI pieces, one folder per component (index.ts + tests)
│   └── ui/                     # Primitives without domain knowledge, e.g. button classes
├── i18n/                       # Translations and the language routing
│   └── en.json
│   └── de.json
└── pages/                      # One folder per route (<Name>Page/), composed from components
public/                         # Holds files served as they are.
```

## GraphQL SDK

To add a new operation:

1. Create `src/api/graphql/operations/<name>.graphql`.
2. ```bash
   pnpm run generate
   ```
3. Call it:
   ```ts
   createGraphqlSdk().name({ name: "Ada" });
   ```

The settings are in `codegen.ts`. The Docker build generates the SDK itself, so the image never depends on what is on your machine.

## Conventions

- Every user-facing text is a key in both `en.json` and `de.json`.
- Link with `LocalizedLink`, `LocalizedNavLink`, `LocalizedNavigate` or `useLocalizedNavigate`, never with the router's own: they add the language to the path.
- The app is dark only; colours are the theme tokens in `src/index.css`.
- Read configuration only through `config`. A new `VITE_*` variable is declared with its JSDoc in `src/vite-env.d.ts` and read in `src/config/env.ts`; the container forwards it on its own.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## Testing

- `pnpm run test` runs both Vitest projects; `pnpm run storybook` shows the components.
- A visible component gets `File.stories.tsx`: one story per state, interactions asserted in `play` functions. They run in Chromium, with an accessibility check.
- Logic and wiring (config, routing, i18n, API) gets `File.test.ts(x)`, run in jsdom with Testing Library.
- Do not test the same behavior in both. Put either file next to the file under test.
- Mocked values must resemble real domain data.
