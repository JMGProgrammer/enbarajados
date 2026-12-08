import { describe, expect, test } from "vitest";
import {
  departmentListSchema,
  gameCatalogSchema,
  gameDetailSchema,
} from "./api";

describe("contrato REST (doc 16)", () => {
  test("acepta una lista de departamentos", () => {
    const payload = {
      departments: [
        { id: "0f1c…", slug: "montevideo", name: "Montevideo" },
        { id: "9a2b…", slug: "salto", name: "Salto" },
      ],
    };

    expect(departmentListSchema.parse(payload)).toEqual(payload);
  });

  test("rechaza un departamento sin slug", () => {
    const payload = { departments: [{ id: "x", name: "Montevideo" }] };

    expect(() => departmentListSchema.parse(payload)).toThrow();
  });

  test("acepta el catálogo de juegos con variantes", () => {
    const payload = {
      games: [
        {
          slug: "truco-uruguayo",
          name: "Truco Uruguayo",
          description: "Clásico uruguayo.",
          deck_type: "spanish40",
          status: "active",
          supported_player_min: 2,
          supported_player_max: 4,
          variants: [{ slug: "parejas", name: "Parejas", rules_version: "1.0" }],
        },
      ],
    };

    expect(gameCatalogSchema.parse(payload)).toEqual(payload);
  });

  test("acepta el detalle con reglamento vigente", () => {
    const payload = {
      slug: "conga",
      name: "Conga",
      description: "Juego uruguayo.",
      deck_type: "spanish40",
      status: "active",
      supported_player_min: 4,
      supported_player_max: 4,
      variants: [{ slug: "clasico", name: "Clásico", rules_version: "1.0" }],
      ruleset: {
        version: "1.0",
        name: "Conga v1.0",
        status: "draft",
        rules_document_path: "docs/14-reglamento-conga.md",
        activated_at: null,
      },
    };

    expect(gameDetailSchema.parse(payload)).toEqual(payload);
  });

  test("rechaza un estado de juego desconocido", () => {
    const payload = {
      slug: "conga",
      name: "Conga",
      description: "",
      deck_type: "spanish40",
      status: "published",
      supported_player_min: 4,
      supported_player_max: 4,
      variants: [],
      ruleset: null,
    };

    expect(() => gameDetailSchema.parse(payload)).toThrow();
  });
});
