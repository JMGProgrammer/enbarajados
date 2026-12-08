import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Los assets del juego (mazos, mesa, iconos) viven en la raíz del repo y se
  // sirven desde la raíz del sitio: /mesa-background.png, /mazo-espanolas/…
  publicDir: "../../assets",
  server: {
    // En desarrollo el web (5173) delega /api en el server (3001).
    proxy: {
      "/api": "http://127.0.0.1:3001",
    },
  },
  test: {
    environment: "jsdom",
  },
});
