import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Lightbulb, Send, Check } from "lucide-react";
import { toast } from "sonner";
import { submitLead } from "@/lib/leads";

/** Suggestions de fonctionnalités selon les mots-clés saisis. */
const RULES: { keywords: string[]; suggestions: string[] }[] = [
  {
    keywords: ["e-commerce", "ecommerce", "vente", "vendre", "boutique", "produit"],
    suggestions: [
      "Paiement en ligne sécurisé",
      "Gestion de stock",
      "Livraison et retrait en magasin",
    ],
  },
  {
    keywords: ["restaurant", "pâtisserie", "patisserie", "boulangerie", "traiteur", "menu"],
    suggestions: [
      "Menu en ligne avec QR code",
      "Commande en ligne / click & collect",
      "Réservation de table",
    ],
  },
  {
    keywords: ["blog", "article", "contenu", "actualité"],
    suggestions: [
      "Espace de publication d'articles",
      "Optimisation SEO des contenus",
      "Newsletter",
    ],
  },
  {
    keywords: ["app", "mobile", "application"],
    suggestions: ["Version iOS et Android", "Notifications push", "Mode hors ligne"],
  },
  {
    keywords: ["réservation", "reservation", "rendez-vous", "rdv", "booking"],
    suggestions: [
      "Calendrier de disponibilités",
      "Confirmation automatique",
      "Rappels par email ou SMS",
    ],
  },
  {
    keywords: ["immobilier", "agence", "location", "biens"],
    suggestions: ["Catalogue de biens avec filtres", "Carte interactive", "Formulaire de visite"],
  },
];

const ProjectAssistant = () => {
  const [description, setDescription] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const text = description.toLowerCase();
  const suggestions = Array.from(
    new Set(
      RULES.filter((r) => r.keywords.some((k) => text.includes(k))).flatMap(
        (r) => r.suggestions,
      ),
    ),
  );

  const toggle = (s: string) =>
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !name.trim() || !email.trim()) {
      toast.error("Indiquez votre besoin, votre nom et votre email");
      return;
    }
    setIsSubmitting(true);
    try {
      const ok = await submitLead({
        name,
        email,
        phone,
        projectType: "Assistant projet",
        description:
          description +
          (selected.length
            ? `\n\nFonctionnalités souhaitées :\n- ${selected.join("\n- ")}`
            : ""),
        source: "assistant-projet",
      });
      if (ok) {
        toast.success("Demande envoyée ! Nous vous recontactons rapidement.");
        setDescription("");
        setSelected([]);
        setName("");
        setEmail("");
        setPhone("");
      } else {
        toast.error("Erreur lors de l'envoi. Écrivez-nous sur WhatsApp ou par email.");
      }
    } catch {
      toast.error("Erreur lors de l'envoi. Écrivez-nous sur WhatsApp ou par email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <Lightbulb className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Assistant projet</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Décrivez votre <span className="text-gradient">besoin</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Quelques mots suffisent : nous vous suggérons des fonctionnalités
              adaptées, puis nous revenons vers vous avec une proposition.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-card p-8 rounded-2xl animate-scale-in space-y-6"
          >
            <Textarea
              aria-label="Décrivez votre besoin"
              placeholder="Exemple : je tiens un restaurant et je veux que mes clients puissent commander en ligne…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[140px] glass border-white/20 text-foreground placeholder:text-muted-foreground resize-none"
            />

            {suggestions.length > 0 && (
              <div className="animate-fade-in">
                <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
                  💡 Fonctionnalités suggérées (cliquez pour les ajouter) :
                </h3>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => {
                    const on = selected.includes(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggle(s)}
                        aria-pressed={on}
                        className={`px-3 py-2 rounded-lg text-sm transition-colors border ${
                          on
                            ? "bg-primary/20 border-primary"
                            : "glass border-white/20 hover:bg-white/10"
                        }`}
                      >
                        {on && <Check className="inline w-3 h-3 mr-1" />}
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                aria-label="Votre nom"
                autoComplete="name"
                placeholder="Votre nom *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="glass border-white/20"
                required
              />
              <Input
                aria-label="Votre email"
                type="email"
                autoComplete="email"
                placeholder="Votre email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass border-white/20"
                required
              />
              <Input
                aria-label="Votre téléphone"
                type="tel"
                autoComplete="tel"
                placeholder="Téléphone (facultatif)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="glass border-white/20"
              />
            </div>

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              <Send className="mr-2 w-4 h-4" />
              {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ProjectAssistant;
