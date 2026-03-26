import { defineConfig } from "vite";

export default defineConfig({
  root: ".",
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    // Allow ngrok domains like https://xxxx.ngrok-free.app
    allowedHosts: [".ngrok-free.app", ".ngrok-free.dev"],
  },
});
