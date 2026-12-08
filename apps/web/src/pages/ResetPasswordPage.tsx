import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass =
  "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900";

type ResetState =
  | { status: "form" }
  | { status: "ok" }
  | { status: "error"; message: string };

/** Nueva contraseña a partir del token del correo de recuperación (1 hora). */
export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<ResetState>(
    token === null || token === ""
      ? { status: "error", message: "El link no trae token de recuperación." }
      : { status: "form" },
  );
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (token === null) {
      return;
    }
    setSubmitting(true);

    const { error } = await authClient.resetPassword({
      token,
      newPassword: password,
    });

    setSubmitting(false);
    if (error !== null) {
      setState({
        status: "error",
        message: error.message ?? "No se pudo cambiar la contraseña",
      });
      return;
    }
    setState({ status: "ok" });
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-verde">Elegir contraseña nueva</h1>

      {state.status === "ok" && (
        <div className="mt-4 space-y-3">
          <p role="status" className="text-neutral-900">
            Contraseña actualizada. Ya podés ingresar.
          </p>
          <Link
            to="/ingresar"
            className="inline-block rounded-lg bg-verde px-4 py-2 font-semibold text-white"
          >
            Ingresar
          </Link>
        </div>
      )}

      {state.status === "error" && (
        <div className="mt-4 space-y-3">
          <p role="alert" className="text-red-700">
            {state.message}
          </p>
          <p className="text-sm text-neutral-600">
            Pedí un link nuevo en{" "}
            <Link to="/recuperar" className="text-verde hover:underline">
              Recuperar contraseña
            </Link>
            .
          </p>
        </div>
      )}

      {state.status === "form" && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
        >
          <label className="block text-sm font-medium text-neutral-700">
            Contraseña nueva (mínimo 8 caracteres)
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-verde px-4 py-2 font-semibold text-white disabled:opacity-50"
          >
            {submitting ? "Guardando…" : "Guardar contraseña"}
          </button>
        </form>
      )}
    </main>
  );
}
