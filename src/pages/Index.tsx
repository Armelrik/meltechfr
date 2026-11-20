import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Realisations from "@/components/Realisations";
import Pricing from "@/components/Pricing";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <Layout>
    <Seo
      title="Meltech France — Agence web : sites, applications et croissance digitale"
      description="Agence web : sites vitrines, e-commerce et applications mobiles sur mesure. Maquette offerte sous 48 h, paiement en 3 fois, 3 mois de maintenance offerts. Réservez un appel de 15 min."
      path="/"
    />
    <Hero />
    <Stats />
    <Services />
    <Realisations />
    <Pricing />
    <ContactSection source="accueil" />
  </Layout>
);

export default Index;
