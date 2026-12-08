import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { FastifyInstance } from "fastify";

const mockPrisma = vi.hoisted(() => ({
  department: { findMany: vi.fn() },
  game: { findMany: vi.fn(), findUnique: vi.fn() },
}));

vi.mock("../db/client.js", () => ({
  getPrisma: () => mockPrisma,
  disconnectPrisma: vi.fn(),
}));

const { buildApp } = await import("../app");

let app: FastifyInstance;

beforeEach(() => {
  app = buildApp();
});

afterEach(async () => {
  await app.close();
  vi.clearAllMocks();
});

const DEPARTMENT_ROWS = [
  { id: "id-mvd", slug: "montevideo", name: "Montevideo" },
  { id: "id-salto", slug: "salto", name: "Salto" },
];

const GAME_ROWS = [
  {
    id: "id-truco",
    slug: "truco-uruguayo",
    name: "Truco Uruguayo",
    description: "Clásico uruguayo.",
    deckType: "spanish40",
    status: "active" as const,
    supportedPlayerMin: 2,
    supportedPlayerMax: 4,
    variants: [
      { slug: "parejas", name: "Parejas", rulesVersion: "1.0" },
      { slug: "individual", name: "Individual", rulesVersion: "1.0" },
    ],
  },
];

test("GET /api/departments devuelve los departamentos", async () => {
  mockPrisma.department.findMany.mockResolvedValue(DEPARTMENT_ROWS);

  const response = await app.inject({ method: "GET", url: "/api/departments" });

  expect(response.statusCode).toBe(200);
  expect(response.json()).toEqual({ departments: DEPARTMENT_ROWS });
});

test("GET /api/games devuelve juegos activos con variantes", async () => {
  mockPrisma.game.findMany.mockResolvedValue(GAME_ROWS);

  const response = await app.inject({ method: "GET", url: "/api/games" });

  expect(response.statusCode).toBe(200);
  const body = response.json();
  expect(body.games).toHaveLength(1);
  expect(body.games[0].slug).toBe("truco-uruguayo");
  expect(body.games[0].variants).toHaveLength(2);
  expect(body.games[0].supported_player_min).toBe(2);
});

test("GET /api/games/:slug devuelve el detalle con el reglamento vigente", async () => {
  mockPrisma.game.findUnique.mockResolvedValue({
    ...GAME_ROWS[0],
    rulesets: [
      {
        version: "1.0",
        name: "Truco Uruguayo v1.0",
        status: "active",
        rulesDocumentPath: "docs/13-reglamento-truco-uruguayo.md",
        activatedAt: new Date("2026-12-08T00:00:00.000Z"),
      },
    ],
  });

  const response = await app.inject({
    method: "GET",
    url: "/api/games/truco-uruguayo",
  });

  expect(response.statusCode).toBe(200);
  const body = response.json();
  expect(body.ruleset.version).toBe("1.0");
  expect(body.ruleset.status).toBe("active");
  expect(body.ruleset.activated_at).toBe("2026-12-08T00:00:00.000Z");
  expect(body.ruleset.rules_document_path).toBe(
    "docs/13-reglamento-truco-uruguayo.md",
  );
});

test("GET /api/games/:slug responde 404 con el formato de error del doc 16", async () => {
  mockPrisma.game.findUnique.mockResolvedValue(null);

  const response = await app.inject({
    method: "GET",
    url: "/api/games/no-existe",
  });

  expect(response.statusCode).toBe(404);
  expect(response.json()).toEqual({
    error: { code: "not_found", message: 'No existe el juego "no-existe"' },
  });
});
