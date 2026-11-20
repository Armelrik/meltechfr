import { renderToString } from "react-dom/server";
import type { HelmetServerState } from "react-helmet-async";
import App from "./App";
import { STATIC_PATHS } from "./routes";

export { STATIC_PATHS };

/** Rend une page en HTML statique (pré-rendu au build, pour Google et l'affichage instantané). */
export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(<App url={url} helmetContext={helmetContext} />);
  const h = helmetContext.helmet;
  const head = h
    ? [h.title, h.meta, h.link, h.script].map((x) => x.toString()).join("\n    ")
    : "";
  return { html, head };
}
