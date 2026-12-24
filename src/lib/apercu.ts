/**
 * Parcours « Créer votre site » : types, options et textes prêts à l'emploi.
 * Partagé par le navigateur et l'API (/api/apercu) : pas d'alias "@/" ni de React ici.
 */

export const SECTEURS = [
  { id: "restaurant", label: "Restaurant, traiteur, pâtisserie" },
  { id: "artisan", label: "Artisan, bâtiment" },
  { id: "beaute", label: "Beauté, bien-être" },
  { id: "commerce", label: "Commerce, boutique" },
  { id: "services", label: "Conseil, services" },
  { id: "autre", label: "Autre activité" },
] as const;
export type Secteur = (typeof SECTEURS)[number]["id"];

export const OBJECTIFS = [
  { id: "appels", label: "Recevoir des appels", bouton: "Nous appeler" },
  { id: "devis", label: "Recevoir des demandes de devis", bouton: "Demander un devis" },
  { id: "reservations", label: "Prendre des réservations", bouton: "Réserver" },
  { id: "commandes", label: "Vendre ou prendre des commandes", bouton: "Commander" },
] as const;
export type Objectif = (typeof OBJECTIFS)[number]["id"];

export const AMBIANCES = [
  { id: "chaleureux", label: "Chaleureux", description: "Tons crème, formes douces" },
  { id: "epure", label: "Épuré", description: "Blanc, clair, sans superflu" },
  { id: "premium", label: "Haut de gamme", description: "Fond sombre, élégant" },
  { id: "dynamique", label: "Dynamique", description: "Couleur franche, titres forts" },
] as const;
export type Ambiance = (typeof AMBIANCES)[number]["id"];

export const COULEURS = ["#B4532A", "#C2185B", "#2F6B4F", "#1F5FBF", "#5B3FD1", "#B8862B"];

export interface Reponses {
  nom: string;
  secteur: Secteur;
  activite: string;
  ville: string;
  difference: string;
  objectif: Objectif;
  ambiance: Ambiance;
  couleur: string;
}

export interface Apercu {
  accroche: string;
  sousTitre: string;
  bouton: string;
  servicesTitre: string;
  services: { titre: string; texte: string }[];
  aProposTitre: string;
  aProposTexte: string;
  atouts: string[];
  /** Horaires, zone, etc. : uniquement ce que le prospect a donné */
  infos: string[];
  conclusionTitre: string;
  conclusionTexte: string;
  ambiance: Ambiance;
  couleur: string;
}

export interface ApercuEnregistre {
  nom: string;
  secteur: Secteur;
  ville: string;
  logo: string | null;
  apercu: Apercu;
}

/** Longueurs maximales des champs saisis (formulaire et API). */
export const LIMITES = { nom: 60, activite: 120, ville: 60, difference: 400, consigne: 300 } as const;

const TEXTES: Record<Secteur, Pick<Apercu, "accroche" | "sousTitre" | "servicesTitre" | "services" | "atouts">> = {
  restaurant: {
    accroche: "Le plaisir commence à table",
    sousTitre: "Une cuisine préparée avec soin, à savourer sur place ou à emporter.",
    servicesTitre: "À la carte",
    services: [
      { titre: "Notre carte", texte: "Découvrez nos spécialités et nos suggestions du moment." },
      { titre: "À emporter", texte: "Commandez à l'avance et passez récupérer votre commande." },
      { titre: "Vos événements", texte: "Un repas de famille ou d'équipe ? Parlons de votre projet." },
    ],
    atouts: ["Une carte claire", "Un accueil attentif", "Une commande simple"],
  },
  artisan: {
    accroche: "Vos travaux, faits dans les règles",
    sousTitre: "Un interlocuteur qui vous écoute, du premier rendez-vous à la fin du chantier.",
    servicesTitre: "Nos interventions",
    services: [
      { titre: "Installation", texte: "Une mise en place soignée, adaptée à votre logement ou votre local." },
      { titre: "Rénovation", texte: "Nous redonnons vie à l'existant, étape par étape." },
      { titre: "Dépannage", texte: "Expliquez-nous le problème, nous cherchons la bonne solution." },
    ],
    atouts: ["Un devis détaillé", "Un chantier propre", "Un suivi clair"],
  },
  beaute: {
    accroche: "Prenez un moment pour vous",
    sousTitre: "Des soins choisis avec vous, dans un cadre pensé pour la détente.",
    servicesTitre: "Nos prestations",
    services: [
      { titre: "Soins sur mesure", texte: "Une prestation adaptée à vos envies et à vos besoins." },
      { titre: "Conseils", texte: "Nous prenons le temps d'échanger pour vous orienter." },
      { titre: "Offrir un soin", texte: "Faites plaisir à un proche avec un moment rien que pour lui." },
    ],
    atouts: ["Une écoute attentive", "Un cadre apaisant", "Un rendez-vous en quelques clics"],
  },
  commerce: {
    accroche: "Trouvez ce qui vous ressemble",
    sousTitre: "Une sélection choisie avec soin, et des conseils pour vous guider.",
    servicesTitre: "La boutique",
    services: [
      { titre: "Notre sélection", texte: "Des produits choisis un par un, à découvrir en boutique." },
      { titre: "Nouveautés", texte: "La sélection évolue au fil des saisons et des coups de cœur." },
      { titre: "Conseil", texte: "Une question, une hésitation ? Nous vous aidons à choisir." },
    ],
    atouts: ["Des produits choisis", "Des conseils honnêtes", "Un accueil personnel"],
  },
  services: {
    accroche: "Avancez avec le bon partenaire",
    sousTitre: "Un accompagnement clair, adapté à votre situation et à vos objectifs.",
    servicesTitre: "Notre accompagnement",
    services: [
      { titre: "Faire le point", texte: "Nous partons de votre situation et de vos priorités." },
      { titre: "Construire", texte: "Un plan d'action concret, que vous comprenez et validez." },
      { titre: "Suivre", texte: "Nous restons à vos côtés pour ajuster ce qui doit l'être." },
    ],
    atouts: ["Un langage clair", "Un contact direct", "Des étapes définies"],
  },
  autre: {
    accroche: "Bienvenue chez nous",
    sousTitre: "Découvrez notre activité et parlons de ce dont vous avez besoin.",
    servicesTitre: "Ce que nous proposons",
    services: [
      { titre: "Notre savoir-faire", texte: "Une activité exercée avec soin et attention." },
      { titre: "Sur mesure", texte: "Chaque demande est différente, nous nous adaptons à la vôtre." },
      { titre: "À votre écoute", texte: "Posez vos questions, nous vous répondons simplement." },
    ],
    atouts: ["Un contact direct", "Une réponse claire", "Un travail soigné"],
  },
};

/** Aperçu préparé sans IA : utilisé si l'IA est indisponible ou si la limite est atteinte. */
export function apercuDeBase(r: Reponses): Apercu {
  const t = TEXTES[r.secteur];
  return {
    ...t,
    bouton: OBJECTIFS.find((o) => o.id === r.objectif)!.bouton,
    aProposTitre: `${r.nom}${r.ville ? `, à ${r.ville}` : ""}`,
    aProposTexte: r.difference || r.activite || t.sousTitre,
    infos: r.ville ? [r.ville] : [],
    conclusionTitre: "Parlons-en",
    conclusionTexte: "Un message ou un appel suffit pour commencer.",
    ambiance: r.ambiance,
    couleur: r.couleur,
  };
}

/** Offre conseillée selon le métier et l'objectif. */
export function offreConseillee(r: Pick<Reponses, "secteur" | "objectif">) {
  const enLigne = r.objectif === "reservations" || r.objectif === "commandes";
  if (r.secteur === "restaurant")
    return {
      nom: "Pack Restaurant",
      prix: "dès 990 €",
      detail: "payable en 3 fois",
      pourquoi: "Site, menu avec QR code, réservation et commande en ligne, sans commission sur vos ventes.",
    };
  if (enLigne)
    return {
      nom: "Pack Pro",
      prix: "1 490 €",
      detail: "ou 3 × 496,67 € sans frais",
      pourquoi: "Il inclut la réservation, la commande ou le paiement en ligne, dont vous avez besoin.",
    };
  return {
    nom: "Pack Starter",
    prix: "690 €",
    detail: "ou 3 × 230 € sans frais",
    pourquoi: "Un site jusqu'à 5 pages avec formulaire de contact et bouton WhatsApp : l'essentiel pour être contacté.",
  };
}

const canal = (v: number) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (c: number[]) => 0.2126 * canal(c[0]) + 0.7152 * canal(c[1]) + 0.0722 * canal(c[2]);
const contraste = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/** Texte noir ou blanc, selon ce qui se lit le mieux sur la couleur choisie. */
export const texteSur = (hex: string) => {
  const l = luminance(rgb(hex));
  return contraste(l, 1) >= contraste(l, luminance([22, 20, 18])) ? "#FFFFFF" : "#161412";
};

/** Rapproche la couleur du noir ou du blanc jusqu'à ce qu'elle soit lisible sur le fond. */
export const couleurLisible = (hex: string, fond: string) => {
  const lf = luminance(rgb(fond));
  const cible = lf > 0.4 ? 0 : 255;
  let c = rgb(hex);
  for (let i = 0; i < 20 && contraste(luminance(c), lf) < 4.5; i++) {
    c = c.map((v) => Math.round(v + (cible - v) * 0.12));
  }
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};
