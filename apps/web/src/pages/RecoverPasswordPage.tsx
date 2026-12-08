import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass =
  "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900";

/**
 * Solicitud de recuperación de contraseña: pide el correo y better-auth envía
 * el link (Resend en prod, consola en dev). La respuesta es siempre la misma
 * para no revelar qué correos existen.
 */
export function RecoverPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const { error: requestError } = await authClient.requestPasswordReset({
      email,
    });

    setSubmitting(false);
    if (requestError !== null) {
      setError(requestError.message ?? "No se pudo pedir la recuperación");
      return;
    }
    setSent(true);
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-verde">Recuperar contraseña</h1>

      {sent ? (
        <div className="mt-4 space-y-3">
          <p role="status" className="text-neutral-900">
            Si existe una cuenta con <strong>{email}</strong>, te enviamos un
            link para elegir una contraseña nueva (válido por 1 hora).
          </p>
          <p className="text-sm text-neutral-600">
            Revisá también la carpeta de spam.{" "}
            <Link to="/ingresar" className="text-verde hover:underline">
              Volver a ingresar
            </Link>
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
        >
          <p className="text-sm text-neutral-600">
            Poné tu correo y te mandamos un link para crear una contraseña
            nueva.
          </p>

          <label className="block text-sm font-medium text-neutral-700">
            Correo
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </label>

          {error !== null && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-verde px-4 py-2 font-semibold text-white disabled:opacity-50"
          >
            {submitting ? "Enviando…" : "Enviar link"}
          </button>

          <p className="text-sm text-neutral-600">
            <Link to="/ingresar" className="text-verde hover:underline">
              Volver a ingresar
            </Link>
          </p>
        </form>
      )}
    </main>
  );
}
