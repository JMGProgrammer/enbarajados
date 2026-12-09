import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass = "mt-1 w-full rounded-lg px-3 py-2 input-game";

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
      <h1 className="font-pixel text-sm leading-relaxed text-oro sm:text-lg">
        Elegir contraseña nueva
      </h1>

      {state.status === "ok" && (
        <div className="panel-game mt-6 max-w-md space-y-4 rounded-lg p-6">
          <p role="status" className="text-marfil">
            Contraseña actualizada. Ya podés ingresar.
          </p>
          <Link
            to="/ingresar"
            className="btn-game inline-block rounded bg-verde px-4 py-2.5 font-pixel text-[11px] text-marfil hover:bg-verde-oscuro"
          >
            Ingresar
          </Link>
        </div>
      )}

      {state.status === "error" && (
        <div className="mt-6 max-w-md space-y-3">
          <p role="alert" className="text-red-400">
            {state.message}
          </p>
          <p className="text-sm text-marfil/80">
            Pedí un link nuevo en{" "}
            <Link to="/recuperar" className="text-oro hover:underline">
              Recuperar contraseña
            </Link>
            .
          </p>
        </div>
      )}

      {state.status === "form" && (
        <form
          onSubmit={handleSubmit}
          className="panel-game mt-6 max-w-md space-y-4 rounded-lg p-6"
        >
          <label className="block text-sm font-medium text-marfil/80">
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
            className="btn-game w-full rounded bg-verde px-4 py-2.5 font-pixel text-[11px] text-marfil hover:bg-verde-oscuro disabled:opacity-50"
          >
            {submitting ? "Guardando…" : "Guardar contraseña"}
          </button>
        </form>
      )}
    </main>
  );
}
