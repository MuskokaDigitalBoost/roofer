import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the complete roofing concept", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Northline Roofing — Website Concept<\/title>/i);
  assert.match(html, /A stronger roof\./i);
  assert.match(html, /Roofing website concept/i);
  assert.match(html, /Demo only\. This form stores and sends no information\./i);
  assert.equal((html.match(/<h1\b/gi) ?? []).length, 1);
  assert.doesNotMatch(
    html,
    /codex-preview|Your site is taking shape|react-loading-skeleton/i,
  );
});

test("keeps the concept accessible and free of starter tokens", async () => {
  const [page, layout, css, hero, social] = await Promise.all([
    readFile(new URL("app/page.tsx", projectRoot), "utf8"),
    readFile(new URL("app/layout.tsx", projectRoot), "utf8"),
    readFile(new URL("app/globals.css", projectRoot), "utf8"),
    stat(new URL("public/roof-hero.jpg", projectRoot)),
    stat(new URL("public/og.png", projectRoot)),
  ]);

  const source = `${page}\n${layout}\n${css}`;
  assert.doesNotMatch(
    source,
    /\{\{[^}]+\}\}|codex-preview|SkeletonPreview|Starter Project/i,
  );
  assert.match(page, /alt="Modern home with a clean white roofline/);
  assert.match(page, /width=\{1800\}/);
  assert.match(page, /height=\{1200\}/);
  assert.match(page, /<main>/);
  assert.match(page, /id="services"/);
  assert.match(page, /id="approach"/);
  assert.match(page, /id="process"/);
  assert.match(page, /id="faq"/);
  assert.match(page, /id="contact"/);
  assert.match(layout, /openGraph:/);
  assert.match(layout, /twitter:/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.ok(hero.size > 100_000);
  assert.ok(social.size > 100_000);
});
