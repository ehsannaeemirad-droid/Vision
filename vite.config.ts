import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from https://<user>.github.io/Vision/, so the
// production build needs that sub-path while local development stays at "/".
// `process` is read through globalThis because this project has no Node types.
const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
const base = env?.GITHUB_PAGES === "true" ? "/Vision/" : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
