import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass =
  "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900";

/** Ingreso (I2): email y contraseña. Google OAuth queda pendiente de credenciales. */
export function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
    });

    if (signInError !== null) {
      setSubmitting(false);
      if (signInError.code === "EMAIL_NOT_VERIFIED") {
        // sendOnSignIn: true ya reenvió el correo de verificación.
        setError(
          "Tu correo todavía no está verificado. Te enviamos otro correo con el link; revisá tu bandeja (y el spam).",
        );
        return;
      }
      setError(signInError.message ?? "No se pudo iniciar sesión");
      return;
    }

    navigate("/perfil");
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-verde">Ingresar</h1>
      <p className="mt-2 text-neutral-600">
        Entrá con tu correo y contraseña.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
      >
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

        <label className="block text-sm font-medium text-neutral-700">
          Contraseña
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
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
          {submitting ? "Ingresando…" : "Ingresar"}
        </button>

        <p className="text-sm text-neutral-600">
          <Link to="/recuperar" className="text-verde hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </p>

        <p className="text-sm text-neutral-600">
          ¿Todavía no tenés cuenta?{" "}
          <Link to="/registro" className="text-verde hover:underline">
            Creá una
          </Link>
        </p>
      </form>
    </main>
  );
}
