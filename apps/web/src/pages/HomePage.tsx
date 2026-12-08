import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-4xl font-bold text-verde">ENBARAJADOS</h1>
      <p className="mt-2 text-xl text-madera">Uruguay se reparte.</p>
      <p className="mt-6 leading-relaxed text-neutral-700">
        Plataforma uruguaya de Truco y Conga. Estamos en la iteración I3:
        modelo de datos y catálogo.
      </p>
      <Link
        to="/catalogo"
        className="mt-8 inline-block rounded-md bg-verde px-5 py-3 font-semibold text-marfil hover:bg-verde-oscuro"
      >
        Ver el catálogo
      </Link>
    </main>
  );
}
