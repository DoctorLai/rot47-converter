// @vitest-environment node
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { build } from "vite";
import { describe, expect, it } from "vitest";
import { translations } from "../src/i18n";

const { output } = await build({
  logLevel: "silent",
  build: { write: false },
});
// JSDOM does not run scripts by default, so it parses <noscript> content.
const pages = new Map(
  output
    .filter(({ fileName }) => fileName.endsWith(".html"))
    .map(({ fileName, source }) => [
      fileName,
      new JSDOM(source).window.document,
    ]),
);

describe("production build", () => {
  it("has every translated title and description in the HTML source", () => {
    const document = pages.get("index.html");

    for (const [lang, { title, description }] of Object.entries(translations)) {
      const section = document.querySelector(`noscript [lang="${lang}"]`);
      expect(section?.querySelector("h2").textContent, lang).toBe(title);
      expect(section.querySelector("p")?.textContent, lang).toBe(description);
    }
  });

  it("publishes the tutorial without the app's fallback text", () => {
    const document = pages.get("docs/index.html");

    expect(document?.querySelector("h1").textContent).toBe("ROT47 tutorial");
    expect(document.querySelector("noscript")).toBeNull();
  });

  it("lists the canonical URL of every page in the sitemap", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    const listed = Array.from(
      sitemap.matchAll(/<loc>(.+?)<\/loc>/g),
      ([, url]) => url,
    );
    const canonical = Array.from(
      pages.values(),
      (document) => document.querySelector('link[rel="canonical"]').href,
    );

    expect(listed.sort()).toEqual(canonical.sort());
  });
});
