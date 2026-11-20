/** Suggestions de fonctionnalités selon les mots-clés saisis par le prospect. */
const RULES: { keywords: string[]; suggestions: string[] }[] = [
  {
    keywords: ["e-commerce", "ecommerce", "vente", "vendre", "boutique", "produit"],
    suggestions: ["Paiement en ligne sécurisé", "Gestion de stock", "Livraison et retrait en magasin"],
  },
  {
    keywords: ["restaurant", "pâtisserie", "patisserie", "boulangerie", "traiteur", "menu"],
    suggestions: ["Menu en ligne avec QR code", "Commande en ligne / click & collect", "Réservation de table"],
  },
  {
    keywords: ["blog", "article", "contenu", "actualité"],
    suggestions: ["Espace de publication d'articles", "Optimisation SEO des contenus", "Newsletter"],
  },
  {
    keywords: ["appli", "mobile", "ios", "android"],
    suggestions: ["Version iOS et Android", "Notifications push", "Mode hors ligne"],
  },
  {
    keywords: ["réservation", "reservation", "rendez-vous", "rdv", "booking"],
    suggestions: ["Calendrier de disponibilités", "Confirmation automatique", "Rappels par email ou SMS"],
  },
  {
    keywords: ["immobilier", "agence", "location", "biens"],
    suggestions: ["Catalogue de biens avec filtres", "Carte interactive", "Formulaire de visite"],
  },
  {
    keywords: ["google", "visibilité", "visibilite", "référencement", "referencement", "seo"],
    suggestions: ["Fiche Google Business optimisée", "Pages locales par ville", "Collecte d'avis clients"],
  },
  {
    keywords: ["chatbot", "intelligence artificielle", " ia ", " ia,", "whatsapp", "assistant virtuel"],
    suggestions: ["Chatbot IA sur le site", "Réponses automatiques WhatsApp", "Prise de rendez-vous automatique"],
  },
  {
    keywords: ["devis", "facture", "relance", "crm", "automatis", "excel"],
    suggestions: ["Devis et factures automatiques", "Relances clients automatiques", "Synchronisation avec votre CRM"],
  },
  {
    keywords: ["publicit", "google ads", "instagram", "facebook", "meta ads"],
    suggestions: ["Campagnes Google Ads", "Publicités Meta (Facebook / Instagram)", "Suivi des conversions"],
  },
];

export function suggestFeatures(text: string): string[] {
  const t = ` ${text.toLowerCase()} `;
  return Array.from(
    new Set(
      RULES.filter((r) => r.keywords.some((k) => t.includes(k))).flatMap((r) => r.suggestions),
    ),
  );
}
