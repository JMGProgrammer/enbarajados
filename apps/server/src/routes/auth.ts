import type { FastifyInstance } from "fastify";
import { fromNodeHeaders } from "better-auth/node";
import { getAuth } from "../auth.js";

/**
 * Catch-all de better-auth bajo `/api/auth/*` (integración Fastify oficial).
 *
 * Fastify ya parseó el body (JSON) y el stream está consumido, así que se
 * reconstruye un `Request` de fetch con ese objeto y se copia la respuesta de
 * better-auth al `reply`. `bodyParser: false` NO existe por ruta en Fastify 5.
 */
export async function authRoutes(app: FastifyInstance): Promise<void> {
  app.route({
    method: ["GET", "POST"],
    url: "/auth/*",
    handler: async (request, reply) => {
      const host = request.headers.host ?? "127.0.0.1";
      const url = new URL(request.url, `http://${host}`);
      const headers = fromNodeHeaders(request.headers);
      // better-auth resuelve la IP del cliente para el rate limit desde los
      // headers; sin proxy no llega ninguna, así que la aportamos nosotros.
      if (!headers.has("x-forwarded-for")) {
        headers.set("x-forwarded-for", request.ip);
      }

      const init: RequestInit = { method: request.method, headers };
      if (request.body !== undefined && request.method !== "GET") {
        init.body = JSON.stringify(request.body);
      }

      const response = await getAuth().handler(new Request(url.toString(), init));

      reply.code(response.status);
      const setCookies = response.headers.getSetCookie();
      if (setCookies.length > 0) {
        reply.header("set-cookie", setCookies);
      }
      response.headers.forEach((value, key) => {
        if (key !== "set-cookie") {
          reply.header(key, value);
        }
      });

      return reply.send(Buffer.from(await response.arrayBuffer()));
    },
  });
}
