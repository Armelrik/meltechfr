import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { BESOINS, PACK_RESTAURANT, type Service } from "@/data/services";
import ServiceVisual from "@/components/ServiceVisual";
import BookCallButton from "@/components/BookCallButton";

const ServicesPage = () => (
  <Layout>
    <Seo
      title="Nos services : sites web, applications, maintenance | Meltech France"
      description="Création de sites internet et d'applications mobiles, pack restaurant, fiche Google, chatbot IA, automatisations, publicité et abonnement tout compris. Maquette offerte sous 48 h."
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

    <ServiceList
      title="Vous tenez un restaurant ?"
      subtitle="Une offre pensée pour les restaurants, pâtisseries et traiteurs."
      services={[PACK_RESTAURANT]}
    />
    {BESOINS.map((b) => (
      <ServiceList key={b.id} title={b.titre} subtitle={b.texte} services={b.services} />
    ))}
  </Layout>
);

const ServiceList = ({
  title,
  subtitle,
  services,
}: {
  title: string;
  subtitle?: string;
  services: Service[];
}) => (
  <section className="pb-20">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-3 text-gradient inline-block">{title}</h2>
        {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="space-y-20">
        {services.map((service, index) => {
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
                  <div className="relative overflow-hidden rounded-xl h-[280px] md:h-[380px]">
                    <ServiceVisual service={service} />
                    <div className="absolute top-6 left-6 glass p-4 rounded-xl">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2">
                <h3 className="text-3xl md:text-4xl font-bold mb-2">{service.title}</h3>
                <p className="text-primary font-semibold mb-4">
                  {service.priceFrom === "Sur devis" ? "Sur devis" : `À partir de ${service.priceFrom}`}
                </p>
                <p className="text-lg text-muted-foreground mb-8">{service.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  {service.features.slice(0, 6).map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="glass p-1 rounded-full">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <BookCallButton location="services-page" context={service.title} />
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center text-primary font-medium hover:underline underline-offset-4"
                  >
                    Découvrir l'offre
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesPage;
