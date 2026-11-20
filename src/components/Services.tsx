import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";

const Services = () => (
  <section id="services" className="py-20 relative scroll-mt-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Nos <span className="text-gradient">services</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Des solutions digitales complètes pour concrétiser vos ambitions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="glass-card p-6 rounded-2xl group animate-scale-in flex flex-col"
            >
              <div className="relative overflow-hidden rounded-xl mb-6 h-48">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                <div className="absolute bottom-4 left-4 glass p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4 flex-1">{service.short}</p>
              <span className="inline-flex items-center justify-center w-full rounded-md bg-secondary text-secondary-foreground h-10 px-4 font-medium">
                En savoir plus
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

export default Services;
