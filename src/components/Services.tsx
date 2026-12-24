import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BESOINS, PACK_RESTAURANT, prixAffiche } from "@/data/services";

const Services = () => (
  <section id="services" className="py-20 relative scroll-mt-24">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          De quoi avez-vous <span className="text-gradient">besoin</span> ?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Un site, des clients, du temps : commencez par ce qui compte le plus
          pour vous.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {BESOINS.map(({ id, titre, texte, icon: Icon, services }) => (
          <div key={id} className="glass-card p-6 md:p-8 rounded-2xl animate-scale-in">
            <Icon className="w-9 h-9 text-primary mb-5" aria-hidden="true" />
            <h3 className="text-2xl font-bold mb-2">{titre}</h3>
            <p className="text-muted-foreground mb-5">{texte}</p>
            <ul className="divide-y divide-white/10">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="group py-3 flex items-center justify-between gap-4 hover:text-primary transition-colors"
                  >
                    <span>
                      <span className="block font-medium">{s.title}</span>
                      <span className="block text-sm text-muted-foreground">{prixAffiche(s)}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 flex-shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Link
        to={`/services/${PACK_RESTAURANT.slug}`}
        className="group glass-card border-2 border-primary rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6"
      >
        <PACK_RESTAURANT.icon className="w-12 h-12 text-primary flex-shrink-0" aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-2xl font-bold mb-1">Vous tenez un restaurant ?</span>
          <span className="block text-muted-foreground">
            Site, menu avec QR code, réservation et commande en ligne, sans commission sur vos ventes.
          </span>
        </span>
        <span className="inline-flex items-center font-semibold whitespace-nowrap">
          {PACK_RESTAURANT.title}, {prixAffiche(PACK_RESTAURANT)}
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </span>
      </Link>
    </div>
  </section>
);

export default Services;
