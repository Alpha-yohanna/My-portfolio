import { Readable } from "node:stream";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Vercel runs the files in api/ when deployed. This does the same for
// /api/chat under `npm run dev`, with the key read from .env.local.
function localApi() {
  return {
    name: "local-api",
    apply: "serve",
    configureServer(server) {
      const env = loadEnv("development", process.cwd(), "GEMINI_");
      for (const [name, value] of Object.entries(env)) process.env[name] ??= value;

      server.middlewares.use("/api/chat", async (req, res) => {
        if (req.method !== "POST") {
          res.writeHead(405).end();
          return;
        }
        try {
          const { POST } = await server.ssrLoadModule("/api/chat.js");
          const request = new Request(`http://${req.headers.host}/api/chat`, {
            method: "POST",
            headers: req.headers,
            body: Readable.toWeb(req),
            duplex: "half",
          });
          const response = await POST(request);
          res.writeHead(response.status, Object.fromEntries(response.headers));
          const reader = response.body.getReader();
          res.on("close", () => reader.cancel().catch(() => {}));
          for (let part = await reader.read(); !part.done; part = await reader.read()) res.write(part.value);
          res.end();
        } catch (error) {
          console.error(error);
          if (!res.headersSent) res.writeHead(500);
          res.end();
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApi()],
  server: {
    host: "0.0.0.0",
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
  build: {
    // The Three.js/R3F scene is already lazy-loaded into its own chunk
    // (only fetched once the hero mounts), so its size doesn't block
    // initial paint. Raising this keeps the warning meaningful for
    // regressions in the main bundle instead of the already-mitigated one.
    chunkSizeWarningLimit: 1000,
  },
});
