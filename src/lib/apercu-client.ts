import type { Apercu, ApercuEnregistre, Reponses } from "./apercu";

type Resultat<T> = { ok: true; data: T } | { ok: false; limite: boolean };

async function poster<T>(corps: unknown, delai: number): Promise<Resultat<T>> {
  try {
    const r = await fetch("/api/apercu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corps),
      signal: AbortSignal.timeout(delai),
    });
    if (!r.ok) return { ok: false, limite: r.status === 429 };
    return { ok: true, data: (await r.json()) as T };
  } catch {
    return { ok: false, limite: false };
  }
}

export const genererApercu = (reponses: Reponses, retouche?: { actuel: Apercu; consigne: string }) =>
  poster<{ apercu: Apercu }>({ action: "generer", reponses, ...retouche }, 58_000);

export const enregistrerApercu = (reponses: Reponses, apercu: Apercu, logo: string | null) =>
  poster<{ id: string }>({ action: "enregistrer", reponses, apercu, logo }, 15_000);

export async function lireApercu(id: string): Promise<ApercuEnregistre | null> {
  const r = await fetch(`/api/apercu?id=${encodeURIComponent(id)}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error("indisponible");
  return r.json();
}

/** Redimensionne le logo dans le navigateur et le convertit en PNG léger. */
export async function preparerLogo(fichier: File): Promise<string> {
  const image = await createImageBitmap(fichier);
  for (const cote of [240, 160, 100]) {
    const echelle = Math.min(1, cote / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * echelle));
    canvas.height = Math.max(1, Math.round(image.height * echelle));
    canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL("image/png");
    if (url.length < 150_000) return url;
  }
  throw new Error("logo trop lourd");
}
