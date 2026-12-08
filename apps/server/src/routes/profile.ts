import type { FastifyInstance } from "fastify";
import { fromNodeHeaders } from "better-auth/node";
import { profileRequestSchema, profileSchema, type Profile } from "@enbarajados/shared";
import { getAuth } from "../auth.js";
import { getPrisma } from "../db/client.js";
import { departmentCooldownDaysLeft, DEPARTMENT_COOLDOWN_DAYS } from "../profile-cooldown.js";

async function requireUser(headers: import("fastify").FastifyRequest["headers"]) {
  const session = await getAuth().api.getSession({
    headers: fromNodeHeaders(headers as unknown as import("node:http").IncomingHttpHeaders),
  });
  return session?.user ?? null;
}

type ProfileRow = {
  userId: string;
  displayName: string;
  username: string | null;
  departmentId: string;
  departmentChangedAt: Date | null;
  department: { slug: string };
};

function toProfile(row: ProfileRow): Profile {
  return profileSchema.parse({
    user_id: row.userId,
    display_name: row.displayName,
    username: row.username,
    department_id: row.departmentId,
    department_slug: row.department.slug,
    department_changed_at: row.departmentChangedAt?.toISOString() ?? null,
  });
}

const departmentInclude = { department: { select: { slug: true } } } as const;

/**
 * Perfil de usuario (doc 03): `GET /api/profile` y `POST /api/profile`
 * (crea el perfil en el registro o cambia el departamento con cooldown D5).
 * El departamento se identifica por slug, estable en el seed.
 */
export async function profileRoutes(app: FastifyInstance): Promise<void> {
  app.get("/profile", async (request, reply) => {
    const user = await requireUser(request.headers);
    if (user === null) {
      return reply.code(401).send({
        error: { code: "unauthorized", message: "Sesión requerida" },
      });
    }

    const profile = await getPrisma().profile.findUnique({
      where: { userId: user.id },
      include: departmentInclude,
    });

    if (profile === null) {
      return reply.code(404).send({
        error: { code: "not_found", message: "El usuario todavía no eligió departamento" },
      });
    }

    return toProfile(profile);
  });

  app.post("/profile", async (request, reply) => {
    const user = await requireUser(request.headers);
    if (user === null) {
      return reply.code(401).send({
        error: { code: "unauthorized", message: "Sesión requerida" },
      });
    }

    const parsed = profileRequestSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: { code: "validation_error", message: "Se requiere department_slug" },
      });
    }

    const prisma = getPrisma();
    const slug = parsed.data.department_slug;

    const department = await prisma.department.findUnique({ where: { slug } });
    if (department === null) {
      return reply.code(404).send({
        error: { code: "not_found", message: `Departamento inexistente: ${slug}` },
      });
    }

    const existing = await prisma.profile.findUnique({
      where: { userId: user.id },
      include: departmentInclude,
    });

    // Registro: primer perfil. El contador de30 días (D5) inicia acá, para que
    // no se pueda elegir departamento dos veces seguidas.
    if (existing === null) {
      const created = await prisma.profile.create({
        data: {
          userId: user.id,
          displayName: user.name || user.email,
          departmentId: department.id,
          departmentChangedAt: new Date(),
        },
        include: departmentInclude,
      });
      return reply.code(201).send(toProfile(created));
    }

    // Sin cambio real: idempotente.
    if (existing.departmentId === department.id) {
      return toProfile(existing);
    }

    const daysLeft = departmentCooldownDaysLeft(existing.departmentChangedAt);
    if (daysLeft !== null) {
      return reply.code(409).send({
        error: {
          code: "conflict",
          message: `El cambio de departamento está disponible cada ${DEPARTMENT_COOLDOWN_DAYS} días. Faltan ${daysLeft} día${daysLeft === 1 ? "" : "s"}.`,
          details: {
            cooldown_days: DEPARTMENT_COOLDOWN_DAYS,
            days_remaining: daysLeft,
          },
        },
      });
    }

    const updated = await prisma.profile.update({
      where: { userId: user.id },
      data: { departmentId: department.id, departmentChangedAt: new Date() },
      include: departmentInclude,
    });

    return toProfile(updated);
  });
}
