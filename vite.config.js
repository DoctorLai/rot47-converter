import { readdirSync, readFileSync } from "node:fs";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Google AdSense defaults. Override them per build with the environment
// variables VITE_ADSENSE_ENABLED ("false" disables ads) and VITE_ADSENSE_CLIENT,
// e.g. in your shell or a .env.local file.
const ADSENSE_DEFAULTS = {
  enabled: true,
  client: "ca-pub-5311181282559050",
};

// Adds the AdSense script to <head> of production builds only, so the dev
// server never loads ads.
function adsense({ enabled, client }) {
  return {
    name: "adsense",
    apply: "build",
    transformIndexHtml() {
      if (!enabled || !client) return;
      return [
        {
          tag: "script",
          attrs: {
            async: true,
            src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`,
            crossorigin: "anonymous",
          },
          injectTo: "head",
        },
      ];
    },
  };
}

const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

// Adds every translated title and description to the HTML source, for crawlers
// and visitors without JavaScript. Otherwise they are only in the JavaScript
// bundle.
function staticText() {
  return {
    name: "static-text",
    apply: "build",
    transformIndexHtml(html, { path }) {
      if (path !== "/index.html") return;
      // English first, to match <html lang="en">.
      const files = readdirSync("src/lang").filter((f) => f !== "en.json");
      const sections = ["en.json", ...files].map((file) => {
        const { title, description } = JSON.parse(
          readFileSync(`src/lang/${file}`, "utf8"),
        );
        const children = [{ tag: "h2", children: escapeHtml(title) }];
        if (description) {
          children.push({ tag: "p", children: escapeHtml(description) });
        }
        const lang = file.replace(".json", "");
        return { tag: "section", attrs: { lang, dir: "auto" }, children };
      });
      return [
        {
          tag: "noscript",
          children: [
            { tag: "p", children: "Enable JavaScript to use this tool." },
            ...sections,
          ],
          injectTo: "body",
        },
      ];
    },
  };
}

// https://vitejs.dev/config/
// Test configuration lives in vitest.config.js.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_ADSENSE_");
  return {
    base: "/rot47-converter/",
    plugins: [
      react(),
      adsense({
        enabled: env.VITE_ADSENSE_ENABLED
          ? env.VITE_ADSENSE_ENABLED !== "false"
          : ADSENSE_DEFAULTS.enabled,
        client: env.VITE_ADSENSE_CLIENT || ADSENSE_DEFAULTS.client,
      }),
      staticText(),
    ],
    build: {
      outDir: "dist",
      // List new pages in public/sitemap.xml too.
      rolldownOptions: { input: ["index.html", "docs/index.html"] },
    },
  };
});
