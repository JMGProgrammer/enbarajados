import { expect, test } from "vitest";
import { DEPARTMENTS, departmentName } from "./departments";

test("contiene los 19 departamentos", () => {
  expect(DEPARTMENTS).toHaveLength(19);
});

test("los slugs son únicos", () => {
  const slugs = DEPARTMENTS.map((department) => department.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
});

test("departmentName resuelve un departamento conocido", () => {
  expect(departmentName("montevideo")).toBe("Montevideo");
  expect(departmentName("no-existe")).toBeUndefined();
});
