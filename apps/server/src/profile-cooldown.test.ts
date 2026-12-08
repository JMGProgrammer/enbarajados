import { describe, expect, it } from "vitest";
import {
  DEPARTMENT_COOLDOWN_DAYS,
  departmentCooldownDaysLeft,
} from "./profile-cooldown.js";

const DAY_MS = 24 * 60 * 60 * 1000;
const NOW = new Date("2026-12-08T12:00:00.000Z");

describe("departmentCooldownDaysLeft (D5: 30 días)", () => {
  it("sin cambio previo no aplica cooldown", () => {
    expect(departmentCooldownDaysLeft(null, NOW)).toBeNull();
  });

  it("recién cambiado cuenta los 30 días completos", () => {
    const changedAt = new Date(NOW.getTime() - 5 * 60 * 1000); // hace 5 minutos
    expect(departmentCooldownDaysLeft(changedAt, NOW)).toBe(30);
  });

  it("a mitad del cooldown devuelve los días restantes redondeados hacia arriba", () => {
    const changedAt = new Date(NOW.getTime() - 10 * DAY_MS - 12 * 60 * 60 * 1000);
    expect(departmentCooldownDaysLeft(changedAt, NOW)).toBe(20);
  });

  it("con 1 día y una hora restantes redondea a 2", () => {
    const changedAt = new Date(NOW.getTime() - (30 * DAY_MS - DAY_MS - 60 * 60 * 1000));
    expect(departmentCooldownDaysLeft(changedAt, NOW)).toBe(2);
  });

  it("al cumplir 30 días exactos el cooldown termina", () => {
    const changedAt = new Date(NOW.getTime() - DEPARTMENT_COOLDOWN_DAYS * DAY_MS);
    expect(departmentCooldownDaysLeft(changedAt, NOW)).toBeNull();
  });

  it("pasados los 30 días el cooldown termina", () => {
    const changedAt = new Date(NOW.getTime() - 31 * DAY_MS);
    expect(departmentCooldownDaysLeft(changedAt, NOW)).toBeNull();
  });
});
