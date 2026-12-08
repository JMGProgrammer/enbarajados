import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { getPrisma } from "./db/client";
import { frontUrl, sendEmail } from "./email";

function createAuth() {
  return betterAuth({
    baseURL: process.env["APP_URL"],
    basePath: "/api/auth",
    secret: process.env["AUTH_SECRET"],
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true, // D3 resuelto (2026-12-08): obligatoria
      minPasswordLength: 8,
      sendResetPassword: async ({ user, token }) => {
        const url = frontUrl("/restablecer", { token });
        await sendEmail({
          to: user.email,
          subject: "Restablecé tu contraseña — ENBARAJADOS",
          text: `Hola ${user.name || user.email},\n\nEntrá a este link para elegir una contraseña nueva (válido por 1 hora):\n${url}\n\nSi no pediste este cambio, ignorá este correo.`,
        });
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true, // reintenta el envío si entra sin verificar
      autoSignInAfterVerification: true,
      expiresIn: 3600, // 1 hora
      sendVerificationEmail: async ({ user, token }) => {
        const url = frontUrl("/verificar-email", { token });
        await sendEmail({
          to: user.email,
          subject: "Verificá tu correo — ENBARAJADOS",
          text: `Hola ${user.name || user.email},\n\nEntrá a este link para verificar tu correo (válido por 1 hora):\n${url}\n\nSi no creaste esta cuenta, ignorá este correo.`,
        });
      },
    },
    // Habilitado también en dev (por default solo corre en producción).
    rateLimit: {
      enabled: true,
      storage: "memory",
      window: 60,
      max: 30,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 3 },
        "/request-password-reset": { window: 60, max: 3 },
      },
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
 * - Verificación de correo **obligatoria** (D3 resuelto con Resend, D12).
 * - Google OAuth pendiente de credenciales (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET).
 * - Rate limiting por IP en memoria (login 5/min, registro 3/min).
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
