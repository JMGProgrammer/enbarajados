import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { GameCatalog } from "@enbarajados/shared";
import { fetchGames } from "../lib/api";

type CatalogState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; catalog: GameCatalog };

export function CatalogPage() {
  const [state, setState] = useState<CatalogState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    fetchGames()
      .then((catalog) => {
        if (active) setState({ status: "ready", catalog });
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ status: "error", message: String(error) });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (state.status === "loading") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="status">Cargando catálogo…</p>
      </main>
    );
  }

  if (state.status === "error") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="alert">No se pudo cargar el catálogo: {state.message}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-verde">Catálogo</h1>
      <p className="mt-2 text-neutral-600">
        Juegos disponibles en la plataforma.
      </p>

      <ul className="mt-8 space-y-6">
        {state.catalog.games.map((game) => (
          <li
            key={game.slug}
            className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold">
              <Link
                to={`/catalogo/${game.slug}`}
                className="text-verde hover:underline"
              >
                {game.name}
              </Link>
            </h2>
            <p className="mt-2 text-neutral-700">{game.description}</p>
            <p className="mt-3 text-sm text-neutral-500">
              {game.supported_player_min}–{game.supported_player_max} jugadores
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {game.variants.map((variant) => (
                <li
                  key={variant.slug}
                  className="rounded-full bg-marfil px-3 py-1 text-sm text-madera"
                >
                  {variant.name} · reglas v{variant.rules_version}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  );
}
