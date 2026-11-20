import { REALISATIONS } from "@/data/realisations";

/** Uniquement des chiffres vérifiables (issus de nos offres ou de nos réalisations). */
const Stats = () => {
  const stats = [
    { value: "15+", label: "Projets réalisés" },
    { value: `${REALISATIONS.length}`, label: "Sites et apps en ligne à visiter" },
    { value: "3 mois", label: "De maintenance offerts" },
    { value: "1 an", label: "D'hébergement inclus" },
  ];

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 md:p-8 rounded-2xl text-center animate-scale-in"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-3">
                {stat.value}
              </div>
              <div className="text-sm md:text-lg text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
