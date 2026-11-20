import { useState } from "react";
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
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { SITE } from "@/lib/site";
import { submitLead } from "@/lib/leads";
import { trackEvent } from "@/lib/analytics";

const PROJECT_TYPES = [
  "Site web",
  "Application mobile",
  "Pack Site + App",
  "Maintenance",
  "Formation",
  "Autre",
];

const BUDGETS = [
  "Moins de 500 €",
  "500 € – 1 000 €",
  "1 000 € – 5 000 €",
  "Plus de 5 000 €",
  "Je ne sais pas encore",
];

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  description: "",
};

interface ContactSectionProps {
  /** h1 sur la page /contact, h2 quand la section est intégrée à une autre page */
  as?: "h1" | "h2";
  /** Pré-remplit le type de projet (pages service) */
  defaultProjectType?: string;
  source?: string;
}

const ContactSection = ({
  as: Heading = "h2",
  defaultProjectType = "",
  source = "contact",
}: ContactSectionProps) => {
  const [formData, setFormData] = useState({
    ...EMPTY,
    projectType: defaultProjectType,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.email ||
      !formData.projectType ||
      !formData.description
    ) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    setIsSubmitting(true);
    try {
      const ok = await submitLead({ ...formData, source });
      if (ok) {
        toast.success("Message envoyé ! Nous vous recontactons rapidement.");
        setFormData({ ...EMPTY, projectType: defaultProjectType });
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
    <section id="contact" className="container mx-auto px-4 py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <Heading className="text-5xl md:text-6xl font-bold mb-6">
            Contactez-<span className="text-gradient">nous</span>
          </Heading>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Vous avez un projet ? Décrivez-le en quelques lignes : nous vous
            répondons avec une première proposition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6 animate-fade-in">
            <ContactCard icon={Mail} title="Email">
              <a
                href={`mailto:${SITE.email}`}
                onClick={() => trackEvent("email_click", { source })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {SITE.email}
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

            <ContactCard icon={MessageCircle} title="WhatsApp">
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Discuter maintenant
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

            <div className="glass-card p-4 rounded-2xl h-64">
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

          <div className="lg:col-span-2 animate-scale-in">
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 rounded-2xl space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Nom complet *" htmlFor={`${source}-name`}>
                  <Input
                    id={`${source}-name`}
                    autoComplete="name"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="glass border-white/20"
                    required
                  />
                </Field>
                <Field label="Email *" htmlFor={`${source}-email`}>
                  <Input
                    id={`${source}-email`}
                    type="email"
                    autoComplete="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="glass border-white/20"
                    required
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Téléphone" htmlFor={`${source}-phone`}>
                  <Input
                    id={`${source}-phone`}
                    type="tel"
                    autoComplete="tel"
                    placeholder="06 00 00 00 00"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="glass border-white/20"
                  />
                </Field>
                <Field label="Type de projet *">
                  <Select
                    value={formData.projectType}
                    onValueChange={(value) =>
                      setFormData({ ...formData, projectType: value })
                    }
                  >
                    <SelectTrigger
                      className="glass border-white/20"
                      aria-label="Type de projet"
                    >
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

              <Field label="Budget estimé">
                <Select
                  value={formData.budget}
                  onValueChange={(value) =>
                    setFormData({ ...formData, budget: value })
                  }
                >
                  <SelectTrigger
                    className="glass border-white/20"
                    aria-label="Budget estimé"
                  >
                    <SelectValue placeholder="Sélectionnez une fourchette" />
                  </SelectTrigger>
                  <SelectContent className="glass-strong border-white/20">
                    {BUDGETS.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field label="Description du projet *" htmlFor={`${source}-desc`}>
                <Textarea
                  id={`${source}-desc`}
                  placeholder="Votre activité, ce que vous voulez obtenir, vos délais…"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="min-h-[160px] glass border-white/20 resize-none"
                  required
                />
              </Field>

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

              <p className="text-xs text-muted-foreground text-center">
                * Champs obligatoires
              </p>
            </form>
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
  <div className="glass-card p-6 rounded-2xl">
    <div className="flex items-start gap-4">
      <div className="glass p-3 rounded-lg">
        <Icon className="w-6 h-6 text-primary" />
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
