import { cloudflare } from "@cloudflare/vite-plugin";
import contentCollections from "@content-collections/vite";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
	devtools: {
		// Remove this `apply` property to enable devtools for build as well
		apply: "serve",
	},
	resolve: {
		tsconfigPaths: true,
	},
	plugins: [
		react(),
		tailwindcss(),
		babel({
			presets: [reactCompilerPreset()],
		}),
		contentCollections(),
		cloudflare(),
		svgr(),
	],
});
