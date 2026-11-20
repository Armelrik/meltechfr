import shine from "@/assets/realisations/shine.webp";
import optimel from "@/assets/realisations/optimel.webp";
import vgh from "@/assets/realisations/vgh.webp";
import bic from "@/assets/realisations/bic.webp";
import barka from "@/assets/realisations/barka.webp";
import marieeve from "@/assets/realisations/marieeve.webp";
import orfin from "@/assets/realisations/orfin.webp";

export interface Realisation {
  name: string;
  sector: string;
  type: string;
  summary: string;
  url: string;
  image: string;
  tags: string[];
  /** Projet mis en avant (grande carte en tête de section) */
  featured?: boolean;
  /** Produit conçu et exploité par Meltech */
  inHouse?: boolean;
}

/**
 * Projets en ligne réalisés par Meltech.
 * ✏️ À compléter : ajoutez un résultat chiffré (« +40 % de commandes ») et une citation client
 * dès que vous l'avez — c'est ce qui convainc le plus.
 */
export const REALISATIONS: Realisation[] = [
  {
    name: "OrFin",
    sector: "Finance personnelle",
    type: "Application SaaS — notre projet phare",
    summary:
      "Conçue, développée et commercialisée par Meltech : une application de budget personnel qui calcule votre reste à vivre, anticipe vos dépenses et fonctionne par abonnement, avec essai gratuit de 14 jours. La preuve que nous savons construire, lancer et faire vivre un produit digital de A à Z.",
    url: "https://orfin.site",
    image: orfin,
    tags: ["SaaS", "Abonnement", "Tableaux de bord", "Paiement en ligne"],
    featured: true,
    inHouse: true,
  },
  {
    name: "Pâtisserie Shine",
    sector: "Restauration",
    type: "Site vitrine + commande en ligne",
    summary:
      "Boulangerie, pâtisserie, restaurant et traiteur : carte en ligne, précommande, page traiteur et espace d'administration.",
    url: "https://www.patisserieshine.com",
    image: shine,
    tags: ["Commande en ligne", "Menu", "Back-office"],
  },
  {
    name: "OPTIMEL Solutions Group",
    sector: "Conseil & formation",
    type: "Site institutionnel",
    summary:
      "Site multi-pôles pour un cabinet de conseil : présentation des expertises, académie de formation et inscriptions.",
    url: "https://www.optimelsolutions.com",
    image: optimel,
    tags: ["Multi-pages", "Inscriptions", "Institutionnel"],
  },
  {
    name: "VGH Burkina",
    sector: "Agriculture",
    type: "Site vitrine & catalogue",
    summary:
      "Serres tunnel et climat contrôlé : catalogue avec prix, étude, livraison et pose présentés de façon claire.",
    url: "https://www.vghburkina.com",
    image: vgh,
    tags: ["Catalogue", "Prix", "Génération de leads"],
  },
  {
    name: "BARKA SARL",
    sector: "Immobilier",
    type: "Plateforme d'annonces",
    summary:
      "Biens à vendre et à louer avec photos, carte interactive, visites immersives et suivi du projet immobilier.",
    url: "https://barka-ten.vercel.app",
    image: barka,
    tags: ["Annonces", "Carte", "Visites 360°"],
  },
  {
    name: "B.I.C. — Batix Ingénierie Concept",
    sector: "BTP",
    type: "Site vitrine",
    summary:
      "Accompagnement de la diaspora pour l'achat de terrain sécurisé et la construction clé en main.",
    url: "https://bic-btp.vercel.app",
    image: bic,
    tags: ["Vitrine", "Prise de contact"],
  },
  {
    name: "Marie-Ève Gahié",
    sector: "Sport",
    type: "Site officiel d'athlète",
    summary:
      "Site officiel de la championne du monde de judo 2019 : palmarès, partenaires, galerie et actualités.",
    url: "https://marie-eve.vercel.app",
    image: marieeve,
    tags: ["Personnalité", "Galerie", "Partenaires"],
  },
];
