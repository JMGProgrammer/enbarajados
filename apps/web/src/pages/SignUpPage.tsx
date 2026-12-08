import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass =
  "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900";

type SignUpState =
  | { status: "form" }
  | { status: "pending"; email: string }
  | { status: "error"; message: string };

/**
 * Registro (I2): cuenta con email y contraseña.
 *
 * Con la verificación de correo obligatoria (D3) better-auth no crea sesión al
 * registrarse, así que acá solo se pide el correo y el departamento se elige
 * en el perfil después de verificar.
 */
export function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<SignUpState>({ status: "form" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setState({ status: "form" });
    setSubmitting(true);

    const { error: signUpError } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    setSubmitting(false);
    if (signUpError !== null) {
      setState({
        status: "error",
        message: signUpError.message ?? "No se pudo crear la cuenta",
      });
      return;
    }

    setState({ status: "pending", email });
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-verde">Crear cuenta</h1>

      {state.status === "pending" ? (
        <div className="mt-4 max-w-md space-y-3 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <p role="status" className="text-neutral-900">
            ¡Casi! Te enviamos un correo a <strong>{state.email}</strong> para
            verificar tu cuenta.
          </p>
          <p className="text-sm text-neutral-600">
            Entrá al link del correo y entrás directo a tu perfil, donde elegís
            tu departamento. Revisá también la carpeta de spam.
          </p>
          <p className="text-sm text-neutral-600">
            ¿No te llegó?{" "}
            <Link to="/recuperar" className="text-verde hover:underline">
              Pedí un correo nuevo
            </Link>{" "}
            o{" "}
            <Link to="/ingresar" className="text-verde hover:underline">
              volvé a ingresar
            </Link>{" "}
            (al entrar sin verificar te reenviamos el correo).
          </p>
        </div>
      ) : (
        <p className="mt-2 text-neutral-600">Registrate con tu correo.</p>
      )}

      {state.status !== "pending" && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 max-w-md space-y-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
        >
          <label className="block text-sm font-medium text-neutral-700">
            Nombre
            <input
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputClass}
            />
          </label>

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
            Contraseña (mínimo 8 caracteres)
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

          {state.status === "error" && (
            <p role="alert" className="text-sm text-red-700">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-verde px-4 py-2 font-semibold text-white disabled:opacity-50"
          >
            {submitting ? "Creando cuenta…" : "Crear cuenta"}
          </button>

          <p className="text-sm text-neutral-600">
            ¿Ya tenés cuenta?{" "}
            <Link to="/ingresar" className="text-verde hover:underline">
              Ingresá
            </Link>
          </p>
        </form>
      )}
    </main>
  );
}
