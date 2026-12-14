import { readFileSync, readdirSync, copyFileSync, mkdirSync } from "node:fs";
import { marked } from "marked";
import sanitize from "sanitize-html";
const approved = (x) => x.approved === true && x.published === true;
function file(name, pattern) {
  if (!pattern.test(name)) throw Error("Niepoprawna nazwa pliku");
  mkdirSync("dist/library", { recursive: true });
  copyFileSync("content/" + name, "dist/library/" + name);
  return "/library/" + name;
}
export function content(pages) {
  const library = JSON.parse(readFileSync("content/library.json"));
  const materials = library.materials.filter(approved).map((m) => {
    const { id, title, category, level, type, platform, youtube } = m;
    if (!title || !category || !level || !id)
      throw Error("Brak opisu materiału");
    let url;
    if (type === "pdf") url = file(m.file, /^[\w-]+\.pdf$/);
    else if (
      type !== "video" ||
      (youtube
        ? !/^[\w-]{11}$/.test(youtube)
        : !/^https:\/\/(www\.)?(instagram|tiktok)\.com\//.test(m.url))
    )
      throw Error("Sprawdź źródło filmu");
    else if (!youtube) url = m.url;
    return {
      id,
      featured: m.featured === true,
      title,
      category,
      level,
      type,
      platform,
      youtube,
      url,
      thumb: m.thumb && file(m.thumb, /^[\w-]+\.(jpg|webp|png)$/),
    };
  });
  const reviews = library.reviews
    .filter((r) => approved(r) && r.permission === true)
    .map(({ id, text, signature }) => ({ id, text, signature }));
  const posts = {};
  const articles = [];
  for (const f of readdirSync("content").filter((x) =>
    /^[a-z0-9-]+\.md$/.test(x),
  )) {
    const [meta, ...lines] = readFileSync("content/" + f, "utf8").split("\n");
    const a = JSON.parse(meta);
    if (!approved(a)) continue;
    const { title, intro, date, category, description, cta, related = [] } = a;
    if (
      !library.categories.includes(category) ||
      !["firm", "person", "group"].includes(cta) ||
      ![title, intro, date, description].every(Boolean) ||
      !/^## /m.test(lines.join("\n"))
    )
      throw Error(f);
    const path = "/blog/" + f.slice(0, -3);
    pages[path] = [title, description];
    articles.push({ title, category, date, path, intro });
    posts[path] = {
      cta,
      related,
      html: sanitize(marked.parse(lines.join("\n")), {
        allowedTags: [
          "p",
          "strong",
          "em",
          "blockquote",
          "ul",
          "ol",
          "li",
          "h2",
          "h3",
          "a",
          "br",
          "table",
          "thead",
          "tbody",
          "th",
          "td",
          "tr",
        ],
        allowedAttributes: { a: ["href"] },
        allowedSchemes: ["https"],
        allowProtocolRelative: false,
      }),
    };
  }
  if (articles.length)
    pages["/blog"] = [
      "Baza wiedzy o angielskim",
      "Autorskie artykuły i przykłady angielskiego w pracy i codziennych rozmowach.",
    ];
  if (materials.length)
    pages["/materialy"] = [
      "Materiały do angielskiego",
      "Praktyczne ćwiczenia i filmy do samodzielnej pracy według poziomu i tematu.",
    ];
  return {
    posts,
    shared: {
      articles: articles.sort((a, b) => b.date.localeCompare(a.date)),
      materials,
      reviews,
    },
  };
}
