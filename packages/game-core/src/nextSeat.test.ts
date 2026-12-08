import { expect, test } from "vitest";
import { nextSeat } from "./index";

test("el sentido antihorario avanza de forma cíclica", () => {
  expect(nextSeat(0, 4)).toBe(3);
  expect(nextSeat(3, 4)).toBe(2);
  expect(nextSeat(0, 2)).toBe(1);
});

test("el sentido horario es el inverso", () => {
  expect(nextSeat(0, 4, "clockwise")).toBe(1);
  expect(nextSeat(3, 4, "clockwise")).toBe(0);
});

test("rechaza parámetros inválidos", () => {
  expect(() => nextSeat(0, 0)).toThrow();
  expect(() => nextSeat(-1, 4)).toThrow();
  expect(() => nextSeat(0.5, 4)).toThrow();
});
