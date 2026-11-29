import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const pagesBase = process.env.VITE_BASE_PATH
  ?? (process.env.GITHUB_ACTIONS === "true"
    && repositoryName
    && !repositoryName.endsWith(".github.io")
    ? `/${repositoryName}/`
    : "/");

export default defineConfig({
  base: pagesBase,
  plugins: [react(), tailwindcss()],
});
