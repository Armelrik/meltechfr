// Pré-rend chaque page publique en HTML statique et génère le sitemap.
// Lancé après `vite build` (client) et `vite build --ssr` (serveur).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE_URL = "https://www.meltech.fr";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const { render, STATIC_PATHS } = await import(
  pathToFileURL(path.join(root, "dist-server", "entry-server.js")).href
);

const write = (url, file) => {
  const { html, head } = render(url);
  const page = template
    .replace("<!--app-head-->", head)
    .replace("<!--app-html-->", html);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  console.log(`  ✓ ${url} → ${path.relative(dist, file)}`);
};

for (const url of STATIC_PATHS) {
  write(url, path.join(dist, url === "/" ? "index.html" : `${url.slice(1)}.html`));
}
// Page 404 servie par Vercel (avec le vrai code HTTP 404) pour les URL inconnues
write("/404", path.join(dist, "404.html"));

// Coquille de /apercu/:id (réécriture dans vercel.json) : le contenu est chargé par le navigateur
write("/apercu/_", path.join(dist, "apercu.html"));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${STATIC_PATHS.map(
  (u) => `  <url>
    <loc>${SITE_URL}${u === "/" ? "/" : u}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u === "/" ? "1.0" : u.startsWith("/services") || u === "/creer-mon-site" ? "0.8" : u === "/contact" ? "0.7" : "0.3"}</priority>
  </url>`,
).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log(`  ✓ sitemap.xml (${STATIC_PATHS.length} URL)`);

fs.rmSync(path.join(root, "dist-server"), { recursive: true, force: true });
