import { afterEach, expect, test } from "vitest";
import { buildApp } from "./app";

const app = buildApp();

afterEach(async () => {
  await app.close();
});

test("GET /health responde 200 con estado ok", async () => {
  const response = await app.inject({ method: "GET", url: "/health" });

  expect(response.statusCode).toBe(200);
  expect(response.json()).toEqual({ status: "ok" });
});
