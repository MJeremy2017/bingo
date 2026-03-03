import { defineConfig } from "vite";

export default defineConfig({
  root: ".",
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    // Allow ngrok domains like https://xxxx.ngrok-free.dev
    allowedHosts: [".ngrok-free.dev"],
  },
});
