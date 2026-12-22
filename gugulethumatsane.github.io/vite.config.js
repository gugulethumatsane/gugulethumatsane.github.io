import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "/" is right for a gugulethumatsane.github.io repository.
// If you ever host it in a different repo (e.g. /portfolio), change base to "/portfolio/".
export default defineConfig({
  plugins: [react()],
  base: "/",
});
