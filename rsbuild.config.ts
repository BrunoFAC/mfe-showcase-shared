import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { getRemoteServerConfig, sharedDependencies } from "./config/rsbuild";
import exposes from "./federation.exposes.json" with { type: "json" };

export default defineConfig({
	plugins: [
		pluginReact(),
		pluginModuleFederation({
			name: "shared",
			exposes,
			shared: sharedDependencies,
			// Remotes load only when imported: "version-first" would fetch every remote at startup and
			// a single unreachable remote would block the whole app (failure isolation, §4.1 rule 8).
			shareStrategy: "loaded-first", // Generates dist/@mf-types for the consumers (ADR-006); nothing to consume.
			dts: { consumeTypes: false, generateTypes: true },
			// Types come from the committed @mf-types (types:sync): no dev type-hints websocket, which the
			// host CSP would otherwise have to allow on the plugin's own port (ADR-019).
			dev: { disableDynamicRemoteTypeHints: true },
		}),
	],
	server: getRemoteServerConfig("shared"),
	// Chunks resolve against the remote's own origin in dev; no lazy compilation (on-demand compiles
	// cost seconds on the first request of each module, §34).
	dev: { assetPrefix: true, lazyCompilation: false },
	output: { assetPrefix: "auto" },
	source: { entry: { index: "./src/index.ts" } },
});
