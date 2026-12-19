// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import viteConfig from "../vite.config.js";

const ADSENSE_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=";

// Resolve the production config and return the tags the AdSense plugin injects.
function adsenseTags() {
  const config = viteConfig({ command: "build", mode: "production" });
  const plugin = config.plugins.flat().find((p) => p?.name === "adsense");
  return plugin.transformIndexHtml() ?? [];
}

describe("AdSense build plugin", () => {
  beforeEach(() => {
    // Neutralize any local .env files so the defaults are tested.
    vi.stubEnv("VITE_ADSENSE_ENABLED", "");
    vi.stubEnv("VITE_ADSENSE_CLIENT", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("injects the AdSense script into <head> by default", () => {
    expect(adsenseTags()).toEqual([
      {
        tag: "script",
        attrs: {
          async: true,
          src: `${ADSENSE_SRC}ca-pub-5311181282559050`,
          crossorigin: "anonymous",
        },
        injectTo: "head",
      },
    ]);
  });

  it("uses the client ID from VITE_ADSENSE_CLIENT", () => {
    vi.stubEnv("VITE_ADSENSE_CLIENT", "ca-pub-1234567890");
    expect(adsenseTags()[0].attrs.src).toBe(`${ADSENSE_SRC}ca-pub-1234567890`);
  });

  it("injects nothing when VITE_ADSENSE_ENABLED is false", () => {
    vi.stubEnv("VITE_ADSENSE_ENABLED", "false");
    expect(adsenseTags()).toEqual([]);
  });
});
