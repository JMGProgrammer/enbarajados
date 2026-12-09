import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { authClient } from "../lib/auth-client";

const inputClass = "mt-1 w-full rounded-lg px-3 py-2 input-game";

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
      <h1 className="font-pixel text-sm leading-relaxed text-oro sm:text-lg">
        Crear cuenta
      </h1>

      {state.status === "pending" ? (
        <div className="panel-game mt-6 max-w-md space-y-3 rounded-lg p-6">
          <p role="status" className="text-marfil">
            ¡Casi! Te enviamos un correo a <strong>{state.email}</strong> para
            verificar tu cuenta.
          </p>
          <p className="text-sm text-marfil/70">
            Entrá al link del correo y entrás directo a tu perfil, donde elegís
            tu departamento. Revisá también la carpeta de spam.
          </p>
          <p className="text-sm text-marfil/70">
            ¿No te llegó?{" "}
            <Link to="/recuperar" className="text-oro hover:underline">
              Pedí un correo nuevo
            </Link>{" "}
            o{" "}
            <Link to="/ingresar" className="text-oro hover:underline">
              volvé a ingresar
            </Link>{" "}
            (al entrar sin verificar te reenviamos el correo).
          </p>
        </div>
      ) : (
        <p className="mt-3 text-marfil/80">Registrate con tu correo.</p>
      )}

      {state.status !== "pending" && (
        <form
          onSubmit={handleSubmit}
          className="panel-game mt-6 max-w-md space-y-4 rounded-lg p-6"
        >
          <label className="block text-sm font-medium text-marfil/80">
            Nombre
            <input
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputClass}
            />
          </label>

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
            <p role="alert" className="text-sm text-red-400">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-game w-full rounded bg-verde px-4 py-2.5 font-pixel text-[11px] text-marfil hover:bg-verde-oscuro disabled:opacity-50"
          >
            {submitting ? "Creando cuenta…" : "Crear cuenta"}
          </button>

          <p className="text-sm text-marfil/70">
            ¿Ya tenés cuenta?{" "}
            <Link to="/ingresar" className="text-oro hover:underline">
              Ingresá
            </Link>
          </p>
        </form>
      )}
    </main>
  );
}
