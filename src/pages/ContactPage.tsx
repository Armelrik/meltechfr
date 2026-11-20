import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import ContactSection from "@/components/ContactSection";

const ContactPage = () => (
  <Layout>
    <Seo
      title="Contact — Devis site web et application | Meltech France"
      description="Parlez-nous de votre projet de site web ou d'application mobile. Meltech France, agence digitale à Sartrouville (78) : devis gratuit par email, téléphone ou WhatsApp."
      path="/contact"
    />
    <div className="pt-12">
      <ContactSection as="h1" source="page-contact" />
    </div>
  </Layout>
);

export default ContactPage;
