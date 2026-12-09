import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass = "mt-1 w-full rounded-lg px-3 py-2 input-game";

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
      <h1 className="font-pixel text-sm leading-relaxed text-oro sm:text-lg">
        Recuperar contraseña
      </h1>

      {sent ? (
        <div className="panel-game mt-6 max-w-md space-y-3 rounded-lg p-6">
          <p role="status" className="text-marfil">
            Si existe una cuenta con <strong>{email}</strong>, te enviamos un
            link para elegir una contraseña nueva (válido por 1 hora).
          </p>
          <p className="text-sm text-marfil/70">
            Revisá también la carpeta de spam.{" "}
            <Link to="/ingresar" className="text-oro hover:underline">
              Volver a ingresar
            </Link>
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="panel-game mt-6 max-w-md space-y-4 rounded-lg p-6"
        >
          <p className="text-sm text-marfil/70">
            Poné tu correo y te mandamos un link para crear una contraseña
            nueva.
          </p>

          <label className="block text-sm font-medium text-marfil/80">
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
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-game w-full rounded bg-verde px-4 py-2.5 font-pixel text-[11px] text-marfil hover:bg-verde-oscuro disabled:opacity-50"
          >
            {submitting ? "Enviando…" : "Enviar link"}
          </button>

          <p className="text-sm text-marfil/70">
            <Link to="/ingresar" className="text-oro hover:underline">
              Volver a ingresar
            </Link>
          </p>
        </form>
      )}
    </main>
  );
}
