import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tanstackStart({
      spa: { enabled: false },
      pages: [{ path: "/" }, { path: "/proyeccion" }],
      prerender: { enabled: true, autoStaticPathsDiscovery: false },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
