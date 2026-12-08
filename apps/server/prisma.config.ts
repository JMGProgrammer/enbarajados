import "dotenv/config";
import { defineConfig } from "prisma/config";

// El CLI de Prisma no auto-carga .env (doc 17 §5): dotenv lo hace acá.
// Fallback local para que `prisma generate` funcione en un clone limpio
// (no abre conexión: generate es solo generación de código).
// Migraciones y runtime sí requieren DATABASE_URL real en .env.
const databaseUrl =
  process.env["DATABASE_URL"] ??
  "postgresql://postgres:postgres@127.0.0.1:5432/enbarajados";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: databaseUrl,
  },
});
