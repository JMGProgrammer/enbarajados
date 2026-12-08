import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { App } from "./App";

afterEach(cleanup);

test("renderiza el nombre del producto", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("ENBARAJADOS");
});
