import { Check, Palette, CreditCard, Wrench } from "lucide-react";
import BookCallButton from "@/components/BookCallButton";

const PACKS = [
  {
    name: "Starter",
    price: "690 €",
    installment: "ou 3 × 230 € sans frais",
    description: "Idéal pour une première présence en ligne professionnelle",
    features: [
      "Maquette offerte sous 48 h",
      "Site vitrine responsive (jusqu'à 5 pages)",
      "Design personnalisé selon votre marque",
      "Formulaire de contact et bouton WhatsApp",
      "Optimisation SEO de base + fiche Google",
      "Hébergement 1 an inclus",
      "2 emails professionnels",
      "3 mois de maintenance offerts",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "1 490 €",
    installment: "ou 3 × 496,67 € sans frais",
    description: "Pour les entreprises qui veulent générer des clients",
    features: [
      "Maquette offerte sous 48 h",
      "Site complet + espace client ou admin",
      "Design sur mesure premium",
      "SEO avancé, pages locales et statistiques",
      "Réservation, commande ou paiement en ligne",
      "Intégrations API & outils externes",
      "Formation à la gestion du site",
      "Hébergement 1 an + 10 emails professionnels",
      "3 mois de maintenance offerts",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "3 000 €",
    prefix: "dès",
    installment: "ou 3 × 1 000 € sans frais",
    description: "Site + application mobile, une solution complète et évolutive",
    features: [
      "Maquette offerte sous 48 h",
      "Site web + application mobile (iOS & Android)",
      "Design & UX/UI premium",
      "Back-office et fonctionnalités sur mesure",
      "Sécurisation avancée",
      "Formation complète de l'équipe",
      "Hébergement & support 1 an inclus",
      "3 mois de maintenance offerts",
    ],
    popular: false,
  },
];

const BADGES = [
  { icon: Palette, text: "Maquette offerte sous 48 h" },
  { icon: CreditCard, text: "Paiement en 3 fois sans frais" },
  { icon: Wrench, text: "3 mois de maintenance offerts" },
];

const Pricing = () => (
  <section id="tarifs" className="py-20 relative scroll-mt-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Nos <span className="text-gradient">tarifs</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Des packs clairs, payables en 3 fois. Vous voyez votre maquette avant
          de vous engager.
        </p>
        <ul className="mt-8 flex flex-col md:flex-row justify-center gap-3 md:gap-6">
          {BADGES.map(({ icon: Icon, text }) => (
            <li key={text} className="glass px-4 py-2 rounded-full text-sm inline-flex items-center gap-2 justify-center">
              <Icon className="w-4 h-4 text-primary" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {PACKS.map((pack) => (
          <div
            key={pack.name}
            className={`glass-card p-8 rounded-2xl relative animate-scale-in flex flex-col ${
              pack.popular ? "border-2 border-primary glow" : ""
            }`}
          >
            {pack.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="gradient-bg px-4 py-1 rounded-full text-white text-sm font-semibold whitespace-nowrap">
                  Le plus choisi
                </div>
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">{pack.name}</h3>
              <p className="text-sm text-muted-foreground">{pack.description}</p>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-2">
                {pack.prefix && <span className="text-muted-foreground">{pack.prefix}</span>}
                <span className="text-5xl font-bold text-gradient">{pack.price}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-2">{pack.installment}</div>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {pack.features.map((feature, i) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="glass p-1 rounded-full mt-0.5">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className={`text-sm ${i === 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <BookCallButton
              location="pricing"
              context={`Pack ${pack.name} (${pack.prefix ? "dès " : ""}${pack.price})`}
              variant={pack.popular ? "secondary" : "outline"}
              className="w-full"
            />
            <p className="text-xs text-center text-muted-foreground mt-3">
              Maintenance ensuite dès 50 €/mois, sans obligation
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;
