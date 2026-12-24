import { z } from "zod";
import { AMBIANCES, LIMITES, OBJECTIFS, SECTEURS } from "../../src/lib/apercu.js";

const ids = <T extends string>(l: readonly { id: T }[]) => l.map((x) => x.id) as [T, ...T[]];
const texte = (max: number) => z.string().trim().min(1).max(max);
const couleur = z.string().regex(/^#[0-9a-fA-F]{6}$/);
const ambiance = z.enum(ids(AMBIANCES));

export const reponsesSchema = z.object({
  nom: texte(LIMITES.nom),
  secteur: z.enum(ids(SECTEURS)),
  activite: z.string().trim().max(LIMITES.activite),
  ville: z.string().trim().max(LIMITES.ville),
  difference: z.string().trim().max(LIMITES.difference),
  objectif: z.enum(ids(OBJECTIFS)),
  ambiance,
  couleur,
});

export const apercuSchema = z.object({
  accroche: texte(120),
  sousTitre: texte(300),
  bouton: texte(40),
  servicesTitre: texte(80),
  services: z.array(z.object({ titre: texte(80), texte: texte(300) })).min(2).max(6),
  aProposTitre: texte(120),
  aProposTexte: texte(900),
  atouts: z.array(texte(80)).min(1).max(5),
  infos: z.array(texte(120)).max(6),
  conclusionTitre: texte(120),
  conclusionTexte: texte(300),
  ambiance,
  couleur,
});

export const requeteSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("generer"),
    reponses: reponsesSchema,
    /** Pour une retouche : l'aperçu affiché et la demande du prospect */
    actuel: apercuSchema.optional(),
    consigne: z.string().trim().max(LIMITES.consigne).optional(),
  }),
  z.object({
    action: z.literal("enregistrer"),
    reponses: reponsesSchema,
    apercu: apercuSchema,
    logo: z
      .string()
      .max(150_000)
      .regex(/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/)
      .nullable(),
  }),
]);

const s = { type: "string" } as const;
const liste = { type: "array", items: s } as const;

/** Même forme que apercuSchema, au format attendu par l'API Claude. */
export const apercuJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: Object.keys(apercuSchema.shape),
  properties: {
    accroche: s,
    sousTitre: s,
    bouton: s,
    servicesTitre: s,
    services: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["titre", "texte"],
        properties: { titre: s, texte: s },
      },
    },
    aProposTitre: s,
    aProposTexte: s,
    atouts: liste,
    infos: liste,
    conclusionTitre: s,
    conclusionTexte: s,
    ambiance: { type: "string", enum: ids(AMBIANCES) },
    couleur: s,
  },
};
