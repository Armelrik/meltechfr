import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { SERVICES } from "@/data/services";

const ServicesPage = () => (
  <Layout>
    <Seo
      title="Nos services : sites web, applications, maintenance | Meltech France"
      description="Création de sites internet, applications mobiles iOS et Android, pack site + app, maintenance et formation. Agence web basée à Sartrouville (78)."
      path="/services"
    />

    <section className="py-20 pt-32 relative">
      <div className="container mx-auto px-4 text-center max-w-4xl animate-fade-in-up">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Nos services <span className="text-gradient">détaillés</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          Des solutions digitales complètes pour transformer vos idées en succès
        </p>
      </div>
    </section>

    <section className="pb-20">
      <div className="container mx-auto px-4 space-y-20">
        {SERVICES.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.slug}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-12 items-center animate-fade-in`}
            >
              <div className="lg:w-1/2 w-full">
                <div className="glass-card p-4 rounded-2xl">
                  <div className="relative overflow-hidden rounded-xl h-[300px] md:h-[400px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-6 left-6 glass p-4 rounded-xl">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2">
                <h2 className="text-4xl font-bold mb-4">{service.title}</h2>
                <p className="text-xl text-muted-foreground mb-8">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="glass p-1 rounded-full">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button asChild variant="secondary" size="lg">
                    <Link to={`/services/${service.slug}`}>
                      Découvrir l'offre
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/contact">Demander un devis</Link>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  </Layout>
);

export default ServicesPage;
