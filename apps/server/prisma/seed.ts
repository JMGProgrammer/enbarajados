import "dotenv/config";
import { DEPARTMENTS } from "@enbarajados/shared";
import { getPrisma, disconnectPrisma } from "../src/db/client.js";

const prisma = getPrisma();

async function seedDepartments(): Promise<void> {
  for (const dep of DEPARTMENTS) {
    // upsert por slug: idempotente, seguro de re-correr
    await prisma.department.upsert({
      where: { slug: dep.slug },
      update: { name: dep.name },
      create: {
        slug: dep.slug,
        name: dep.name,
        // mapFeatureId: id del <path> del SVG del mapa (assets) — se llena en I2
        mapFeatureId: null,
      },
    });
  }
  console.log(`✓ ${DEPARTMENTS.length} departamentos`);
}

async function seedGames(): Promise<void> {
  const games = [
    {
      slug: "truco-uruguayo",
      name: "Truco Uruguayo",
      description:
        "El clásico uruguayo de 2 jugadores o parejas, con 40 cartas españolas.",
      rulesDocumentPath: "docs/13-reglamento-truco-uruguayo.md",
      variants: [
        {
          slug: "parejas",
          name: "Parejas",
          rulesVersion: "1.0",
        },
        {
          slug: "individual",
          name: "Individual",
          rulesVersion: "1.0",
        },
      ],
    },
    {
      slug: "conga",
      name: "Conga",
      description:
        "Juego uruguayo de cartas para 4 jugadores con baraja española.",
      rulesDocumentPath: "docs/14-reglamento-conga.md",
      variants: [
        {
          slug: "clasico",
          name: "Clásico",
          rulesVersion: "1.0",
        },
      ],
    },
  ];

  for (const game of games) {
    const created = await prisma.game.upsert({
      where: { slug: game.slug },
      update: { name: game.name, description: game.description },
      create: {
        slug: game.slug,
        name: game.name,
        description: game.description,
        status: "active",
        deckType: "spanish40",
        supportedPlayerMin: game.slug === "conga" ? 4 : 2,
        supportedPlayerMax: 4,
      },
    });

    for (const variant of game.variants) {
      await prisma.gameVariant.upsert({
        where: {
          gameId_slug: { gameId: created.id, slug: variant.slug },
        },
        update: {},
        create: {
          gameId: created.id,
          slug: variant.slug,
          name: variant.name,
          rulesVersion: variant.rulesVersion,
        },
      });
    }

    // GameRuleset inmutable: se crea solo si no existe esa versión.
    await prisma.gameRuleset.upsert({
      where: {
        gameId_version: { gameId: created.id, version: "1.0" },
      },
      update: {
        // GameRuleset es inmutable: solo se corrige la referencia al doc.
        rulesDocumentPath: game.rulesDocumentPath,
      },
      create: {
        gameId: created.id,
        version: "1.0",
        name: `${game.name} v1.0`,
        status: "draft", // I0 (validación) lo pondrá en active
        rulesDocumentPath: game.rulesDocumentPath,
      },
    });

    console.log(`✓ juego ${game.slug} + variantes + ruleset v1.0`);
  }
}

async function main(): Promise<void> {
  console.log("Seeding…");
  await seedDepartments();
  await seedGames();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectPrisma();
  });
