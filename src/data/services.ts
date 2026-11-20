import {
  Globe,
  Smartphone,
  Package,
  Wrench,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import service1 from "@/assets/service1.webp";
import service2 from "@/assets/service2.webp";
import service3 from "@/assets/service3.webp";
import service4 from "@/assets/service4.webp";
import serviceSupport from "@/assets/service-support.webp";

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  /** Phrase courte pour les cartes de l'accueil */
  short: string;
  description: string;
  image: string;
  features: string[];
  examples: string[];
  /** Valeur pré-remplie dans le formulaire de contact */
  projectType: string;
  seoTitle: string;
  seoDescription: string;
  /** Contenu éditorial des pages détaillées */
  intro: string[];
  steps: { title: string; text: string }[];
  priceFrom: string;
  faq: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: "creation-site-web",
    icon: Globe,
    title: "Création de sites web",
    short:
      "Sites vitrines, e-commerce, landing pages… Votre présence en ligne sur mesure.",
    description:
      "Sites vitrines, e-commerce, landing pages : nous créons votre présence en ligne sur mesure avec des technologies modernes, rapides et bien référencées.",
    image: service1,
    features: [
      "Design responsive et moderne",
      "Optimisation SEO",
      "Performance et rapidité",
      "Sécurité (HTTPS, sauvegardes)",
      "Intégrations API",
      "Espace d'administration",
      "Multi-langues",
      "Statistiques de visites",
    ],
    examples: [
      "Sites vitrines",
      "E-commerce / boutiques en ligne",
      "Landing pages",
      "Sites de restaurant avec commande",
    ],
    projectType: "Site web",
    seoTitle: "Création de site internet sur mesure | Meltech France (78)",
    seoDescription:
      "Création de site vitrine, e-commerce ou landing page à Sartrouville et en Île-de-France. Design sur mesure, SEO, hébergement et maintenance. Dès 190 €.",
    intro: [
      "Un site internet n'est utile que s'il vous apporte des clients. Nous concevons des sites rapides, lisibles sur mobile et pensés pour transformer les visiteurs en demandes de devis, en réservations ou en commandes.",
      "Chaque site est développé sur mesure, avec des technologies modernes : pas de thème générique, pas d'extensions lourdes. Vous obtenez un site qui charge vite, bien référencé sur Google et facile à faire évoluer.",
    ],
    steps: [
      { title: "Échange", text: "Nous définissons ensemble vos objectifs, vos clients et le contenu du site." },
      { title: "Maquette", text: "Vous validez le design avant le développement." },
      { title: "Développement", text: "Intégration, formulaires, SEO, tests sur mobile et ordinateur." },
      { title: "Mise en ligne", text: "Nom de domaine, hébergement, emails professionnels, puis suivi." },
    ],
    priceFrom: "190 €",
    faq: [
      {
        q: "Combien de temps faut-il pour créer un site vitrine ?",
        a: "Comptez en général 1 à 3 semaines selon le nombre de pages et la disponibilité de vos contenus (textes, photos).",
      },
      {
        q: "L'hébergement et le nom de domaine sont-ils inclus ?",
        a: "Oui, l'hébergement est inclus la première année dans nos packs, ainsi que la création d'adresses email professionnelles.",
      },
      {
        q: "Pourrai-je modifier mon site moi-même ?",
        a: "Oui. Selon le pack, nous mettons en place un espace d'administration et nous vous formons à son utilisation.",
      },
    ],
  },
  {
    slug: "application-mobile",
    icon: Smartphone,
    title: "Applications mobiles",
    short:
      "Apps iOS et Android natives ou cross-platform pour atteindre vos utilisateurs partout.",
    description:
      "Développement d'applications iOS et Android, natives ou cross-platform, pour atteindre vos clients directement sur leur téléphone.",
    image: service4,
    features: [
      "iOS & Android",
      "React Native / Flutter",
      "UI/UX pensée mobile",
      "Notifications push",
      "Mode hors ligne",
      "Géolocalisation",
      "Paiements in-app",
      "Synchronisation cloud",
    ],
    examples: [
      "Apps de commande et livraison",
      "Apps de réservation",
      "E-commerce mobile",
      "Outils internes",
    ],
    projectType: "Application mobile",
    seoTitle: "Développement d'application mobile iOS & Android | Meltech France",
    seoDescription:
      "Création d'applications mobiles iOS et Android sur mesure : commande, réservation, fidélité, outils métier. Agence basée à Sartrouville (78).",
    intro: [
      "Une application mobile vous place directement dans la poche de vos clients : notifications, commande en deux clics, programme de fidélité… Nous développons des apps iOS et Android à partir d'une seule base de code pour maîtriser votre budget.",
      "De la maquette à la publication sur l'App Store et Google Play, nous gérons tout le projet, back-office compris.",
    ],
    steps: [
      { title: "Cadrage", text: "Fonctionnalités prioritaires, parcours utilisateur, budget." },
      { title: "Prototype", text: "Maquettes interactives à tester avant le développement." },
      { title: "Développement", text: "Application, back-office et API, avec des versions de test régulières." },
      { title: "Publication", text: "Mise en ligne sur les stores, puis maintenance et évolutions." },
    ],
    priceFrom: "1 000 €",
    faq: [
      {
        q: "Faut-il développer deux applications pour iOS et Android ?",
        a: "Non. Nous utilisons des technologies cross-platform (React Native, Flutter) qui produisent les deux versions à partir d'un seul code.",
      },
      {
        q: "Vous occupez-vous de la publication sur les stores ?",
        a: "Oui, nous préparons les fiches App Store et Google Play et gérons la soumission.",
      },
    ],
  },
  {
    slug: "pack-site-application",
    icon: Package,
    title: "Pack Site + App",
    short: "Solution complète pour une expérience digitale unifiée et cohérente.",
    description:
      "Une solution complète, site web et application mobile, pour une expérience cohérente sur tous les supports, avec un back-office unique.",
    image: service3,
    features: [
      "Design unifié web & mobile",
      "Backend partagé",
      "Synchronisation temps réel",
      "Gestion centralisée",
      "Multi-plateforme",
      "Déploiement coordonné",
      "Formation complète",
      "Maintenance globale",
    ],
    examples: ["Restaurants avec commande", "Marketplaces", "Plateformes de réservation", "Services SaaS"],
    projectType: "Pack Site + App",
    seoTitle: "Pack site web + application mobile | Meltech France",
    seoDescription:
      "Site internet et application mobile iOS/Android avec un back-office unique. Idéal pour restaurants, commerces et plateformes de réservation.",
    intro: [
      "Votre site attire de nouveaux clients, votre application les fidélise. Avec le pack Site + App, les deux partagent la même base de données : un seul back-office pour gérer vos produits, commandes ou réservations.",
    ],
    steps: [
      { title: "Cadrage", text: "Parcours client sur le web et sur mobile." },
      { title: "Design", text: "Une identité cohérente sur tous les supports." },
      { title: "Développement", text: "Back-office, site et application en parallèle." },
      { title: "Lancement", text: "Mise en ligne coordonnée et formation de votre équipe." },
    ],
    priceFrom: "1 000 €",
    faq: [
      {
        q: "Puis-je commencer par le site et ajouter l'application plus tard ?",
        a: "Oui, nous concevons le site pour qu'une application puisse s'y brancher ensuite sans tout refaire.",
      },
    ],
  },
  {
    slug: "maintenance-support",
    icon: Wrench,
    title: "Maintenance & Support",
    short: "Votre projet reste performant et sécurisé avec notre support technique continu.",
    description:
      "Votre site ou application reste performant, sécurisé et à jour grâce à notre support technique continu.",
    image: serviceSupport,
    features: [
      "Mises à jour régulières",
      "Surveillance de disponibilité",
      "Sauvegardes automatiques",
      "Corrections de bugs",
      "Optimisations de performance",
      "Support technique dédié",
      "Petites évolutions",
      "Rapport mensuel",
    ],
    examples: ["Maintenance préventive", "Support technique", "Mises à jour de sécurité", "Évolutions continues"],
    projectType: "Maintenance",
    seoTitle: "Maintenance de site web et d'application | Meltech France",
    seoDescription:
      "Maintenance, sauvegardes, sécurité et petites évolutions de votre site ou application. 3 mois offerts avec nos packs, puis dès 50 €/mois.",
    intro: [
      "Un site non maintenu devient lent, vulnérable et finit par perdre sa place sur Google. Nos formules de maintenance vous libèrent de la technique : nous surveillons, sauvegardons, mettons à jour et corrigeons.",
      "Les 3 premiers mois sont offerts avec chaque pack. Ensuite, un abonnement simple, sans engagement de longue durée.",
    ],
    steps: [
      { title: "Audit", text: "État des lieux de votre site ou application." },
      { title: "Mise à niveau", text: "Corrections, mises à jour et sauvegardes." },
      { title: "Suivi", text: "Surveillance continue et intervention rapide." },
      { title: "Rapport", text: "Un point régulier sur l'état et les évolutions." },
    ],
    priceFrom: "50 €/mois",
    faq: [
      {
        q: "Prenez-vous en charge un site que vous n'avez pas créé ?",
        a: "Oui, après un audit rapide pour évaluer son état et les technologies utilisées.",
      },
    ],
  },
  {
    slug: "formation",
    icon: GraduationCap,
    title: "Formation",
    short: "Prenez en main vos outils digitaux avec nos formations personnalisées.",
    description:
      "Prenez en main vos outils digitaux avec des formations personnalisées, adaptées à votre équipe et à votre niveau.",
    image: service2,
    features: [
      "Formation sur mesure",
      "Présentiel ou à distance",
      "Documentation complète",
      "Supports de cours",
      "Exercices pratiques",
      "Suivi post-formation",
    ],
    examples: ["Prise en main de votre site", "Gestion des contenus", "Réseaux sociaux et Google", "Bonnes pratiques digitales"],
    projectType: "Formation",
    seoTitle: "Formation aux outils digitaux | Meltech France",
    seoDescription:
      "Formations personnalisées pour gérer votre site, vos contenus et votre présence en ligne. En présentiel en Île-de-France ou à distance.",
    intro: [
      "Être autonome sur son site et ses outils, c'est gagner du temps et de l'argent. Nos formations partent de vos outils réels et de vos besoins concrets.",
    ],
    steps: [
      { title: "Diagnostic", text: "Votre niveau et vos objectifs." },
      { title: "Programme", text: "Un contenu adapté à vos outils." },
      { title: "Session", text: "En présentiel ou à distance, avec des exercices pratiques." },
      { title: "Suivi", text: "Documentation et réponses à vos questions après la formation." },
    ],
    priceFrom: "Sur devis",
    faq: [
      {
        q: "Les formations ont-elles lieu sur place ?",
        a: "Oui en Île-de-France, ou à distance en visioconférence partout ailleurs.",
      },
    ],
  },
];

export const getService = (slug?: string) => SERVICES.find((s) => s.slug === slug);
