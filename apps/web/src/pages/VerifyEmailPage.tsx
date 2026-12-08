import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { authClient } from "../lib/auth-client";

type VerifyState =
  | { status: "loading" }
  | { status: "ok" }
  | { status: "error"; message: string };

/**
 * Verificación de correo (D3 resuelto): la llegada desde el correo trae un
 * `token` que se canjea contra better-auth. Con `autoSignInAfterVerification`
 * la sesión queda creada y el usuario entra directo a su perfil.
 */
export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [state, setState] = useState<VerifyState>({ status: "loading" });

  useEffect(() => {
    if (token === null || token === "") {
      setState({ status: "error", message: "El link no trae token de verificación." });
      return;
    }

    let active = true;

    authClient
      .verifyEmail({ query: { token } })
      .then(({ error }) => {
        if (!active) {
          return;
        }
        if (error !== null) {
          setState({
            status: "error",
            message: error.message ?? "No se pudo verificar el correo",
          });
          return;
        }
        setState({ status: "ok" });
      })
      .catch((cause: unknown) => {
        if (active) {
          setState({ status: "error", message: String(cause) });
        }
      });

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-verde">Verificar correo</h1>

      {state.status === "loading" && (
        <p role="status" className="mt-4 text-neutral-600">
          Verificando…
        </p>
      )}

      {state.status === "ok" && (
        <div className="mt-4 space-y-3">
          <p role="status" className="text-neutral-900">
            ¡Correo verificado! Tu cuenta ya está activa.
          </p>
          <Link
            to="/perfil"
            className="inline-block rounded-lg bg-verde px-4 py-2 font-semibold text-white"
          >
            Ir a mi perfil
          </Link>
        </div>
      )}

      {state.status === "error" && (
        <div className="mt-4 space-y-3">
          <p role="alert" className="text-red-700">
            {state.message}
          </p>
          <p className="text-sm text-neutral-600">
            Pedí un correo nuevo desde{" "}
            <Link to="/ingresar" className="text-verde hover:underline">
              Ingresar
            </Link>{" "}
            o creá la cuenta de nuevo en{" "}
            <Link to="/registro" className="text-verde hover:underline">
              Crear cuenta
            </Link>
            .
          </p>
        </div>
      )}
    </main>
  );
}
