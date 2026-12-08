import { createAuthClient } from "better-auth/react";

/** Cliente better-auth (ADR-003): sesión por cookie contra `/api/auth`. */
export const authClient = createAuthClient();
