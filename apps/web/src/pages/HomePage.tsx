import { Link } from "react-router-dom";

/**
 * Home (lobby de juego): título pixel, abanico de cartas sobre el fieltro y
 * acceso directo a los dos juegos. No es una web de información: es la puerta
 * a la mesa.
 */
export function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-20">
      {/* Título: el PNG trae ~24% de padding transparente arriba/abajo;
          el contenedor recorta esa franja para que no empuje el contenido. */}
      <section className="pt-14 text-center sm:pt-24">
        <h1 className="sr-only">ENBARAJADOS</h1>
        <div className="mx-auto aspect-[2048/1067] w-80 overflow-hidden sm:w-[560px]">
          <img
            src="/logo/enbarajados-logo-primary.png"
            alt=""
            className="pixelated -mt-[23.97%] w-full max-w-none"
          />
        </div>
        <p className="mt-4 font-pixel text-[11px] leading-relaxed text-marfil/90 sm:text-sm">
          URUGUAY SE REPARTE
        </p>
      </section>

      {/* Abanico de cartas sobre el fieltro */}
      <section
        aria-hidden="true"
        className="mt-10 flex items-end justify-center"
      >
        <img
          src="/mazo-espanolas/back.png"
          alt=""
          className="w-20 -rotate-[22deg] drop-shadow-[0_10px_14px_rgba(0,0,0,0.5)] sm:w-28"
        />
        <img
          src="/mazo-espanolas/bastos-1.png"
          alt=""
          className="-ml-8 w-20 -rotate-[10deg] drop-shadow-[0_10px_14px_rgba(0,0,0,0.5)] sm:-ml-12 sm:w-28"
        />
        <img
          src="/mazo-espanolas/oros-1.png"
          alt=""
          className="-ml-8 w-20 rotate-0 drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)] sm:-ml-12 sm:w-28"
        />
        <img
          src="/mazo-espanolas/copas-1.png"
          alt=""
          className="-ml-8 w-20 rotate-[10deg] drop-shadow-[0_10px_14px_rgba(0,0,0,0.5)] sm:-ml-12 sm:w-28"
        />
        <img
          src="/mazo-espanolas/espadas-1.png"
          alt=""
          className="-ml-8 w-20 rotate-[22deg] drop-shadow-[0_10px_14px_rgba(0,0,0,0.5)] sm:-ml-12 sm:w-28"
        />
      </section>

      {/* Acciones */}
      <section className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Link
          to="/registro"
          className="btn-game w-full max-w-xs rounded bg-verde px-8 py-4 text-center font-pixel text-sm text-marfil hover:bg-verde-oscuro sm:w-auto"
        >
          CREAR CUENTA
        </Link>
        <Link
          to="/catalogo"
          className="btn-game w-full max-w-xs rounded bg-madera px-8 py-4 text-center font-pixel text-sm text-marfil hover:brightness-110 sm:w-auto"
        >
          VER JUEGOS
        </Link>
      </section>

      {/* Selección de juego: dos mesas */}
      <section className="mt-14 grid gap-6 sm:grid-cols-2">
        <GameTable
          to="/catalogo/truco-uruguayo"
          title="TRUCO"
          subtitle="URUGUAYO"
          description="Envido, truco, falta y la voz. El reglamento uruguayo, punto por punto."
          cards={["/mazo-espanolas/espadas-12.png", "/mazo-espanolas/oros-1.png"]}
        />
        <GameTable
          to="/catalogo/conga"
          title="CONGA"
          subtitle="LA URUGUAYA"
          description="Rápida, tradicional o la que se acuerde en la mesa. Cada uno juega la suya."
          cards={["/mazo-espanolas/copas-12.png", "/mazo-espanolas/bastos-1.png"]}
        />
      </section>

      {/* Estado del proyecto */}
      <p className="mt-12 text-center font-pixel text-[9px] leading-loose text-marfil/50">
        BETA · I3 MODELO DE DATOS Y CATÁLOGO
      </p>
    </main>
  );
}

function GameTable(props: {
  to: string;
  title: string;
  subtitle: string;
  description: string;
  cards: string[];
}) {
  return (
    <Link
      to={props.to}
      className="group relative overflow-hidden rounded-lg border-4 border-[#07130c] bg-panel/95 p-6 shadow-[6px_6px_0_rgba(0,0,0,0.5)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgba(0,0,0,0.55)]"
    >
      {/* Cartas del juego, saliendo de la esquina */}
      <div
        aria-hidden="true"
        className="absolute -right-5 -top-7 flex rotate-[14deg]"
      >
        {props.cards.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`w-16 rounded-sm drop-shadow-lg sm:w-20 ${
              index === 0 ? "" : "-ml-10"
            }`}
          />
        ))}
      </div>

      <p className="font-pixel text-lg text-oro sm:text-xl">{props.title}</p>
      <p className="mt-2 font-pixel text-[9px] text-marfil/70">
        {props.subtitle}
      </p>
      <p className="mt-4 max-w-[70%] text-sm leading-relaxed text-marfil/85">
        {props.description}
      </p>
      <span className="mt-5 inline-block font-pixel text-[10px] text-oro group-hover:text-marfil">
        JUGAR →
      </span>
    </Link>
  );
}
