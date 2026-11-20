import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Realisations from "@/components/Realisations";
import ProjectAssistant from "@/components/ProjectAssistant";
import Pricing from "@/components/Pricing";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <Layout>
    <Seo
      title="Meltech France — Création de sites web et applications à Sartrouville (78)"
      description="Agence web à Sartrouville : création de sites vitrines, e-commerce et applications mobiles sur mesure pour entrepreneurs et TPE. Hébergement 1 an inclus, 3 mois de maintenance offerts."
      path="/"
    />
    <Hero />
    <Stats />
    <Services />
    <Realisations />
    <ProjectAssistant />
    <Pricing />
    <ContactSection source="accueil" />
  </Layout>
);

export default Index;
