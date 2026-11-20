import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import ContactSection from "@/components/ContactSection";

const ContactPage = () => (
  <Layout>
    <Seo
      title="Réserver un appel de 15 min | Meltech France"
      description="Réservez un appel gratuit de 15 min pour parler de votre projet de site ou d'application. Maquette offerte sous 48 h, paiement en 3 fois."
      path="/contact"
    />
    <div className="pt-12">
      <ContactSection as="h1" source="page-contact" />
    </div>
  </Layout>
);

export default ContactPage;
