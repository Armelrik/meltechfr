import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import ContactSection from "@/components/ContactSection";
import Realisations from "@/components/Realisations";
import NotFound from "./NotFound";
import { getService, SERVICES } from "@/data/services";
import { SITE } from "@/lib/site";
import ServiceVisual from "@/components/ServiceVisual";
import BookCallButton from "@/components/BookCallButton";

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;
  const Icon = service.icon;
  const path = `/services/${service.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.seoDescription,
      provider: { "@id": `${SITE.url}/#business` },
      areaServed: "France",
      url: `${SITE.url}${path}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: `${SITE.url}${path}` },
      ],
    },
  ];

  return (
    <Layout>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={path}
        jsonLd={jsonLd}
      />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <nav aria-label="Fil d'Ariane" className="text-sm text-muted-foreground mb-6">
              <Link to="/" className="hover:text-foreground">Accueil</Link>
              {" / "}
              <Link to="/services" className="hover:text-foreground">Services</Link>
              {" / "}
              <span className="text-foreground">{service.title}</span>
            </nav>
            <div className="inline-flex glass p-3 rounded-xl mb-6">
              <Icon className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{service.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{service.description}</p>
            <p className="text-lg mb-8">
              {service.priceFrom === "Sur devis" ? (
                <span className="text-gradient font-bold text-2xl">Sur devis</span>
              ) : (
                <>
                  À partir de{" "}
                  <span className="text-gradient font-bold text-2xl">{service.priceFrom}</span>
                </>
              )}
            </p>
            <BookCallButton location="service-hero" context={service.title} />
            <p className="text-sm text-muted-foreground mt-3">
              Gratuit · Maquette offerte sous 48 h · Paiement en 3 fois
            </p>
            {service.category === "creer" && service.slug !== "application-mobile" && (
              <Link
                to={`/creer-mon-site${service.slug === "pack-restaurant" ? "?metier=restaurant" : ""}`}
                className="inline-block mt-4 underline underline-offset-4 hover:text-primary transition-colors"
              >
                Voir un aperçu de mon site
              </Link>
            )}
          </div>
          <div className="glass-card p-4 rounded-2xl">
            <div className="h-[320px] rounded-xl overflow-hidden">
              <ServiceVisual service={service} eager />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl space-y-6 text-lg text-muted-foreground">
          {service.intro.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-8">
          <div className="glass-card p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6">Ce qui est inclus</h2>
            <ul className="space-y-3">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-8 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6">Exemples de projets</h2>
            <div className="flex flex-wrap gap-2">
              {service.examples.map((e) => (
                <span key={e} className="glass px-4 py-2 rounded-full text-sm">
                  {e}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
            Comment ça se <span className="text-gradient">passe</span>
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {service.steps.map((s, i) => (
              <li key={s.title} className="glass-card p-6 rounded-2xl">
                <div className="text-3xl font-bold text-gradient mb-2">{i + 1}</div>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Realisations limit={3} />

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Questions <span className="text-gradient">fréquentes</span>
          </h2>
          <div className="space-y-4">
            {service.faq.map((f) => (
              <details key={f.q} className="glass-card p-6 rounded-2xl group">
                <summary className="font-semibold cursor-pointer list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-primary group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h2 className="text-xl font-semibold mb-4">Nos autres services</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="glass px-4 py-2 rounded-full text-sm hover:bg-white/10 transition"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection
        defaultProjectType={service.projectType}
        source={`service-${service.slug}`}
      />
    </Layout>
  );
};

export default ServiceDetailPage;
