import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig(async () => {
  const base = {
    plugins: [react(), tailwindcss(), viteSingleFile()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  };

  try {
    // Prefer wasm rollup when native binary is blocked by policy.
    await import("@rollup/wasm-node");
    return {
      ...base,
      esbuild: { target: "es2022" },
      optimizeDeps: { esbuildOptions: { target: "es2022" } },
    };
  } catch {
    return base;
  }
});
