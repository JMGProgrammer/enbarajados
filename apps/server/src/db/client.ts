import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { PrismaClient } from "../generated/prisma/client.js";

let client: PrismaClient | null = null;

/**
 * Cliente Prisma singleton con driver adapter pg (Prisma 7).
 * La URL viene de DATABASE_URL vía prisma.config.ts / env.
 */
export function getPrisma(): PrismaClient {
  if (client === null) {
    const url = process.env["DATABASE_URL"];
    if (url === undefined || url === "") {
      throw new Error(
        "DATABASE_URL no está definido. Copiá apps/server/.env.example a .env (doc 17 §5).",
      );
    }
    const pool = new pg.Pool({ connectionString: url });
    const adapter = new PrismaPg(pool);
    client = new PrismaClient({ adapter });
  }
  return client;
}

export async function disconnectPrisma(): Promise<void> {
  if (client !== null) {
    await client.$disconnect();
    client = null;
  }
}
