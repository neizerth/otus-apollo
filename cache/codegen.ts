import "dotenv/config";
import type { CodegenConfig } from "@graphql-codegen/cli";

// Интроспекция по HTTP: перед запуском подними API (`npm start`).
const port = process.env.PORT?.trim() || "3030";
const schema =
	process.env.CODEGEN_SCHEMA_URL?.trim() || `http://127.0.0.1:${port}/graphql`;

const config: CodegenConfig = {
	schema,
	documents: ["cache/**/*.graphql"],
	generates: {
		"cache/generated/graphql.ts": {
			plugins: ["typescript", "typescript-operations"],
		},
	},
};

export default config;
