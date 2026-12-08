/**
 * Contrato común de los motores de juego (doc `09` §Motores).
 *
 * Los motores son puros: sin IO, sin reloj, sin red. El servidor los invoca
 * tras validar la intención del cliente y reparte los eventos resultantes.
 */

export type ValidationResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly code: string; readonly message: string };

export interface GameEngine<TConfig, TState, TAction, TEvent> {
  /** Estado inicial de la partida a partir de la configuración de la sala. */
  createInitialState(config: TConfig): TState;
  /** Reparte cartas y deja el estado listo para la primera acción. */
  deal(state: TState): TState;
  /** Valida una intención sin mutar el estado. Nunca confiar en el cliente. */
  validateAction(state: TState, playerId: string, action: TAction): ValidationResult;
  /** Aplica una acción ya validada. Debe ser idempotente ante reintentos. */
  applyAction(state: TState, playerId: string, action: TAction): TState;
  /** Identificador del jugador que debe actuar. */
  nextTurn(state: TState): string;
  /** Estado actual del tanteador / marcador. */
  calculateScore(state: TState): Readonly<Record<string, number>>;
  /** Indica si la partida terminó. */
  isMatchOver(state: TState): boolean;
  /** Eventos públicos y privados derivados de una transición. */
  produceEvents(previous: TState, next: TState): readonly TEvent[];
}

export type Direction = "clockwise" | "counterclockwise";

/**
 * Siguiente asiento en sentido antihorario (por defecto, según doc `13` §6)
 * o horario. Los asientos son índices 0..playerCount-1.
 */
export function nextSeat(
  current: number,
  playerCount: number,
  direction: Direction = "counterclockwise",
): number {
  if (
    !Number.isInteger(current) ||
    !Number.isInteger(playerCount) ||
    playerCount <= 0 ||
    current < 0 ||
    current >= playerCount
  ) {
    throw new Error("nextSeat requiere un asiento válido (0 <= current < playerCount)");
  }
  const step = direction === "clockwise" ? 1 : -1;
  return (((current + step) % playerCount) + playerCount) % playerCount;
}
