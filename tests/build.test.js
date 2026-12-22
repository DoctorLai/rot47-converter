// @vitest-environment node
import { JSDOM } from "jsdom";
import { build } from "vite";
import { describe, expect, it } from "vitest";
import { translations } from "../src/i18n";

describe("production build", () => {
  it("has the title and description in every language in the HTML source", async () => {
    const { output } = await build({
      logLevel: "silent",
      build: { write: false },
    });
    const { source } = output.find((file) => file.fileName === "index.html");
    // JSDOM does not run scripts by default, so it parses <noscript> content.
    const { document } = new JSDOM(source).window;

    for (const [lang, { title, description }] of Object.entries(translations)) {
      const section = document.querySelector(`noscript [lang="${lang}"]`);
      expect(section?.querySelector("h2").textContent, lang).toBe(title);
      expect(section.querySelector("p")?.textContent, lang).toBe(description);
    }
  }, 30_000);
});
