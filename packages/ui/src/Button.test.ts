import { expect, test } from "vitest";
import { Button } from "./Button";

test("exporta un componente Button", () => {
  expect(typeof Button).toBe("function");
});
