import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { getPrisma } from "./db/client";

function createAuth() {
  return betterAuth({
    baseURL: process.env["APP_URL"],
    basePath: "/api/auth",
    secret: process.env["AUTH_SECRET"],
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false, // D3 pospuesto explícitamente
      minPasswordLength: 8,
    },
    user: { modelName: "User" },
    session: { modelName: "Session" },
    account: { modelName: "AuthAccount" },
    verification: { modelName: "Verification" },
    database: prismaAdapter(getPrisma(), { provider: "postgresql" }),
  });
}

type AuthInstance = ReturnType<typeof createAuth>;

let instance: AuthInstance | null = null;

/**
 * Instancia better-auth (ADR-003), creada de forma perezosa en el primer uso.
 *
 * - Email + contraseña habilitados. **D3 pospuesto**: `requireEmailVerification`
 *   queda en `false` hasta tener proveedor de correo transaccional (D12).
 * - Google OAuth pendiente de credenciales (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET).
 * - Los `modelName` apuntan a los modelos Prisma: `User`, `Session`,
 *   `AuthAccount` (el `account` de better-auth, doc 10) e `Verification`
 *   (interna de better-auth).
 *
 * La creación es lazy para que `buildApp()` no exija `DATABASE_URL` (los tests
 * de CI construyen la app sin base).
 */
export function getAuth(): AuthInstance {
  if (instance === null) {
    instance = createAuth();
  }
  return instance;
}

/** Solo para tests: descarta la instancia cacheada. */
export function resetAuthForTests(): void {
  instance = null;
}
