import { ExternalLink, Star, Sparkles } from "lucide-react";
import type { Realisation } from "@/data/realisations";
import { REALISATIONS } from "@/data/realisations";
import { SITE } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

interface RealisationsProps {
  /** Nombre de projets affichés (tous par défaut) */
  limit?: number;
}

const Realisations = ({ limit }: RealisationsProps) => {
  const featured = REALISATIONS.find((r) => r.featured);
  const others = REALISATIONS.filter((r) => !r.featured);
  const items = limit ? others.slice(0, limit) : others;

  return (
    <section id="realisations" className="py-20 relative scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nos <span className="text-gradient">réalisations</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des projets en ligne, pour de vrais clients. Cliquez pour les
            visiter.
          </p>
        </div>

        {featured && <FeaturedCard r={featured} />}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {items.map((r) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("realisation_click", { name: r.name })}
              className="glass-card rounded-2xl overflow-hidden group flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={r.image}
                  alt={`Aperçu du site ${r.name}`}
                  loading="lazy"
                  width={800}
                  height={500}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 glass px-3 py-1 rounded-full text-xs font-medium">
                  {r.sector}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-sm text-primary font-medium mb-1">
                  {r.type}
                </div>
                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                  {r.name}
                  <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex-1">
                  {r.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {r.tags.map((t) => (
                    <span
                      key={t}
                      className="glass px-2 py-1 rounded-md text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16 glass-card p-8 rounded-2xl text-center">
          <div className="flex justify-center gap-1 mb-3" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </div>
          <h3 className="text-2xl font-bold mb-2">
            Vous avez travaillé avec nous ?
          </h3>
          <p className="text-muted-foreground mb-6">
            Votre avis aide d'autres entrepreneurs à nous faire confiance.
          </p>
          <a
            href={SITE.googleBusiness}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 gradient-bg text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Laisser un avis sur Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

const FeaturedCard = ({ r }: { r: Realisation }) => (
  <a
    href={r.url}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackEvent("realisation_click", { name: r.name, featured: true })}
    className="glass-card rounded-3xl overflow-hidden group grid lg:grid-cols-5 max-w-7xl mx-auto mb-10 border-primary/40"
  >
    <div className="lg:col-span-3 relative overflow-hidden h-64 md:h-80 lg:h-full min-h-[18rem]">
      <img
        src={r.image}
        alt={`Aperçu de ${r.name}`}
        loading="lazy"
        width={1200}
        height={750}
        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
      />
    </div>
    <div className="lg:col-span-2 p-8 md:p-10 flex flex-col justify-center">
      <span className="inline-flex items-center gap-2 gradient-bg text-white px-3 py-1 rounded-full text-xs font-semibold self-start mb-4">
        <Sparkles className="w-3 h-3" />
        Projet phare{r.inHouse ? " · produit maison" : ""}
      </span>
      <h3 className="text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
        {r.name}
        <ExternalLink className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
      </h3>
      <div className="text-primary font-medium mb-4">{r.sector}</div>
      <p className="text-muted-foreground mb-6">{r.summary}</p>
      <div className="flex flex-wrap gap-2">
        {r.tags.map((t) => (
          <span key={t} className="glass px-2 py-1 rounded-md text-xs text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
    </div>
  </a>
);

export default Realisations;
