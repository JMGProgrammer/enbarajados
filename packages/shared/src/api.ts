import { z } from "zod";

/**
 * Contrato REST compartido (doc 16 §1): claves en snake_case, identificadores
 * UUID y timestamps ISO 8601. Un solo esquema valida la respuesta del servidor
 * y da el tipo al cliente (ADR-004).
 */

// ---------------------------------------------------------------- Errores

export const API_ERROR_CODES = [
  "validation_error",
  "unauthorized",
  "forbidden",
  "not_found",
  "conflict",
  "rate_limited",
  "server_error",
] as const;

export const apiErrorSchema = z.object({
  error: z.object({
    code: z.enum(API_ERROR_CODES),
    message: z.string(),
    details: z.record(z.string(), z.unknown()).optional(),
  }),
});

export type ApiError = z.infer<typeof apiErrorSchema>;

// ---------------------------------------------------------------- Departamentos

export const departmentSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
});

export type Department = z.infer<typeof departmentSchema>;

export const departmentListSchema = z.object({
  departments: z.array(departmentSchema),
});

export type DepartmentList = z.infer<typeof departmentListSchema>;

// ---------------------------------------------------------------- Catálogo

export const gameStatusSchema = z.enum(["draft", "active", "disabled"]);
export const rulesetStatusSchema = z.enum([
  "draft",
  "beta",
  "active",
  "deprecated",
]);

export const gameVariantSchema = z.object({
  slug: z.string(),
  name: z.string(),
  rules_version: z.string(),
});

export type GameVariant = z.infer<typeof gameVariantSchema>;

export const gameSummarySchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  deck_type: z.string(),
  status: gameStatusSchema,
  supported_player_min: z.number().int(),
  supported_player_max: z.number().int(),
  variants: z.array(gameVariantSchema),
});

export type GameSummary = z.infer<typeof gameSummarySchema>;

export const gameCatalogSchema = z.object({
  games: z.array(gameSummarySchema),
});

export type GameCatalog = z.infer<typeof gameCatalogSchema>;

/** Reglamento vigente de un juego (GameRuleset, doc 10). */
export const rulesetSchema = z.object({
  version: z.string(),
  name: z.string(),
  status: rulesetStatusSchema,
  rules_document_path: z.string(),
  activated_at: z.string().nullable(),
});

export type Ruleset = z.infer<typeof rulesetSchema>;

export const gameDetailSchema = gameSummarySchema.extend({
  ruleset: rulesetSchema.nullable(),
});

export type GameDetail = z.infer<typeof gameDetailSchema>;

// ---------------------------------------------------------------- Perfil

/** Perfil de usuario (Profile, doc 10) con su departamento. */
export const profileSchema = z.object({
  user_id: z.string(),
  display_name: z.string(),
  username: z.string().nullable(),
  department_id: z.string(),
  department_slug: z.string(),
  department_changed_at: z.string().nullable(),
});

export type Profile = z.infer<typeof profileSchema>;

/** Creación o cambio de departamento del perfil (doc 03, D5: cada 30 días). */
export const profileRequestSchema = z.object({
  department_slug: z.string().min(1),
});

export type ProfileRequest = z.infer<typeof profileRequestSchema>;
