import { buildApp } from "./app";

const app = buildApp();

app.listen({ port: Number(process.env.PORT ?? 3001), host: "0.0.0.0" }).catch((error) => {
  console.error(error);
  process.exit(1);
});
