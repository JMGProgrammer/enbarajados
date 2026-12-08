import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { CatalogPage } from "./pages/CatalogPage";
import { GameDetailPage } from "./pages/GameDetailPage";
import { HomePage } from "./pages/HomePage";

/** Shell de la aplicación: navegación y rutas (I2 agregará auth y perfil). */
export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <header className="border-b border-neutral-200 bg-white">
          <nav className="mx-auto flex max-w-3xl items-center gap-6 px-4 py-4">
            <Link
              to="/"
              className="text-lg font-bold tracking-wide text-verde"
            >
              ENBARAJADOS
            </Link>
            <Link to="/catalogo" className="text-sm text-neutral-700 hover:text-verde">
              Catálogo
            </Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/catalogo/:slug" element={<GameDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
