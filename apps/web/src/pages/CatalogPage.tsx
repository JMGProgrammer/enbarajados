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
        <p role="status" className="font-pixel text-xs text-marfil/80">
          Cargando catálogo…
        </p>
      </main>
    );
  }

  if (state.status === "error") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="alert" className="text-red-400">
          No se pudo cargar el catálogo: {state.message}
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-pixel text-sm leading-relaxed text-oro sm:text-lg">
        Catálogo
      </h1>
      <p className="mt-3 text-marfil/80">
        Juegos disponibles en la plataforma.
      </p>

      <ul className="mt-8 space-y-6">
        {state.catalog.games.map((game) => (
          <li
            key={game.slug}
            className="panel-game rounded-lg p-6 transition hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <h2 className="font-pixel text-base leading-relaxed sm:text-lg">
              <Link
                to={`/catalogo/${game.slug}`}
                className="text-oro hover:text-marfil"
              >
                {game.name}
              </Link>
            </h2>
            <p className="mt-3 text-marfil/85">{game.description}</p>
            <p className="mt-3 text-sm text-marfil/55">
              {game.supported_player_min}–{game.supported_player_max} jugadores
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {game.variants.map((variant) => (
                <li key={variant.slug} className="badge-game">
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
