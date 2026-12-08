import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth-client";
import { saveProfile } from "../lib/profile";
import { DepartmentSelect } from "../components/DepartmentSelect";

const inputClass =
  "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-neutral-900";

/** Registro (I2): cuenta con email y contraseña + primer departamento (doc 03). */
export function SignUpPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const { error: signUpError } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    if (signUpError !== null) {
      setSubmitting(false);
      setError(signUpError.message ?? "No se pudo crear la cuenta");
      return;
    }

    const saved = await saveProfile(department);
    if (saved.status !== "ok") {
      setSubmitting(false);
      setError(saved.message);
      return;
    }

    navigate("/perfil");
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-verde">Crear cuenta</h1>
      <p className="mt-2 text-neutral-600">
        Registrate y elegí tu departamento.
      </p>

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

        <DepartmentSelect value={department} onChange={setDepartment} disabled={submitting} />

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
          {submitting ? "Creando cuenta…" : "Crear cuenta"}
        </button>

        <p className="text-sm text-neutral-600">
          ¿Ya tenés cuenta?{" "}
          <Link to="/ingresar" className="text-verde hover:underline">
            Ingresá
          </Link>
        </p>
      </form>
    </main>
  );
}
