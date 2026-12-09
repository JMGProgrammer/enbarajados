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
        <header className="border-b-4 border-[#07130c] bg-[#0a1f13]/95 shadow-[0_4px_0_rgba(0,0,0,0.4)]">
          {/* Sin logo: links de navegación centrados y cuenta a la derecha. */}
          <nav className="mx-auto grid max-w-4xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3 sm:gap-4">
            <div className="flex justify-start">
              <Link
                to="/"
                className="hidden whitespace-nowrap font-pixel text-[11px] text-oro hover:text-marfil sm:inline sm:text-xs"
              >
                ENBARAJADOS
              </Link>
            </div>
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              <Link
                to="/catalogo"
                className="whitespace-nowrap text-sm font-semibold text-marfil/85 hover:text-oro"
              >
                Catálogo
              </Link>
              {session !== null && session !== undefined ? (
                <Link
                  to="/perfil"
                  className="whitespace-nowrap text-sm font-semibold text-marfil/85 hover:text-oro"
                >
                  Perfil
                </Link>
              ) : (
                <Link
                  to="/ingresar"
                  className="whitespace-nowrap text-sm font-semibold text-marfil/85 hover:text-oro"
                >
                  Ingresar
                </Link>
              )}
            </div>
            <div className="flex justify-end">
              {session === null || session === undefined ? (
                <Link
                  to="/registro"
                  className="btn-game whitespace-nowrap rounded bg-verde px-2.5 py-1.5 text-[13px] font-bold text-marfil hover:bg-verde-oscuro sm:px-3 sm:text-sm"
                >
                  Crear cuenta
                </Link>
              ) : null}
            </div>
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
