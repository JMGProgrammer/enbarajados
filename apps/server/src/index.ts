// Carga apps/server/.env antes que nada (doc 17 §5: el CLI no auto-carga).
import "dotenv/config";
import { buildApp } from "./app";

const app = buildApp();

// "::" = dual-stack: acepta IPv4 e IPv6, así `localhost`, `127.0.0.1` y
// `[::1]` funcionan igual (en Windows `localhost` resuelve a `::1` primero).
app.listen({ port: Number(process.env.PORT ?? 3001), host: "::" }).catch((error) => {
  console.error(error);
  process.exit(1);
});
