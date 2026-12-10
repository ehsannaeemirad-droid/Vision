import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

// GitHub Pages serves this project from https://<user>.github.io/Vision/, so the
// production build needs that sub-path while local development stays at "/".
// `process` is read through globalThis because this project has no Node types.
const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;
const base = env?.GITHUB_PAGES === "true" ? "/Vision/" : "/";

/**
 * Builds dist/service-worker.js after the bundle is written. The list of URLs is
 * read from dist itself, so hashed JavaScript, CSS and font files never need to
 * be hardcoded here.
 */
function offlineServiceWorker(): Plugin {
  let root = "";
  let outDir = "";
  let baseUrl = "/";

  return {
    name: "vision3-offline-service-worker",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = resolve(config.root, config.build.outDir);
      baseUrl = config.base.endsWith("/") ? config.base : `${config.base}/`;
    },
    async closeBundle() {
      const files: string[] = [];

      const walk = async (dir: string, prefix: string) => {
        const entries = await readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
          const path = prefix ? `${prefix}/${entry.name}` : entry.name;
          if (entry.isDirectory()) {
            await walk(join(dir, entry.name), path);
          } else {
            files.push(path);
          }
        }
      };

      await walk(outDir, "");

      const precacheUrls = files
        .filter((file) => file !== "service-worker.js" && !file.endsWith(".map"))
        .sort()
        .map((file) => baseUrl + file);

      const offlineUrl = `${baseUrl}index.html`;
      const version = createHash("sha256")
        .update(JSON.stringify(precacheUrls))
        .digest("hex")
        .slice(0, 12);

      const template = await readFile(
        resolve(root, "scripts/service-worker.template.js"),
        "utf8",
      );

      const output = template
        .replace("__VERSION__", version)
        .replace("__PRECACHE_URLS__", JSON.stringify(precacheUrls, null, 2))
        .replace("__OFFLINE_URL__", offlineUrl);

      await writeFile(join(outDir, "service-worker.js"), output, "utf8");

      console.log(
        `\n  service-worker.js  ${version}  ${precacheUrls.length} files precached\n`,
      );
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), offlineServiceWorker()],
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
