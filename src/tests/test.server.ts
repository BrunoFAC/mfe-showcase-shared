import { sharedHandlers } from "../mocks";
import { createTestServer } from "./createTestServer";

/** MSW server of the shared remote's own tests. */
export const sharedTestServer = createTestServer(...sharedHandlers);
