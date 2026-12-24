import path from "node:path";
import { defineConfig } from "vitest/config";

const SETUP_FILE = path.join(import.meta.dirname, "src", "tests", "test.setup.ts");
/** Node's fetch cannot resolve relative URLs, so the API base URL is absolute under Vitest. */
const TEST_ENV = { PUBLIC_API_URL: "http://localhost" };

export default defineConfig({
	test: { env: TEST_ENV, environment: "jsdom", setupFiles: [SETUP_FILE] },
});
