import { Link } from "react-router-dom";

/**
 * Home (I2+): la mesa pixelada como hero con un abanico de cartas del mazo
 * español, y acceso directo a los dos juegos del catálogo.
 */
export function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <h1 className="sr-only">ENBARAJADOS</h1>

      {/* Hero: mesa con el letrero y un abanico de cartas sobre el fieltro */}
      <section className="relative mt-6 overflow-hidden rounded-lg border-4 border-madera shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
        <img
          src="/mesa-background.png"
          alt="Mesa de juego de ENBARAJADOS"
          className="pixelated w-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[24%] flex justify-center"
        >
          <img
            src="/mazo-espanolas/back.png"
            alt=""
            className="w-16 -rotate-[18deg] drop-shadow-lg sm:w-24"
          />
          <img
            src="/mazo-espanolas/espadas-1.png"
            alt=""
            className="-ml-6 w-16 -rotate-[6deg] drop-shadow-lg sm:-ml-10 sm:w-24"
          />
          <img
            src="/mazo-espanolas/oros-1.png"
            alt=""
            className="-ml-6 w-16 rotate-[6deg] drop-shadow-lg sm:-ml-10 sm:w-24"
          />
          <img
            src="/mazo-espanolas/copas-12.png"
            alt=""
            className="-ml-6 w-16 rotate-[18deg] drop-shadow-lg sm:-ml-10 sm:w-24"
          />
        </div>
      </section>

      {/* Placa con el mensaje */}
      <section className="relative z-10 mx-auto -mt-6 max-w-xl rounded-lg border-2 border-madera bg-marfil px-6 py-5 text-center shadow-lg">
        <p className="text-2xl font-bold text-verde sm:text-3xl">
          Uruguay se reparte.
        </p>
        <p className="mt-2 leading-relaxed text-neutral-700">
          Truco uruguayo y Conga, jugados como corresponde. Elegí tu
          departamento, sentate a la mesa y juega con los de casa.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            to="/registro"
            className="rounded-md bg-verde px-5 py-3 font-semibold text-marfil shadow-sm hover:bg-verde-oscuro"
          >
            Crear cuenta
          </Link>
          <Link
            to="/catalogo"
            className="rounded-md border-2 border-verde px-5 py-3 font-semibold text-verde hover:bg-verde/10"
          >
            Ver el catálogo
          </Link>
        </div>
      </section>

      {/* Los dos juegos */}
      <section className="mt-12 grid gap-6 sm:grid-cols-2">
        <GameCard
          to="/catalogo/truco"
          title="Truco uruguayo"
          description="Envido, truco, falta y la voz que hace falta. El reglamento uruguayo, punto por punto."
          cards={["/mazo-espanolas/espadas-12.png", "/mazo-espanolas/oros-1.png"]}
        />
        <GameCard
          to="/catalogo/conga"
          title="Conga"
          description="La conga uruguaya con sus variantes: rápida, tradicional o la que se acuerde en la mesa."
          cards={["/mazo-espanolas/copas-1.png", "/mazo-espanolas/bastos-1.png"]}
        />
      </section>
    </main>
  );
}

function GameCard(props: {
  to: string;
  title: string;
  description: string;
  cards: string[];
}) {
  return (
    <Link
      to={props.to}
      className="group relative overflow-hidden rounded-lg border-2 border-madera bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div aria-hidden="true" className="absolute -right-2 -top-4 flex sm:-right-4 sm:-top-6">
        {props.cards.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`w-12 rounded drop-shadow sm:w-16 ${
              index === 0 ? "" : "-ml-8"
            } ${index === 0 ? "rotate-[-10deg]" : "rotate-[10deg]"}`}
          />
        ))}
      </div>
      <h2 className="text-xl font-bold text-verde">{props.title}</h2>
      <p className="mt-2 max-w-[70%] text-sm leading-relaxed text-neutral-600">
        {props.description}
      </p>
      <span className="mt-4 inline-block text-sm font-semibold text-verde group-hover:underline">
        Ver el juego →
      </span>
    </Link>
  );
}
