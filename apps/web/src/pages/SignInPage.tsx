import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass = "mt-1 w-full rounded-lg px-3 py-2 input-game";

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
      <h1 className="font-pixel text-sm leading-relaxed text-oro sm:text-lg">
        Ingresar
      </h1>
      <p className="mt-3 text-marfil/80">
        Entrá con tu correo y contraseña.
      </p>

      <form
        onSubmit={handleSubmit}
        className="panel-game mt-6 max-w-md space-y-4 rounded-lg p-6"
      >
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

        <label className="block text-sm font-medium text-marfil/80">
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
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-game w-full rounded bg-verde px-4 py-2.5 font-pixel text-[11px] text-marfil hover:bg-verde-oscuro disabled:opacity-50"
        >
          {submitting ? "Ingresando…" : "Ingresar"}
        </button>

        <p className="text-sm text-marfil/70">
          <Link to="/recuperar" className="text-oro hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </p>

        <p className="text-sm text-marfil/70">
          ¿Todavía no tenés cuenta?{" "}
          <Link to="/registro" className="text-oro hover:underline">
            Creá una
          </Link>
        </p>
      </form>
    </main>
  );
}
