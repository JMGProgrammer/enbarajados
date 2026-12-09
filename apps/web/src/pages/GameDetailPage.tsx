import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { GameDetail } from "@enbarajados/shared";
import { fetchGame } from "../lib/api";

/** Los docs viajan en el repo; el link apunta a GitHub para que el usuario pueda leerlos. */
const REPO_BLOB_BASE =
  "https://github.com/JMGProgrammer/enbarajados/blob/main/";

type DetailState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; game: GameDetail };

export function GameDetailPage() {
  const { slug = "" } = useParams();
  const [state, setState] = useState<DetailState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    fetchGame(slug)
      .then((game) => {
        if (active) setState({ status: "ready", game });
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ status: "error", message: String(error) });
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (state.status === "loading") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="status">Cargando juego…</p>
      </main>
    );
  }

  if (state.status === "error") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="alert">No se pudo cargar el juego: {state.message}</p>
        <Link to="/catalogo" className="mt-4 inline-block text-oro underline">
          Volver al catálogo
        </Link>
      </main>
    );
  }

  const { game } = state;

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/catalogo" className="text-sm text-oro underline">
        ← Catálogo
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-oro">{game.name}</h1>
      <p className="mt-3 leading-relaxed text-marfil/85">
        {game.description}
      </p>

      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <dt className="text-sm text-neutral-500">Jugadores</dt>
          <dd className="mt-1 font-semibold text-neutral-900">
            {game.supported_player_min} a {game.supported_player_max}
          </dd>
        </div>
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <dt className="text-sm text-neutral-500">Baraja</dt>
          <dd className="mt-1 font-semibold text-neutral-900">
            Española de 40 cartas
          </dd>
        </div>
      </dl>

      <h2 className="mt-8 text-xl font-semibold text-marfil">Variantes</h2>
      <ul className="mt-3 space-y-2">
        {game.variants.map((variant) => (
          <li
            key={variant.slug}
            className="rounded-md border border-neutral-200 bg-white px-4 py-3"
          >
            <span className="font-medium text-neutral-900">
              {variant.name}
            </span>
            <span className="ml-2 text-sm text-neutral-500">
              reglas v{variant.rules_version}
            </span>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-marfil">
        Reglamento vigente
      </h2>
      {game.ruleset === null ? (
        <p className="mt-3 text-marfil/80">
          Este juego todavía no tiene reglamento publicado.
        </p>
      ) : (
        <div className="mt-3 rounded-md border border-neutral-200 bg-white px-4 py-3">
          <p className="font-medium text-neutral-900">
            {game.ruleset.name}{" "}
            <span className="text-sm text-neutral-500">
              (v{game.ruleset.version} · {game.ruleset.status})
            </span>
          </p>
          <a
            href={`${REPO_BLOB_BASE}${game.ruleset.rules_document_path}`}
            target="_blank"
            rel="noreferrer"
            className="mt-1 block break-all text-sm text-verde underline"
          >
            {game.ruleset.rules_document_path}
          </a>
        </div>
      )}
    </main>
  );
}
