import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import BookCallButton from "@/components/BookCallButton";

const NotFound = () => (
  <Layout>
    <Seo
      title="Page introuvable | Meltech France"
      description="Cette page n'existe pas ou a été déplacée."
      path="/404"
      noindex
    />
    <section className="container mx-auto px-4 pt-40 pb-20 text-center">
      <h1 className="text-6xl font-bold mb-4 text-gradient">404</h1>
      <p className="text-xl text-muted-foreground mb-8">
        Oups, cette page n'existe pas ou a été déplacée.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild variant="secondary" size="lg">
          <Link to="/">Retour à l'accueil</Link>
        </Button>
        <BookCallButton location="404" variant="outline" />
      </div>
    </section>
  </Layout>
);

export default NotFound;
