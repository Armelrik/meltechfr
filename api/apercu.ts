import { autoriser, enregistrer, lire } from "./_lib/db.js";
import { genererApercu } from "./_lib/generer.js";
import { requeteSchema } from "./_lib/schemas.js";
import type { Apercu, Reponses } from "../src/lib/apercu.js";

const json = (corps: unknown, status = 200) =>
  Response.json(corps, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

/** Aperçu enregistré, ouvert depuis le lien reçu par email. */
export async function GET(request: Request) {
  const id = new URL(request.url, "https://www.meltech.fr").searchParams.get("id") ?? "";
  if (!/^[0-9a-f]{24}$/.test(id)) return json({ erreur: "introuvable" }, 404);
  try {
    const apercu = await lire(id);
    return apercu ? json(apercu) : json({ erreur: "introuvable" }, 404);
  } catch (e) {
    console.error("apercu lire", e instanceof Error ? e.message : e);
    return json({ erreur: "indisponible" }, 503);
  }
}

export async function POST(request: Request) {
  // Réservé aux pages du site
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return json({ erreur: "refuse" }, 403);

  const brut = await request.text();
  if (brut.length > 200_000) return json({ erreur: "trop_volumineux" }, 413);
  let donnees: unknown;
  try {
    donnees = JSON.parse(brut);
  } catch {
    return json({ erreur: "invalide" }, 400);
  }
  const lu = requeteSchema.safeParse(donnees);
  if (!lu.success) return json({ erreur: "invalide" }, 400);
  const demande = lu.data;
  const ip = request.headers.get("x-real-ip") ?? "inconnue";

  try {
    // Sans compteur disponible, aucune dépense : une erreur ici arrête la demande.
    if (!(await autoriser(demande.action, ip))) return json({ erreur: "limite" }, 429);

    if (demande.action === "enregistrer") {
      const id = await enregistrer(demande.reponses as Reponses, demande.apercu as Apercu, demande.logo);
      return json({ id });
    }
    const jeton = request.headers.get("x-vercel-oidc-token") ?? process.env.VERCEL_OIDC_TOKEN;
    if (!jeton) throw new Error("jeton OIDC absent");
    const apercu = await genererApercu(
      jeton,
      demande.reponses as Reponses,
      demande.actuel as Apercu | undefined,
      demande.consigne,
    );
    return json({ apercu });
  } catch (e) {
    console.error("apercu", demande.action, e instanceof Error ? e.message.slice(0, 300) : e);
    return json({ erreur: "indisponible" }, 503);
  }
}
