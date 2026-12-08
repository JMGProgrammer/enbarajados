import {
  apiErrorSchema,
  profileSchema,
  type Profile,
} from "@enbarajados/shared";

export type ProfileFetch =
  | { status: "ok"; profile: Profile }
  | { status: "no-session" }
  | { status: "no-profile" }
  | { status: "error"; message: string };

/** `GET /api/profile`: sin sesión (401) o sin departamento elegido (404) no son errores. */
export async function fetchProfile(): Promise<ProfileFetch> {
  const response = await fetch("/api/profile");

  if (response.status === 401) {
    return { status: "no-session" };
  }
  if (response.status === 404) {
    return { status: "no-profile" };
  }
  if (!response.ok) {
    return {
      status: "error",
      message: `GET /api/profile respondió ${response.status}`,
    };
  }

  return { status: "ok", profile: profileSchema.parse(await response.json()) };
}

export type ProfileSave =
  | { status: "ok"; profile: Profile }
  | { status: "error"; message: string; daysRemaining?: number };

/** `POST /api/profile`: crea el perfil o cambia el departamento (cooldown D5). */
export async function saveProfile(departmentSlug: string): Promise<ProfileSave> {
  const response = await fetch("/api/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ department_slug: departmentSlug }),
  });

  const body: unknown = await response.json().catch(() => null);

  if (response.ok) {
    return { status: "ok", profile: profileSchema.parse(body) };
  }

  const parsed = apiErrorSchema.safeParse(body);
  if (parsed.success) {
    const details = parsed.data.error.details as
      | { days_remaining?: number }
      | undefined;
    return {
      status: "error",
      message: parsed.data.error.message,
      daysRemaining: details?.days_remaining,
    };
  }

  return {
    status: "error",
    message: `POST /api/profile respondió ${response.status}`,
  };
}
