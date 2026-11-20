/** Informations de l'entreprise, centralisées (NAP identique partout = meilleur SEO local). */
export const SITE = {
  name: "Meltech France",
  url: "https://www.meltech.fr",
  email: "contact@meltech.fr",
  phoneDisplay: "+33 7 61 93 09 69",
  phoneHref: "tel:+33761930969",
  whatsapp: "https://wa.me/33761930969",
  streetAddress: "Rue Saint-Exupéry",
  postalCode: "78500",
  city: "Sartrouville",
  region: "Île-de-France",
  geo: { lat: 48.9451442, lng: 2.1773671 },
  /** Fiche Google Business Profile */
  googleBusiness: "https://maps.google.com/?cid=3445865598125489356",
  ogImage: "https://www.meltech.fr/og-image.jpg",
} as const;

/** Clé publique Web3Forms (conçue pour être exposée côté client). */
export const WEB3FORMS_KEY = "0fc3fd7e-3751-466f-9b3f-4ff92f348e4b";
