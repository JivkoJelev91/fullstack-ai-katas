import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The screen runs on 5173 and sends everything under /api/ to the server on 3000.
export default defineConfig({
  root: "web",
  plugins: [react()],
  build: { outDir: "../dist", emptyOutDir: true },
  server: {
    proxy: {
      "/api/": {
        target: "http://127.0.0.1:3000",
        configure: (proxy) => {
          // When the server breaks an answer in the middle, the browser must see it too and not wait forever.
          proxy.on("proxyRes", (fromServer, _req, toBrowser) => {
            fromServer.on("close", () => {
              if (!fromServer.complete) toBrowser.destroy();
            });
          });
        },
      },
    },
  },
});
