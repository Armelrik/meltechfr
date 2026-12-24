import {
  Globe,
  Smartphone,
  Package,
  Wrench,
  GraduationCap,
  MapPin,
  UtensilsCrossed,
  Bot,
  Workflow,
  RefreshCw,
  Megaphone,
  type LucideIcon,
} from "lucide-react";
import service1 from "@/assets/service1.webp";
import service2 from "@/assets/service2.webp";
import service3 from "@/assets/service3.webp";
import service4 from "@/assets/service4.webp";
import serviceSupport from "@/assets/service-support.webp";

export type ServiceCategory = "creer" | "clients" | "temps";

export interface Service {
  slug: string;
  /** Besoin auquel répond le service (voir BESOINS) */
  category: ServiceCategory;
  icon: LucideIcon;
  title: string;
  /** Phrase courte pour les cartes de l'accueil */
  short: string;
  description: string;
  /** Facultatif : sans image, une carte dégradée avec l'icône est affichée */
  image?: string;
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
    category: "creer",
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
      "Création de site vitrine, e-commerce ou landing page sur mesure : design, SEO, hébergement et maintenance. Dès 690 €, payable en 3 fois. Maquette offerte sous 48 h.",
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
    priceFrom: "690 €",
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
    category: "creer",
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
      "Création d'applications mobiles iOS et Android sur mesure : commande, réservation, fidélité, outils métier. Sur devis, paiement en 3 fois.",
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
    priceFrom: "Sur devis",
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
    category: "creer",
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
      "Site internet et application mobile iOS/Android avec un back-office unique. Dès 3 000 €, payable en 3 fois. Idéal pour restaurants, commerces et plateformes de réservation.",
    intro: [
      "Votre site attire de nouveaux clients, votre application les fidélise. Avec le pack Site + App, les deux partagent la même base de données : un seul back-office pour gérer vos produits, commandes ou réservations.",
    ],
    steps: [
      { title: "Cadrage", text: "Parcours client sur le web et sur mobile." },
      { title: "Design", text: "Une identité cohérente sur tous les supports." },
      { title: "Développement", text: "Back-office, site et application en parallèle." },
      { title: "Lancement", text: "Mise en ligne coordonnée et formation de votre équipe." },
    ],
    priceFrom: "3 000 €",
    faq: [
      {
        q: "Puis-je commencer par le site et ajouter l'application plus tard ?",
        a: "Oui, nous concevons le site pour qu'une application puisse s'y brancher ensuite sans tout refaire.",
      },
    ],
  },
  {
    slug: "maintenance-support",
    category: "temps",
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
    category: "temps",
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
      "Formations personnalisées pour gérer votre site, vos contenus et votre présence en ligne. En présentiel ou à distance.",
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
  {
    slug: "fiche-google-referencement-local",
    category: "clients",
    icon: MapPin,
    title: "Fiche Google & SEO local",
    short: "Apparaissez en tête sur Google Maps quand on cherche votre métier près de chez vous.",
    description:
      "Création et optimisation de votre fiche Google Business Profile, pages locales et collecte d'avis : soyez trouvé par les clients de votre zone.",
    features: [
      "Création ou reprise de la fiche Google",
      "Catégories, services et horaires optimisés",
      "Photos et publications régulières",
      "Stratégie de collecte d'avis",
      "Réponses aux avis",
      "Pages locales sur votre site",
      "Cohérence nom / adresse / téléphone",
      "Rapport mensuel de visibilité",
    ],
    examples: ["Commerces de proximité", "Restaurants", "Artisans", "Professions libérales"],
    projectType: "Fiche Google & SEO local",
    seoTitle: "Fiche Google Business & référencement local | Meltech France",
    seoDescription:
      "Optimisation de fiche Google Business Profile, avis clients et SEO local pour apparaître sur Google Maps. Mise en place puis suivi dès 49 €/mois.",
    intro: [
      "Quand un client cherche « restaurant près de moi » ou « plombier + votre ville », Google affiche d'abord trois fiches sur une carte. Être dans ces trois résultats, c'est recevoir des appels sans payer de publicité.",
      "Nous créons ou reprenons votre fiche, l'optimisons, l'alimentons chaque mois et mettons en place un système simple pour obtenir des avis de vos clients satisfaits.",
    ],
    steps: [
      { title: "Audit", text: "État de votre fiche et de vos concurrents sur Google Maps." },
      { title: "Optimisation", text: "Catégories, description, services, photos, horaires." },
      { title: "Avis", text: "Un lien et un QR code pour que vos clients laissent un avis en 30 secondes." },
      { title: "Suivi", text: "Publications mensuelles et rapport : vues, appels, itinéraires." },
    ],
    priceFrom: "49 €/mois",
    faq: [
      { q: "Combien de temps pour voir des résultats ?", a: "Les premiers effets apparaissent souvent en quelques semaines ; le référencement local se construit ensuite mois après mois, notamment grâce aux avis." },
      { q: "J'ai déjà une fiche Google, pouvez-vous la reprendre ?", a: "Oui, vous nous ajoutez comme gestionnaire et nous l'optimisons sans perdre vos avis existants." },
    ],
  },
  {
    slug: "pack-restaurant",
    category: "creer",
    icon: UtensilsCrossed,
    title: "Pack Restaurant",
    short: "Site, menu QR code, réservation et commande en ligne : tout pour remplir votre salle.",
    description:
      "Une solution clé en main pour les restaurants, boulangeries et traiteurs : site, menu en ligne avec QR code, réservation et commande à emporter.",
    features: [
      "Site vitrine aux couleurs du restaurant",
      "Menu en ligne avec QR code pour les tables",
      "Réservation de table",
      "Commande à emporter / click & collect",
      "Paiement en ligne",
      "Mise à jour du menu en autonomie",
      "Fiche Google optimisée",
      "Intégration Instagram",
    ],
    examples: ["Restaurants", "Pâtisseries & boulangeries", "Traiteurs", "Food trucks"],
    projectType: "Pack Restaurant",
    seoTitle: "Site internet pour restaurant avec commande en ligne | Meltech France",
    seoDescription:
      "Pack Restaurant : site, menu QR code, réservation et commande en ligne sans commission. Dès 990 €, payable en 3 fois. Maquette offerte sous 48 h.",
    intro: [
      "Les plateformes de livraison prennent jusqu'à 30 % de commission sur chaque commande. Avec votre propre site de commande, ce sont vos clients et votre marge.",
      "Notre Pack Restaurant réunit tout ce dont un établissement a besoin : une vitrine qui donne faim, un menu toujours à jour, la réservation et la commande à emporter. C'est ce que nous avons réalisé pour la Pâtisserie Shine.",
    ],
    steps: [
      { title: "Appel de 15 min", text: "Votre carte, votre fonctionnement, vos objectifs." },
      { title: "Maquette 48 h", text: "Vous voyez votre futur site avant de vous engager." },
      { title: "Mise en place", text: "Menu, photos, réservation, commande et paiement." },
      { title: "Lancement", text: "QR codes pour les tables, fiche Google, formation de l'équipe." },
    ],
    priceFrom: "990 €",
    faq: [
      { q: "Y a-t-il une commission sur les commandes ?", a: "Non. Contrairement aux plateformes de livraison, nous ne prenons aucune commission sur vos ventes." },
      { q: "Puis-je modifier mon menu moi-même ?", a: "Oui, depuis un espace d'administration simple, y compris sur téléphone." },
    ],
  },
  {
    slug: "chatbot-ia-whatsapp",
    category: "temps",
    icon: Bot,
    title: "Chatbot IA & WhatsApp",
    short: "Un assistant qui répond à vos clients 24h/24 et prend les rendez-vous à votre place.",
    description:
      "Un assistant basé sur l'intelligence artificielle, sur votre site ou sur WhatsApp, qui répond aux questions fréquentes, qualifie les demandes et prend les rendez-vous.",
    features: [
      "Entraîné sur vos informations (tarifs, horaires, services)",
      "Sur votre site et/ou WhatsApp",
      "Prise de rendez-vous automatique",
      "Qualification des prospects",
      "Transfert vers un humain si besoin",
      "Historique des conversations",
      "Mises à jour des réponses",
      "Statistiques mensuelles",
    ],
    examples: ["FAQ clients", "Prise de rendez-vous", "Suivi de commande", "Pré-qualification de devis"],
    projectType: "Chatbot IA & WhatsApp",
    seoTitle: "Chatbot IA pour site web et WhatsApp | Meltech France",
    seoDescription:
      "Chatbot intelligent sur votre site ou WhatsApp : réponses 24h/24, prise de rendez-vous et qualification des prospects. Mise en place puis abonnement mensuel.",
    intro: [
      "Vos clients posent souvent les mêmes questions : horaires, prix, disponibilités. Un chatbot IA y répond instantanément, de jour comme de nuit, et vous transmet uniquement les demandes qui méritent votre attention.",
      "Nous le configurons avec vos propres informations et vous gardez la main : vous validez les réponses et pouvez reprendre la conversation à tout moment.",
    ],
    steps: [
      { title: "Collecte", text: "Questions fréquentes, tarifs, process de réservation." },
      { title: "Configuration", text: "Paramétrage de l'assistant et de son ton." },
      { title: "Tests", text: "Vous testez et validez les réponses avant la mise en ligne." },
      { title: "Suivi", text: "Amélioration continue à partir des vraies conversations." },
    ],
    priceFrom: "490 € + 39 €/mois",
    faq: [
      { q: "Le chatbot peut-il dire n'importe quoi ?", a: "Il est limité à vos informations et vous transfère la conversation dès qu'il ne connaît pas la réponse." },
      { q: "Fonctionne-t-il avec mon numéro WhatsApp ?", a: "Oui, via WhatsApp Business ; nous vous accompagnons dans la configuration." },
    ],
  },
  {
    slug: "automatisations",
    category: "temps",
    icon: Workflow,
    title: "Automatisations",
    short: "Devis, relances, factures, CRM : on automatise les tâches qui vous font perdre du temps.",
    description:
      "Automatisation de vos tâches répétitives : devis, relances, factures, synchronisation entre vos outils. Moins d'administratif, plus de temps pour vos clients.",
    features: [
      "Devis et factures générés automatiquement",
      "Relances clients programmées",
      "Formulaires reliés à votre CRM ou tableur",
      "Notifications (email, SMS, WhatsApp)",
      "Synchronisation entre vos outils",
      "Tableaux de bord",
      "Documentation des scénarios",
      "Maintenance des automatisations",
    ],
    examples: ["Suivi des prospects", "Relances d'impayés", "Prise de commande", "Reporting automatique"],
    projectType: "Automatisations",
    seoTitle: "Automatisation des tâches pour TPE (devis, CRM, relances) | Meltech France",
    seoDescription:
      "Automatisez devis, relances, factures et suivi des prospects avec n8n, Make ou du sur-mesure. Gagnez des heures chaque semaine. Dès 500 €.",
    intro: [
      "Copier un contact d'un formulaire vers un tableur, relancer un devis, envoyer une facture… Ces tâches prennent des heures chaque semaine. Nous les automatisons avec des outils fiables (n8n, Make) ou du développement sur mesure.",
    ],
    steps: [
      { title: "Cartographie", text: "On liste vos tâches répétitives et le temps qu'elles prennent." },
      { title: "Priorisation", text: "On commence par ce qui vous fait gagner le plus." },
      { title: "Mise en place", text: "Scénarios automatisés, testés sur vos vrais cas." },
      { title: "Suivi", text: "Surveillance et ajustements au fil du temps." },
    ],
    priceFrom: "500 €",
    faq: [
      { q: "Dois-je changer d'outils ?", a: "Rarement : nous connectons d'abord les outils que vous utilisez déjà (Gmail, Google Sheets, votre CRM, votre logiciel de facturation…)." },
    ],
  },
  {
    slug: "abonnement-site-tout-compris",
    category: "creer",
    icon: RefreshCw,
    title: "Abonnement site tout compris",
    short: "Votre site, l'hébergement, la maintenance et les modifications, pour un prix mensuel fixe.",
    description:
      "Un site professionnel sans gros investissement de départ : création, hébergement, maintenance, sécurité et modifications inclus dans un abonnement mensuel.",
    features: [
      "Création du site incluse",
      "Hébergement et nom de domaine",
      "Emails professionnels",
      "Maintenance et sécurité",
      "Modifications mensuelles incluses",
      "Sauvegardes automatiques",
      "Support prioritaire",
      "Évolutions selon la formule",
    ],
    examples: ["Essentiel : 59 €/mois", "Pro : 99 €/mois", "Premium : 149 €/mois"],
    projectType: "Abonnement site tout compris",
    seoTitle: "Site internet en abonnement mensuel tout compris | Meltech France",
    seoDescription:
      "Site internet professionnel sans apport : création, hébergement, maintenance et modifications inclus. De 59 à 149 €/mois selon la formule.",
    intro: [
      "Vous voulez un site professionnel sans sortir une grosse somme d'un coup ? L'abonnement tout compris lisse le coût dans le temps et vous libère de toute la technique.",
      "Trois formules selon vos besoins : Essentiel (59 €/mois) pour un site vitrine, Pro (99 €/mois) avec plus de pages et de modifications, Premium (149 €/mois) avec fonctionnalités avancées et suivi SEO.",
    ],
    steps: [
      { title: "Appel de 15 min", text: "On choisit ensemble la formule adaptée." },
      { title: "Maquette 48 h", text: "Vous validez le design de votre site." },
      { title: "Mise en ligne", text: "Site, domaine et emails opérationnels." },
      { title: "Au quotidien", text: "Vous demandez vos modifications, on s'occupe du reste." },
    ],
    priceFrom: "59 €/mois",
    faq: [
      { q: "Y a-t-il une durée d'engagement ?", a: "Oui, une durée minimale d'engagement s'applique selon la formule ; elle est indiquée clairement dans le devis." },
      { q: "Le site m'appartient-il ?", a: "Les conditions de rachat du site en fin d'engagement sont précisées dans le devis." },
    ],
  },
  {
    slug: "gestion-publicite-google-meta",
    category: "clients",
    icon: Megaphone,
    title: "Publicité Google & Meta",
    short: "Des campagnes Google Ads, Facebook et Instagram pilotées pour générer des appels et des ventes.",
    description:
      "Création et pilotage de vos campagnes Google Ads et Meta Ads (Facebook, Instagram), avec suivi des conversions et optimisation chaque mois.",
    features: [
      "Stratégie et ciblage",
      "Création des annonces et visuels",
      "Google Ads (recherche, Maps)",
      "Meta Ads (Facebook, Instagram)",
      "Suivi des conversions (appels, formulaires)",
      "Optimisation continue",
      "Pages d'atterrissage dédiées",
      "Rapport mensuel clair",
    ],
    examples: ["Génération d'appels", "Promotion d'une offre", "Lancement d'activité", "Recrutement"],
    projectType: "Publicité Google & Meta",
    seoTitle: "Gestion de campagnes Google Ads et Meta Ads | Meltech France",
    seoDescription:
      "Pilotage de vos publicités Google Ads, Facebook et Instagram avec suivi des conversions. Dès 250 €/mois hors budget publicitaire.",
    intro: [
      "Un bon site ne suffit pas toujours : la publicité permet d'obtenir des demandes dès la première semaine. Nous créons vos campagnes, suivons chaque appel et chaque formulaire, et ajustons pour baisser votre coût par client.",
    ],
    steps: [
      { title: "Objectif", text: "Appels, devis, ventes : on définit ce qui compte pour vous." },
      { title: "Mise en place", text: "Comptes, suivi des conversions, annonces, page d'atterrissage." },
      { title: "Lancement", text: "Campagnes en ligne avec un budget maîtrisé." },
      { title: "Optimisation", text: "Ajustements hebdomadaires et rapport mensuel." },
    ],
    priceFrom: "250 €/mois",
    faq: [
      { q: "Le budget publicitaire est-il inclus ?", a: "Non, il est payé directement à Google ou Meta. Nous vous conseillons un budget adapté à votre objectif." },
    ],
  },
];

export const getService = (slug?: string) => SERVICES.find((s) => s.slug === slug);

/** « dès 690 € », ou « Sur devis » */
export const prixAffiche = (s: Service) =>
  s.priceFrom === "Sur devis" ? s.priceFrom : `dès ${s.priceFrom}`;

/** Offre phare, présentée à part des trois besoins. */
export const PACK_RESTAURANT = getService("pack-restaurant")!;

const pour = (c: ServiceCategory) =>
  SERVICES.filter((s) => s.category === c && s !== PACK_RESTAURANT);

export const BESOINS = [
  {
    id: "creer",
    titre: "Créer mon site",
    texte: "Un site ou une application, à payer en 3 fois ou en abonnement.",
    icon: Globe,
    services: pour("creer"),
  },
  {
    id: "clients",
    titre: "Trouver des clients",
    texte: "Être visible sur Google et les réseaux quand on vous cherche.",
    icon: Megaphone,
    services: pour("clients"),
  },
  {
    id: "temps",
    titre: "Gagner du temps",
    texte: "Laisser la technique et les tâches répétitives à d'autres.",
    icon: Workflow,
    services: pour("temps"),
  },
];
