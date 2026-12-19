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
    ],
    build: {
      outDir: "dist",
    },
  };
});
