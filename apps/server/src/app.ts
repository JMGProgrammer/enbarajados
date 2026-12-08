import Fastify from "fastify";
import { catalogRoutes } from "./routes/catalog";

export function buildApp() {
  const app = Fastify({ logger: false });

  app.get("/health", async () => ({ status: "ok" }));

  void app.register(catalogRoutes, { prefix: "/api" });

  return app;
}
