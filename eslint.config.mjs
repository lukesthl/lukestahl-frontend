import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
	...nextVitals,
	prettier,
	{
		// new in eslint-config-next 16; flags existing effects in the image gallery
		rules: { "react-hooks/set-state-in-effect": "warn" },
	},
	globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "public/**"]),
]);
