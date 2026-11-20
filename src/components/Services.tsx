import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CREATION_SERVICES, GROWTH_SERVICES, type Service } from "@/data/services";
import ServiceVisual from "@/components/ServiceVisual";

const ServiceCard = ({ service }: { service: Service }) => {
  const Icon = service.icon;
  return (
    <Link
      to={`/services/${service.slug}`}
      className="glass-card p-6 rounded-2xl group animate-scale-in flex flex-col"
    >
      <div className="relative overflow-hidden rounded-xl mb-6 h-44">
        <ServiceVisual
          service={service}
          className="group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-4 left-4 glass p-3 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="absolute bottom-4 right-4 glass px-3 py-1 rounded-full text-xs font-semibold">
          {service.priceFrom === "Sur devis" ? "Sur devis" : `dès ${service.priceFrom}`}
        </div>
      </div>
      <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
      <p className="text-muted-foreground mb-4 flex-1">{service.short}</p>
      <span className="inline-flex items-center text-primary font-medium">
        En savoir plus
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
};

const Services = () => (
  <section id="services" className="py-20 relative scroll-mt-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Nos <span className="text-gradient">services</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Nous créons votre outil digital, puis nous vous aidons à le faire
          rapporter, mois après mois.
        </p>
      </div>

      <h3 className="text-2xl font-semibold mb-8 max-w-7xl mx-auto">Créer votre projet</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
        {CREATION_SERVICES.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>

      <h3 className="text-2xl font-semibold mb-2 max-w-7xl mx-auto">
        Développer votre activité
      </h3>
      <p className="text-muted-foreground mb-8 max-w-7xl mx-auto">
        Des offres mensuelles pour gagner en visibilité, en clients et en temps.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {GROWTH_SERVICES.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </div>
  </section>
);

export default Services;
