import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Mail,
  Phone,
  MapPin,
  PhoneCall,
  MessageCircle,
  Check,
  Clock,
  Palette,
  CreditCard,
} from "lucide-react";
import { toast } from "sonner";
import { SITE } from "@/lib/site";
import { submitLead } from "@/lib/leads";
import { trackEvent } from "@/lib/analytics";
import { suggestFeatures } from "@/lib/suggestions";
import { SERVICES } from "@/data/services";
import { CTA_LABEL } from "@/components/BookCallButton";

const PROJECT_TYPES = [...SERVICES.map((s) => s.projectType), "Autre"];

const SLOTS = [
  "Dès que possible",
  "Matin (9h – 12h)",
  "Midi (12h – 14h)",
  "Après-midi (14h – 18h)",
  "Fin de journée (18h – 20h)",
];

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  slot: "",
  projectType: "",
  description: "",
};

const PROMISES = [
  { icon: Clock, text: "Appel de 15 min, gratuit et sans engagement" },
  { icon: Palette, text: "Maquette offerte sous 48 h après l'appel" },
  { icon: CreditCard, text: "Paiement en 3 fois sans frais" },
];

interface ContactSectionProps {
  /** h1 sur la page /contact, h2 quand la section est intégrée à une autre page */
  as?: "h1" | "h2";
  /** Pré-remplit le type de projet (pages service) */
  defaultProjectType?: string;
  source?: string;
}

/** Formulaire unique du site : réservation d'un appel de 15 min. */
const ContactSection = ({
  as: Heading = "h2",
  defaultProjectType = "",
  source = "contact",
}: ContactSectionProps) => {
  const [formData, setFormData] = useState({ ...EMPTY, projectType: defaultProjectType });
  const [selected, setSelected] = useState<string[]>([]);
  const [context, setContext] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Contexte transmis par le bouton cliqué (pack choisi, ?sujet=… dans l'URL)
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("sujet");
    if (fromUrl) setContext(fromUrl);
    const onContext = (e: Event) => setContext((e as CustomEvent<string>).detail);
    window.addEventListener("meltech:book-context", onContext);
    return () => window.removeEventListener("meltech:book-context", onContext);
  }, []);

  const suggestions = suggestFeatures(formData.description);
  const toggle = (s: string) =>
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      toast.error("Indiquez au moins votre nom et votre téléphone");
      return;
    }
    setIsSubmitting(true);
    try {
      const details = [
        `Créneau souhaité : ${formData.slot || "Non précisé"}`,
        ...(context ? [`Intérêt : ${context}`] : []),
        "",
        formData.description || "(pas de description)",
        ...(selected.length ? ["", "Fonctionnalités souhaitées :", ...selected.map((x) => `- ${x}`)] : []),
      ].join("\n");
      const ok = await submitLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        projectType: formData.projectType || context || "Appel découverte",
        description: details,
        source,
        subjectPrefix: "📞 Appel de 15 min",
      });
      if (ok) {
        toast.success("C'est noté ! Nous vous appelons sur le créneau choisi.");
        setFormData({ ...EMPTY, projectType: defaultProjectType });
        setSelected([]);
        setContext("");
      } else {
        toast.error("Erreur lors de l'envoi. Écrivez-nous sur WhatsApp ou par email.");
      }
    } catch {
      toast.error("Erreur lors de l'envoi. Écrivez-nous sur WhatsApp ou par email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const mapSrc = `https://maps.google.com/maps?q=${SITE.geo.lat},${SITE.geo.lng}&z=14&output=embed`;

  return (
    <section id="reserver" className="container mx-auto px-4 py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <Heading className="text-4xl md:text-6xl font-bold mb-6">
            Réservez votre <span className="text-gradient">appel de 15 min</span>
          </Heading>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            On fait le point sur votre projet, puis on vous envoie une maquette
            de votre futur site sous 48 h. Vous décidez ensuite.
          </p>
          <ul className="mt-8 flex flex-col md:flex-row justify-center gap-3 md:gap-6">
            {PROMISES.map(({ icon: Icon, text }) => (
              <li key={text} className="glass px-4 py-2 rounded-full text-sm inline-flex items-center gap-2 justify-center">
                <Icon className="w-4 h-4 text-primary" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 lg:order-2 animate-scale-in">
            <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 rounded-2xl space-y-6">
              {context && (
                <div className="glass px-4 py-2 rounded-lg text-sm">
                  Vous êtes intéressé par : <strong>{context}</strong>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Nom complet *" htmlFor={`${source}-name`}>
                  <Input
                    id={`${source}-name`}
                    autoComplete="name"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="glass border-white/20"
                    required
                  />
                </Field>
                <Field label="Téléphone *" htmlFor={`${source}-phone`}>
                  <Input
                    id={`${source}-phone`}
                    type="tel"
                    autoComplete="tel"
                    placeholder="06 00 00 00 00"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="glass border-white/20"
                    required
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Quand vous appeler ?">
                  <Select value={formData.slot} onValueChange={(v) => setFormData({ ...formData, slot: v })}>
                    <SelectTrigger className="glass border-white/20" aria-label="Créneau souhaité">
                      <SelectValue placeholder="Choisissez un créneau" />
                    </SelectTrigger>
                    <SelectContent className="glass-strong border-white/20">
                      {SLOTS.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Votre projet">
                  <Select
                    value={formData.projectType}
                    onValueChange={(v) => setFormData({ ...formData, projectType: v })}
                  >
                    <SelectTrigger className="glass border-white/20" aria-label="Type de projet">
                      <SelectValue placeholder="Sélectionnez" />
                    </SelectTrigger>
                    <SelectContent className="glass-strong border-white/20">
                      {PROJECT_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <Field label="Email (pour recevoir la maquette)" htmlFor={`${source}-email`}>
                <Input
                  id={`${source}-email`}
                  type="email"
                  autoComplete="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="glass border-white/20"
                />
              </Field>

              <Field label="En deux mots, votre besoin" htmlFor={`${source}-desc`}>
                <Textarea
                  id={`${source}-desc`}
                  placeholder="Ex. : je tiens un restaurant et je veux que mes clients puissent commander en ligne…"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-[110px] glass border-white/20 resize-none"
                />
              </Field>

              {suggestions.length > 0 && (
                <div className="animate-fade-in">
                  <p className="text-sm font-semibold mb-3 text-muted-foreground">
                    💡 Fonctionnalités qui pourraient vous intéresser (cliquez pour les ajouter) :
                  </p>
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
                            on ? "bg-primary/25 border-primary" : "glass border-white/20 hover:bg-white/10"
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

              <Button type="submit" variant="secondary" size="lg" className="w-full" disabled={isSubmitting}>
                <PhoneCall className="mr-2 w-4 h-4" />
                {isSubmitting ? "Envoi en cours..." : CTA_LABEL}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                * Champs obligatoires · Gratuit et sans engagement
              </p>
            </form>
          </div>

          <div className="space-y-6 lg:order-1 animate-fade-in">
            <ContactCard icon={MessageCircle} title="WhatsApp">
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Écrivez-nous directement
              </a>
            </ContactCard>
            <ContactCard icon={Phone} title="Téléphone">
              <a
                href={SITE.phoneHref}
                onClick={() => trackEvent("phone_click", { source })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {SITE.phoneDisplay}
              </a>
            </ContactCard>
            <ContactCard icon={Mail} title="Email">
              <a
                href={`mailto:${SITE.email}`}
                onClick={() => trackEvent("email_click", { source })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {SITE.email}
              </a>
            </ContactCard>
            <ContactCard icon={MapPin} title="Adresse">
              <a
                href={SITE.googleBusiness}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {SITE.streetAddress}
                <br />
                {SITE.postalCode} {SITE.city}, France
              </a>
            </ContactCard>
            <div className="glass-card p-4 rounded-2xl h-56">
              <div className="w-full h-full rounded-xl overflow-hidden">
                <iframe
                  title="Meltech France sur Google Maps"
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactCard = ({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="glass-card p-5 rounded-2xl">
    <div className="flex items-start gap-4">
      <div className="glass p-3 rounded-lg">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <h3 className="font-semibold mb-1">{title}</h3>
        {children}
      </div>
    </div>
  </div>
);

const Field = ({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) => (
  <div>
    <label htmlFor={htmlFor} className="block text-sm font-medium mb-2">
      {label}
    </label>
    {children}
  </div>
);

export default ContactSection;
