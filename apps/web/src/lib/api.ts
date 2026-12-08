import {
  departmentListSchema,
  gameCatalogSchema,
  gameDetailSchema,
  type DepartmentList,
  type GameCatalog,
  type GameDetail,
} from "@enbarajados/shared";

/**
 * Cliente REST del shell. Cada respuesta se valida con el esquema Zod
 * compartido (ADR-004): si el servidor cambia el contrato, falla acá y no
 * a mitad de un render.
 */
async function getJson<T>(url: string, parse: (data: unknown) => T): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`GET ${url} respondió ${response.status}`);
  }

  return parse(await response.json());
}

export function fetchDepartments(): Promise<DepartmentList> {
  return getJson("/api/departments", (data) => departmentListSchema.parse(data));
}

export function fetchGames(): Promise<GameCatalog> {
  return getJson("/api/games", (data) => gameCatalogSchema.parse(data));
}

export function fetchGame(slug: string): Promise<GameDetail> {
  return getJson(`/api/games/${encodeURIComponent(slug)}`, (data) =>
    gameDetailSchema.parse(data),
  );
}
