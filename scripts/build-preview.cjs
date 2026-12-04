/**
 * Builds a single self-contained HTML preview of the site (preview/index.html)
 * for sharing as a private claude.ai page. Run against a production server:
 *   npm run build && npm start   (port 3000)
 *   node scripts/build-preview.cjs [http://localhost:3000]
 * Pages become <template>s shown by a small hash router. Forms are stubbed.
 * The real site is the Next.js app; this file is only a preview.
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const esbuild = require("esbuild");

const BASE = process.argv[2] || "http://localhost:3000";
const ROOT = path.join(__dirname, "..");
const PUB = path.join(ROOT, "public");
const services = [
  "personal-care-and-daily-living", "household-tasks-and-gardening", "community-participation",
  "innovative-community-participation", "daily-living-and-life-skills", "travel-and-transport", "group-centre-activities",
];
const pages = [
  { id: "home", path: "/" },
  { id: "services", path: "/services" },
  ...services.map((s) => ({ id: s, path: `/services/${s}` })),
  { id: "about", path: "/about" },
  { id: "faq", path: "/faq" },
  { id: "contact", path: "/contact" },
  { id: "schedule-a-callback", path: "/schedule-a-callback" },
  { id: "refer", path: "/refer" },
  { id: "become-a-volunteer", path: "/become-a-volunteer" },
  { id: "privacy", path: "/privacy" },
  { id: "terms", path: "/terms" },
  { id: "accessibility", path: "/accessibility" },
  { id: "feedback", path: "/feedback" },
];
const pageIdFor = (p) => {
  if (p === "/" || p === "") return "home";
  const hit = pages.find((x) => x.path === p.replace(/\/$/, ""));
  return hit ? hit.id : null;
};

const dataUri = (file, mime) => `data:${mime};base64,${fs.readFileSync(file).toString("base64")}`;

function rewriteLinks(html) {
  return html.replace(/href="(\/[^"]*)"/g, (m, href) => {
    if (href.startsWith("//")) return m;
    const u = new URL(href, "https://x");
    const id = pageIdFor(u.pathname);
    if (!id) return 'href="#home"';
    const anchor = u.hash.slice(1);
    return `href="#${id}${anchor ? `--${anchor}` : ""}"`;
  });
}
function inlineImages(html) {
  return html.replace(/src="(\/[^"]+\.(webp|png|jpg|svg))"/g, (m, src, ext) => {
    const f = path.join(PUB, src);
    if (!fs.existsSync(f)) return m;
    const mime = { webp: "image/webp", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml" }[ext];
    return `src="${dataUri(f, mime)}"`;
  });
}
const clean = (html) => inlineImages(rewriteLinks(html.replace(/<script[\s\S]*?<\/script>/g, "")));

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const templates = [];
  let chrome;
  for (const p of pages) {
    await page.goto(BASE + p.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const got = await page.evaluate(() => ({
      title: document.title,
      main: document.querySelector("main").innerHTML,
      header: document.querySelector("header").outerHTML,
      footer: document.querySelector("footer").outerHTML,
      after: [...document.querySelectorAll("#page > *")]
        .filter((el) => !["HEADER", "MAIN", "FOOTER"].includes(el.tagName))
        .map((el) => el.outerHTML)
        .join(""),
      skip: document.querySelector("a.gd-skip-link, a[href='#main']")?.outerHTML || "",
      a11y: [...document.querySelectorAll("script")].map((x) => x.textContent).find((t) => t.includes("__gdApplyA11y")) || "",
    }));
    if (!chrome) chrome = got;
    templates.push(`<template id="tpl-${p.id}" data-title="${got.title.replace(/"/g, "&quot;")}">${clean(got.main)}</template>`);
  }
  // Mobile drawer (rendered by a portal only when open).
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(BASE + "/", { waitUntil: "networkidle" });
  await m.click(".gd-header__menu-btn");
  await m.waitForTimeout(300);
  const drawer = await m.evaluate(() =>
    document.querySelector("body > .l-drawer-overlay").outerHTML
  );
  await browser.close();

  let css = ["design-system/tokens.css", "design-system/components/bundle.css", "site/layout.css"]
    .map((f) => fs.readFileSync(path.join(PUB, f), "utf8"))
    .join("\n");
  css = css.replace(/url\("fonts\/([^"]+)"\)/g, (_, f) => `url("${dataUri(path.join(PUB, "design-system/fonts", f), "font/woff2")}")`);

  // The site's own pre-paint accessibility script, copied from the rendered page.
  const prefsScript = chrome.a11y;
  const runtime = fs.readFileSync(path.join(__dirname, "preview-runtime.js"), "utf8");
  // The site's real interactive components (forms, finder, scroll story), bundled for the preview.
  const islands = esbuild.buildSync({
    entryPoints: [path.join(__dirname, "preview/entry.tsx")],
    bundle: true,
    minify: true,
    write: false,
    format: "iife",
    jsx: "automatic",
    target: "es2020",
    tsconfig: path.join(ROOT, "tsconfig.json"),
    alias: { "next/link": path.join(__dirname, "preview/link-shim.tsx") },
    define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS": '""' },
    logLevel: "warning",
  }).outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

  const html = `<!DOCTYPE html>
<html lang="en-AU" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${chrome.title}</title>
<link rel="icon" href="${dataUri(path.join(PUB, "brand/golden-icon-gold.webp"), "image/webp")}">
<script>${prefsScript}</script>
<style>${css}
.l-preview-note{position:fixed;left:50%;transform:translateX(-50%);top:16px;z-index:200;max-width:min(92vw,520px);padding:var(--space-4) var(--space-6);border-radius:var(--radius-md);background:var(--surface-card);color:var(--text-body);border:var(--border-hairline) solid var(--border-subtle);box-shadow:var(--shadow-lg, 0 8px 32px rgba(0,0,0,.2));font-size:16px}
</style>
</head>
<body>
${chrome.skip}
<div id="page">
${clean(chrome.header)}
<main id="main" tabindex="-1"></main>
${clean(chrome.footer)}
${clean(chrome.after)}
</div>
<div id="drawer-src" hidden>${clean(drawer)}</div>
${templates.join("\n")}
<script>${islands}</script>
<script>${runtime}</script>
</body>
</html>`;
  fs.mkdirSync(path.join(ROOT, "preview"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "preview/index.html"), html);
  console.log(`preview/index.html: ${(html.length / 1024).toFixed(0)} KB, ${pages.length} pages`);
})();
