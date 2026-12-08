import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { CatalogPage } from "./pages/CatalogPage";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const CATALOG = {
  games: [
    {
      slug: "truco-uruguayo",
      name: "Truco Uruguayo",
      description: "Clásico uruguayo.",
      deck_type: "spanish40",
      status: "active",
      supported_player_min: 2,
      supported_player_max: 4,
      variants: [{ slug: "parejas", name: "Parejas", rules_version: "1.0" }],
    },
    {
      slug: "conga",
      name: "Conga",
      description: "Juego uruguayo.",
      deck_type: "spanish40",
      status: "active",
      supported_player_min: 4,
      supported_player_max: 4,
      variants: [{ slug: "clasico", name: "Clásico", rules_version: "1.0" }],
    },
  ],
};

test("lista los juegos que devuelve el servidor", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => CATALOG,
    }),
  );

  render(
    <MemoryRouter>
      <CatalogPage />
    </MemoryRouter>,
  );

  expect(await screen.findByRole("link", { name: "Truco Uruguayo" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Conga" })).toBeTruthy();
  expect(fetch).toHaveBeenCalledWith("/api/games");
});

test("rechaza un contrato inesperado del servidor", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ games: [{ slug: "x" }] }),
    }),
  );

  render(
    <MemoryRouter>
      <CatalogPage />
    </MemoryRouter>,
  );

  expect(await screen.findByRole("alert")).toBeTruthy();
});
