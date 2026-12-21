import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { render } from "../.ssr/render.js";
import { pages } from "../src/meta.js";
import { site } from "../src/site.js";
import { content } from "./content.mjs";
const { shared, posts } = content(pages);
const base = readFileSync("dist/index.html", "utf8");
const onPages = process.env.CF_PAGES === "1";
const origin = process.env.SITE_ORIGIN || site.origin;
if (!/^https:\/\/[a-z0-9-]+\.pages\.dev$/.test(origin))
  throw Error("Niepoprawny adres Cloudflare Pages");
if (onPages && process.env.VITE_COUNTS === "true")
  throw Error("Analityka jest wyłączona");
const safe = (x) => JSON.stringify(x).replaceAll("<", "\\u003c");
const esc = (x) =>
  x.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const preview =
  !onPages || process.env.CF_PAGES_BRANCH !== "website-v3-cloudflare";
const verification = process.env.GOOGLE_SITE_VERIFICATION || "1Q9NzzGaWGcBOEvE2WDLq7Mbu5KDfU2Yp_fWDtzfWkQ";
if (verification && !/^[a-zA-Z0-9_-]+$/.test(verification))
  throw Error("Podaj tylko wartość content z tagu Search Console");
const company = {
  "@type": "Organization",
  name: "Mój Agent sp. z o.o.",
  taxID: "5592072331",
  url: origin + "/polityka-prywatnosci",
};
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
      ? { "@type": "Service", name, provider: company, url }
      : path === "/polityka-prywatnosci"
        ? company
        : person),
  };
  const head = `<title>${title}</title>
<meta name="description" content="${esc(desc)}">
${preview || path === "/404" ? '<meta name="robots" content="noindex">' : ""}
<link rel="canonical" href="${url}">
${verification && !preview && path === "/" ? '<meta name="google-site-verification" content="' + verification + '">' : ""}
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="${path.startsWith("/blog/") ? "article" : "website"}">
<meta property="og:locale" content="pl_PL">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${origin}/og.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Marcin Kierzkowski – English for Life. English for Business.">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${origin}/og.png">
<meta name="twitter:image:alt" content="Marcin Kierzkowski – English for Life. English for Business.">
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
const sitemapUrls = Object.keys(pages).map((path) => origin + path);
writeFileSync("dist/sitemap.txt", sitemapUrls.join("\n") + "\n");
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    sitemapUrls
      .map((url) => "<url><loc>" + url + "</loc></url>")
      .join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\nSitemap: ${origin}/sitemap.txt\n`,
);

const rules = JSON.parse(readFileSync("vercel.json", "utf8")).headers;
const sections = rules.map(({ source, headers }) =>
  [
    source.replace("(.*)", "*"),
    ...headers.map(({ key, value }) => "  " + key + ": " + value),
  ].join("\n"),
);
if (preview) sections[0] += "\n  X-Robots-Tag: noindex";
writeFileSync("dist/_headers", sections.join("\n\n") + "\n");
