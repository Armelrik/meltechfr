import { createHash, randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import type { Apercu, ApercuEnregistre, Reponses } from "../../src/lib/apercu.js";

const sql = () => neon(process.env.DATABASE_URL!);

const LIMITES_PAR_JOUR = {
  // Chaque génération coûte quelques centimes : le total borne la dépense.
  generer: { visiteur: 10, total: 60 },
  enregistrer: { visiteur: 5, total: 200 },
};

/** Compte la demande ; renvoie false si le visiteur ou le site a atteint sa limite du jour. */
export async function autoriser(action: keyof typeof LIMITES_PAR_JOUR, ip: string): Promise<boolean> {
  const jour = new Date().toISOString().slice(0, 10);
  // L'adresse IP n'est jamais stockée : seulement une empreinte qui change chaque jour.
  const empreinte = createHash("sha256")
    .update(`${process.env.DATABASE_URL}|${jour}|${ip}`)
    .digest("hex")
    .slice(0, 32);
  const compter = async (cle: string) => {
    const [ligne] = await sql()`
      INSERT INTO apercu_usage (jour, cle, n) VALUES (${jour}, ${`${action}:${cle}`}, 1)
      ON CONFLICT (jour, cle) DO UPDATE SET n = apercu_usage.n + 1
      RETURNING n`;
    return ligne.n as number;
  };
  const max = LIMITES_PAR_JOUR[action];
  if ((await compter(empreinte)) > max.visiteur) return false;
  return (await compter("total")) <= max.total;
}

export async function enregistrer(reponses: Reponses, apercu: Apercu, logo: string | null) {
  const id = randomBytes(12).toString("hex");
  const db = sql();
  await db.transaction([
    db`DELETE FROM apercus WHERE cree_le < now() - interval '90 days'`,
    db`DELETE FROM apercu_usage WHERE jour < current_date - 2`,
    db`INSERT INTO apercus (id, reponses, apercu, logo)
       VALUES (${id}, ${JSON.stringify(reponses)}::jsonb, ${JSON.stringify(apercu)}::jsonb, ${logo})`,
  ]);
  return id;
}

export async function lire(id: string): Promise<ApercuEnregistre | null> {
  const [l] = await sql()`
    SELECT reponses, apercu, logo FROM apercus
    WHERE id = ${id} AND cree_le > now() - interval '90 days'`;
  if (!l) return null;
  return {
    nom: l.reponses.nom,
    secteur: l.reponses.secteur,
    ville: l.reponses.ville,
    logo: l.logo,
    apercu: l.apercu,
  };
}
