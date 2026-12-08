/**
 * Reglas de cooldown para el cambio de departamento (D5: una vez cada 30 días,
 * espera confirmada en el doc 12). Módulo puro: sin Prisma ni HTTP, para poder
 * testear con fechas fijas.
 */
export const DEPARTMENT_COOLDOWN_DAYS = 30;
export const DEPARTMENT_COOLDOWN_MS = DEPARTMENT_COOLDOWN_DAYS * 24 * 60 * 60 * 1000;

/**
 * Días restantes de cooldown desde `changedAt` hasta `now`.
 *
 * - `null` → sin cooldown activo (nunca cambió, o ya pasaron los 30 días).
 * - `> 0` → días calendario completos que faltan (redondeo hacia arriba).
 */
export function departmentCooldownDaysLeft(
  changedAt: Date | null,
  now: Date = new Date(),
): number | null {
  if (changedAt === null) {
    return null;
  }

  const elapsed = now.getTime() - changedAt.getTime();
  const remaining = DEPARTMENT_COOLDOWN_MS - elapsed;

  if (remaining <= 0) {
    return null;
  }

  return Math.ceil(remaining / (24 * 60 * 60 * 1000));
}
