import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { CatalogPage } from "./pages/CatalogPage";
import { GameDetailPage } from "./pages/GameDetailPage";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";
import { RecoverPasswordPage } from "./pages/RecoverPasswordPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";
import { VerifyEmailPage } from "./pages/VerifyEmailPage";
import { authClient } from "./lib/auth-client";

/** Shell de la aplicación: navegación con sesión y rutas (I2). */
export function App() {
  const { data: session } = authClient.useSession();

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
            {session !== null && session !== undefined ? (
              <Link to="/perfil" className="text-sm text-neutral-700 hover:text-verde">
                Perfil
              </Link>
            ) : (
              <>
                <Link to="/ingresar" className="text-sm text-neutral-700 hover:text-verde">
                  Ingresar
                </Link>
                <Link to="/registro" className="text-sm text-neutral-700 hover:text-verde">
                  Crear cuenta
                </Link>
              </>
            )}
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogo" element={<CatalogPage />} />
          <Route path="/catalogo/:slug" element={<GameDetailPage />} />
          <Route path="/registro" element={<SignUpPage />} />
          <Route path="/ingresar" element={<SignInPage />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="/verificar-email" element={<VerifyEmailPage />} />
          <Route path="/recuperar" element={<RecoverPasswordPage />} />
          <Route path="/restablecer" element={<ResetPasswordPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
