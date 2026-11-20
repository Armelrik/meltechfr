import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import Seo, { businessJsonLd } from "@/components/Seo";
import ContactSection from "@/components/ContactSection";
import Realisations from "@/components/Realisations";
import Pricing from "@/components/Pricing";
import NotFound from "./NotFound";
import { getLocalPage } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { SITE } from "@/lib/site";
import BookCallButton from "@/components/BookCallButton";

const LocalPage = ({ slug }: { slug: string }) => {
  const page = getLocalPage(slug);
  if (!page) return <NotFound />;
  const path = `/${page.slug}`;

  return (
    <Layout>
      <Seo
        title={page.seoTitle}
        description={page.seoDescription}
        path={path}
        jsonLd={{
          ...businessJsonLd,
          "@id": `${SITE.url}${path}#business`,
          url: `${SITE.url}${path}`,
          areaServed: [page.place, ...page.nearby].map((name) => ({
            "@type": "Place",
            name,
          })),
        }}
      />

      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">
              {SITE.streetAddress}, {SITE.postalCode} {SITE.city}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{page.h1}</h1>
          <div className="space-y-4 text-lg text-muted-foreground text-left md:text-center">
            {page.intro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          <div className="mt-10">
            <BookCallButton location="local-hero" />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
            Pour qui ?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {page.audiences.map((a) => (
              <div key={a.title} className="glass-card p-6 rounded-2xl">
                <h3 className="text-xl font-semibold mb-2">{a.title}</h3>
                <p className="text-muted-foreground">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
            Nos services à {page.place.replace(/^les /, "")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="glass-card p-6 rounded-2xl flex items-start gap-4 group"
                >
                  <div className="glass p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 flex items-center gap-2">
                      {s.title}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </h3>
                    <p className="text-sm text-muted-foreground">{s.short}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Realisations limit={3} />
      <Pricing />

      <section className="py-8">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-xl font-semibold mb-4">Nous intervenons aussi à</h2>
          <p className="text-muted-foreground">{page.nearby.join(" · ")}</p>
        </div>
      </section>

      <ContactSection source={`local-${page.slug}`} />
    </Layout>
  );
};

export default LocalPage;
