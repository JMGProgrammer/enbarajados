import { useEffect, useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { departmentName, type Profile } from "@enbarajados/shared";
import { authClient } from "../lib/auth-client";
import { fetchProfile, saveProfile } from "../lib/profile";
import { DepartmentSelect } from "../components/DepartmentSelect";

type ProfileState =
  | { status: "loading" }
  | { status: "no-profile" }
  | { status: "ready"; profile: Profile }
  | { status: "error"; message: string };

/**
 * Perfil (I2): sesión persistida por cookie, datos del perfil y cambio de
 * departamento con cooldown server-side (D5: 30 días).
 */
export function ProfilePage() {
  const navigate = useNavigate();
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const [state, setState] = useState<ProfileState>({ status: "loading" });
  const [nextDepartment, setNextDepartment] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (session === null || session === undefined) {
      return;
    }

    let active = true;

    fetchProfile()
      .then((result) => {
        if (!active) {
          return;
        }
        if (result.status === "ok") {
          setNextDepartment(result.profile.department_slug);
          setState({ status: "ready", profile: result.profile });
        } else if (result.status === "no-profile") {
          setState({ status: "no-profile" });
        } else if (result.status === "no-session") {
          setState({ status: "error", message: "Sesión expirada" });
        } else {
          setState({ status: "error", message: result.message });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({ status: "error", message: String(error) });
        }
      });

    return () => {
      active = false;
    };
  }, [session]);

  if (sessionPending) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="status" className="font-pixel text-xs text-marfil/80">
          Cargando sesión…
        </p>
      </main>
    );
  }

  if (session === null || session === undefined) {
    return <Navigate to="/ingresar" replace />;
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    setNotice(null);
    setSaving(true);

    const saved = await saveProfile(nextDepartment);
    setSaving(false);

    if (saved.status === "ok") {
      setState({ status: "ready", profile: saved.profile });
      setNotice("Departamento guardado.");
      return;
    }

    setNotice(saved.message);
  }

  async function handleSignOut() {
    await authClient.signOut();
    navigate("/");
  }

  if (state.status === "loading") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="status" className="font-pixel text-xs text-marfil/80">
          Cargando perfil…
        </p>
      </main>
    );
  }

  if (state.status === "error") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p role="alert" className="text-red-400">
          No se pudo cargar el perfil: {state.message}
        </p>
      </main>
    );
  }

  const profile = state.status === "ready" ? state.profile : null;
  const noticeOk = notice !== null && notice.includes("guardado");

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-pixel text-sm leading-relaxed text-oro sm:text-lg">
        Perfil
      </h1>

      <section className="panel-game mt-6 max-w-md space-y-4 rounded-lg p-6">
        <div>
          <p className="text-sm font-medium text-marfil/60">Nombre</p>
          <p className="text-marfil">{session.user.name || "—"}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-marfil/60">Correo</p>
          <p className="text-marfil">{session.user.email}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-marfil/60">Departamento</p>
          <p className="text-marfil">
            {profile !== null
              ? departmentName(profile.department_slug) ?? profile.department_slug
              : "Todavía no elegiste departamento"}
          </p>
          {profile !== null && profile.department_changed_at !== null && (
            <p className="mt-1 text-sm text-marfil/55">
              Último cambio:{" "}
              {new Date(profile.department_changed_at).toLocaleDateString("es-UY")}
            </p>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-3 border-t border-marfil/15 pt-4">
          <DepartmentSelect
            value={nextDepartment}
            onChange={setNextDepartment}
            disabled={saving}
          />
          <p className="text-xs text-marfil/55">
            Podés cambiar de departamento una vez cada 30 días.
          </p>

          {notice !== null && (
            <p
              role={noticeOk ? "status" : "alert"}
              className={`text-sm ${noticeOk ? "text-oro" : "text-red-400"}`}
            >
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="btn-game w-full rounded bg-verde px-4 py-2.5 font-pixel text-[11px] text-marfil hover:bg-verde-oscuro disabled:opacity-50"
          >
            {saving ? "Guardando…" : "Guardar departamento"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => void handleSignOut()}
          className="w-full rounded-lg border-2 border-marfil/30 px-4 py-2 font-medium text-marfil/80 hover:bg-marfil/10"
        >
          Cerrar sesión
        </button>
      </section>
    </main>
  );
}
