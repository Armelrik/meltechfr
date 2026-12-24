import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import BookCallButton from "@/components/BookCallButton";
import SitePreview from "@/components/apercu/SitePreview";
import type { ApercuEnregistre } from "@/lib/apercu";
import { lireApercu } from "@/lib/apercu-client";

/** Aperçu enregistré, accessible seulement par son lien (jamais indexé). */
const ApercuPage = () => {
  const { id } = useParams();
  const [etat, setEtat] = useState<ApercuEnregistre | "chargement" | "introuvable" | "erreur">("chargement");

  useEffect(() => {
    lireApercu(id ?? "")
      .then((a) => setEtat(a ?? "introuvable"))
      .catch(() => setEtat("erreur"));
  }, [id]);

  return (
    <div className="min-h-screen">
      <Seo title="Aperçu de site | Meltech France" description="Aperçu de site préparé avec Meltech France." path="/apercu" noindex />
      <header className="glass-strong px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">Aperçu préparé avec <a href="/" className="font-semibold underline underline-offset-4">Meltech France</a>. Ce n'est pas un site en ligne.</p>
        <BookCallButton location="apercu" size="default" />
      </header>
      <main>
        {typeof etat === "object" ? (
          <SitePreview nom={etat.nom} secteur={etat.secteur} logo={etat.logo} apercu={etat.apercu} />
        ) : (
          <p className="p-16 text-center text-lg text-muted-foreground">
            {etat === "chargement" && "Chargement de l'aperçu…"}
            {etat === "introuvable" && "Cet aperçu n'existe pas ou a expiré (ils sont conservés 90 jours)."}
            {etat === "erreur" && "L'aperçu ne s'est pas chargé. Actualisez la page dans un instant."}
          </p>
        )}
      </main>
    </div>
  );
};

export default ApercuPage;
