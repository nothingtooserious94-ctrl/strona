import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { render } from "../.ssr/render.js";
import { pages } from "../src/meta.js";
import { site } from "../src/site.js";
import { content } from "./content.mjs";
const { shared, posts } = content(pages);
const base = readFileSync("dist/index.html", "utf8");
const origin = site.origin;
const safe = (x) => JSON.stringify(x).replaceAll("<", "\\u003c");
const esc = (x) =>
  x.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const preview = process.env.VERCEL_ENV !== "production";
for (const [path, [name, desc]] of Object.entries({
  ...pages,
  "/404": ["Nie znaleziono strony", "Wróć do oferty zajęć."],
})) {
  const data = { ...shared, post: posts[path] };
  const title = esc(name + " | " + site.name),
    url = origin + path;
  const person = {
    "@type": "Person",
    name: site.name,
    url: origin + "/",
    jobTitle: "Lektor języka angielskiego",
  };
  const schema = {
    "@context": "https://schema.org",
    ...(path.startsWith("/angielski-")
      ? { "@type": "Service", name, provider: person, url }
      : person),
  };
  const head = `<title>${title}</title>
<meta name="description" content="${esc(desc)}">
${preview || path === "/404" ? '<meta name="robots" content="noindex">' : ""}
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="${path.startsWith("/blog/") ? "article" : "website"}">
<meta property="og:locale" content="pl_PL">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${origin}/og.png">
<meta property="og:image:alt" content="Marcin Kierzkowski – English for Life. English for Business.">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${safe(schema)}</script>`;
  const file = "dist" + (path === "/" ? "/index" : path) + ".html";
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    base
      .replace(/<title>[\s\S]*?og:image:alt[^>]*>/, () => head)
      .replace(
        '<div id="root"></div>',
        () =>
          `<div id="root">${render(path, data)}</div><script type="application/json" id="props">${safe({ path, data })}</script>`,
      ),
  );
}
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    Object.keys(pages)
      .map((p) => "<url><loc>" + origin + p + "</loc></url>")
      .join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
