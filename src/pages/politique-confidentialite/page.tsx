import Layout from "@/components/Layout";
import Seo from "@/components/Seo";

export default function PolitiqueConfidentialite() {
  return (
    <Layout>
      <Seo
        title="Politique de confidentialité | Meltech France"
        description="Comment Meltech France collecte et protège vos données personnelles."
        path="/politique-de-confidentialite"
      />

      <section className="py-20 pt-40 container mx-auto px-4">
        <div className="max-w-4xl mx-auto glass-card p-10 rounded-2xl animate-fade-in">
          <h1 className="text-4xl font-bold mb-6 text-gradient">
            Politique de confidentialité
          </h1>

          <p className="mb-6 text-muted-foreground">
            Cette politique décrit la manière dont Meltech France collecte,
            utilise et protège les données personnelles de ses utilisateurs.
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">
                1. Données collectées
              </h2>
              <p className="text-muted-foreground">
                Nous collectons uniquement les informations nécessaires à la
                fourniture du service : nom, email, numéro de téléphone,
                adresse, données de connexion.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                2. Utilisation des données
              </h2>
              <p className="text-muted-foreground">
                Vos données sont utilisées pour :<br />
                – Gérer votre compte utilisateur
                <br />
                – Répondre à vos demandes
                <br />
                – Assurer le bon fonctionnement du site
                <br />– Améliorer nos services
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                3. Partage des données
              </h2>
              <p className="text-muted-foreground">
                Meltech France ne vend et ne loue aucune donnée personnelle.
                Vos données ne sont transmises qu’aux prestataires techniques
                nécessaires au service, décrits au point 6, ou en cas
                d’obligation légale.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                4. Durée de conservation
              </h2>
              <p className="text-muted-foreground">
                Les données sont conservées tant que le compte est actif ou
                selon les obligations légales en vigueur.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                5. Sécurité des données
              </h2>
              <p className="text-muted-foreground">
                Nos serveurs sont protégés par des protocoles de sécurité,
                cryptage SSL et systèmes anti-intrusion. L’accès aux données est
                strictement contrôlé.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">
                6. Aperçu de site et intelligence artificielle
              </h2>
              <p className="text-muted-foreground">
                Sur la page « Créer mon site », vos réponses (nom de
                l’entreprise, métier, activité, ville, style) peuvent être
                transmises à un service d’intelligence artificielle (modèle
                Claude d’Anthropic, via Vercel, sociétés américaines) pour
                rédiger les textes de l’aperçu. Votre nom, votre téléphone,
                votre email et votre logo ne lui sont pas transmis.
                <br />
                – L’aperçu et le logo sont enregistrés lorsque vous réservez un
                appel, dans une base hébergée à Francfort (Neon). Ils ne sont
                plus accessibles après 90 jours, puis sont effacés.
                <br />
                – Votre demande d’appel nous parvient par email via le service
                Web3Forms.
                <br />
                – Pour éviter les abus, nous comptons les demandes par jour à
                partir d’une empreinte de votre adresse IP, renouvelée chaque
                jour. L’adresse elle-même n’est pas enregistrée dans cette base.
                <br />
                Pour consulter ou faire supprimer votre aperçu avant ce délai,
                écrivez à contact@meltech.fr.
              </p>
            </div>
          </div>
        </div>
      </section>
      </Layout>
  );
}
