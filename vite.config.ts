import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  base: "/tiana-schwarz-portfolio/",
  // Vite injects styles during local development. The deployed build always
  // retains the restrictive policy and uses a generated external stylesheet.
  plugins: command === "serve" ? [{
    name: "local-development-csp",
    transformIndexHtml(html: string) {
      return html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/i, "");
    }
  }] : [],
  build: { target: "es2020", sourcemap: false, assetsInlineLimit: 0 },
  server: { host: "127.0.0.1", strictPort: true },
  preview: { host: "127.0.0.1", strictPort: true }
}));
