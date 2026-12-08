import type { FastifyInstance } from "fastify";
import {
  departmentListSchema,
  gameCatalogSchema,
  gameDetailSchema,
  type GameSummary,
  type Ruleset,
} from "@enbarajados/shared";
import { getPrisma } from "../db/client.js";

interface GameRow {
  slug: string;
  name: string;
  description: string;
  deckType: string;
  status: "draft" | "active" | "disabled";
  supportedPlayerMin: number;
  supportedPlayerMax: number;
  variants: { slug: string; name: string; rulesVersion: string }[];
}

function toSummary(row: GameRow): GameSummary {
  return {
    slug: row.slug,
    name: row.name,
    description: row.description,
    deck_type: row.deckType,
    status: row.status,
    supported_player_min: row.supportedPlayerMin,
    supported_player_max: row.supportedPlayerMax,
    variants: row.variants.map((variant) => ({
      slug: variant.slug,
      name: variant.name,
      rules_version: variant.rulesVersion,
    })),
  };
}

/** Reglamento vigente: prefiere `active`; si no hay, el más reciente (p. ej. `draft` en I0). */
function pickRuleset(
  rulesets: {
    version: string;
    name: string;
    status: "draft" | "beta" | "active" | "deprecated";
    rulesDocumentPath: string;
    activatedAt: Date | null;
  }[],
): Ruleset | null {
  const chosen =
    rulesets.find((ruleset) => ruleset.status === "active") ?? rulesets[0];

  if (chosen === undefined) {
    return null;
  }

  return {
    version: chosen.version,
    name: chosen.name,
    status: chosen.status,
    rules_document_path: chosen.rulesDocumentPath,
    activated_at: chosen.activatedAt?.toISOString() ?? null,
  };
}

/** Endpoints de catálogo (doc 16 §2): /api/departments, /api/games, /api/games/:slug */
export async function catalogRoutes(app: FastifyInstance): Promise<void> {
  app.get("/departments", async () => {
    const rows = await getPrisma().department.findMany({
      orderBy: { name: "asc" },
    });

    return departmentListSchema.parse({
      departments: rows.map((row) => ({
        id: row.id,
        slug: row.slug,
        name: row.name,
      })),
    });
  });

  app.get("/games", async () => {
    const rows = await getPrisma().game.findMany({
      where: { status: "active" },
      orderBy: { name: "asc" },
      include: { variants: { orderBy: { name: "asc" } } },
    });

    return gameCatalogSchema.parse({ games: rows.map(toSummary) });
  });

  app.get<{ Params: { slug: string } }>("/games/:slug", async (request, reply) => {
    const row = await getPrisma().game.findUnique({
      where: { slug: request.params.slug },
      include: {
        variants: { orderBy: { name: "asc" } },
        rulesets: { orderBy: { createdAt: "desc" } },
      },
    });

    if (row === null) {
      return reply.code(404).send({
        error: {
          code: "not_found",
          message: `No existe el juego "${request.params.slug}"`,
        },
      });
    }

    return gameDetailSchema.parse({
      ...toSummary(row),
      ruleset: pickRuleset(row.rulesets),
    });
  });
}
