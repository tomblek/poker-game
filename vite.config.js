import { defineConfig } from "vite";

// Source lives in src/. `npm run build` writes dist/, then copies it to the repo root for GitHub Pages.
export default defineConfig({
  root: "src",
  base: "./",
  build: { outDir: "../dist", emptyOutDir: true, assetsInlineLimit: 0, target: "es2020" },
});
