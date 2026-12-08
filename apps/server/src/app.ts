import Fastify from "fastify";
import { authRoutes } from "./routes/auth";
import { catalogRoutes } from "./routes/catalog";
import { profileRoutes } from "./routes/profile";

export function buildApp() {
  const app = Fastify({ logger: false });

  app.get("/health", async () => ({ status: "ok" }));

  void app.register(authRoutes, { prefix: "/api" });
  void app.register(catalogRoutes, { prefix: "/api" });
  void app.register(profileRoutes, { prefix: "/api" });

  return app;
}
