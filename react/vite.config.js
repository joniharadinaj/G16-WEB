import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Uses the photos of the main project, so the repository has only one copy.
  publicDir: "../images",
});
