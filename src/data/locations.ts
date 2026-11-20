export interface LocalPage {
  slug: string;
  place: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  nearby: string[];
  audiences: { title: string; text: string }[];
}

export const LOCAL_PAGES: LocalPage[] = [
  {
    slug: "creation-site-internet-sartrouville",
    place: "Sartrouville",
    h1: "Création de site internet à Sartrouville",
    seoTitle: "Création de site internet à Sartrouville (78500) | Meltech France",
    seoDescription:
      "Agence web à Sartrouville : création de site vitrine, e-commerce et application mobile pour commerçants, artisans et TPE. Rendez-vous sur place, devis gratuit.",
    intro: [
      "Meltech France est une agence web installée à Sartrouville. Nous accompagnons les commerçants, artisans, restaurateurs et TPE de la boucle de Seine dans leur présence en ligne : site vitrine, boutique en ligne, application mobile et référencement local.",
      "Travailler avec une agence proche de chez vous, c'est pouvoir se rencontrer, échanger de vive voix sur votre projet et avoir un interlocuteur unique, de la maquette à la maintenance.",
    ],
    nearby: [
      "Houilles",
      "Montesson",
      "Maisons-Laffitte",
      "Carrières-sur-Seine",
      "Le Mesnil-le-Roi",
      "Cormeilles-en-Parisis",
    ],
    audiences: [
      { title: "Commerces de proximité", text: "Un site clair avec horaires, plan d'accès et fiche Google à jour pour être trouvé par les habitants du quartier." },
      { title: "Restaurants & métiers de bouche", text: "Menu en ligne, réservation et commande à emporter pour remplir la salle et augmenter le panier moyen." },
      { title: "Artisans & services", text: "Un site qui génère des demandes de devis, avec vos réalisations et vos avis clients mis en avant." },
    ],
  },
  {
    slug: "creation-site-internet-yvelines",
    place: "les Yvelines",
    h1: "Agence web dans les Yvelines (78)",
    seoTitle: "Agence web Yvelines (78) — Création de site internet | Meltech France",
    seoDescription:
      "Création de sites internet et d'applications mobiles dans les Yvelines : Saint-Germain-en-Laye, Versailles, Poissy, Chatou… Agence basée à Sartrouville.",
    intro: [
      "Basée à Sartrouville, Meltech France réalise des sites internet et des applications pour les entreprises de tout le département des Yvelines. Nous nous déplaçons pour les rendez-vous importants et travaillons à distance le reste du temps, pour aller vite.",
      "Notre objectif : des sites rapides, bien référencés sur Google dans votre ville, et qui transforment vos visiteurs en clients.",
    ],
    nearby: [
      "Saint-Germain-en-Laye",
      "Versailles",
      "Poissy",
      "Chatou",
      "Le Vésinet",
      "Conflans-Sainte-Honorine",
      "Mantes-la-Jolie",
      "Rambouillet",
    ],
    audiences: [
      { title: "TPE & PME", text: "Un site professionnel qui inspire confiance, avec emails professionnels et hébergement inclus." },
      { title: "Indépendants & professions libérales", text: "Prise de rendez-vous en ligne, présentation de vos services et référencement local." },
      { title: "E-commerçants", text: "Une boutique en ligne performante avec paiement sécurisé et gestion des commandes." },
    ],
  },
];

export const getLocalPage = (slug: string) => LOCAL_PAGES.find((p) => p.slug === slug);
