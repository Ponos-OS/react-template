import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "src/api/graphql/schema.graphql",
  documents: "src/api/graphql/operations/**/*.graphql",
  generates: {
    "src/api/generated/graphql/sdk.ts": {
      plugins: ["typescript-operations", "typescript-graphql-request"],
      config: { useTypeImports: true, documentMode: "plainString" },
    },
  },
};

export default config;
