import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Loader2, Monitor, PhoneCall, Smartphone, Wand2, X } from "lucide-react";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import SitePreview from "@/components/apercu/SitePreview";
import { CTA_LABEL } from "@/components/BookCallButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AMBIANCES, COULEURS, LIMITES, OBJECTIFS, SECTEURS, apercuDeBase, offreConseillee,
  type Apercu, type Reponses,
} from "@/lib/apercu";
import { enregistrerApercu, genererApercu, preparerLogo } from "@/lib/apercu-client";
import { trackEvent } from "@/lib/analytics";
import { submitLead } from "@/lib/leads";
import { SITE } from "@/lib/site";

const ETAPES = ["Activité", "Objectif", "Style", "Aperçu", "Appel"];
const RETOUCHES = ["Un ton plus chaleureux", "Des textes plus courts", "Une autre accroche"];
const CRENEAUX = ["Dès que possible", "Matin", "Midi", "Après-midi", "Fin de journée"];

const VIDE: Reponses = {
  nom: "",
  secteur: "restaurant",
  activite: "",
  ville: "",
  difference: "",
  objectif: "appels",
  ambiance: "chaleureux",
  couleur: COULEURS[0],
};

const champ = "glass border-white/20";
const choix = (actif: boolean) =>
  `text-left rounded-xl border p-4 transition-colors ${
    actif ? "bg-primary/40 border-white ring-2 ring-primary font-semibold" : "glass border-white/20 hover:bg-white/10"
  }`;

const CreerMonSitePage = () => {
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState<Reponses>(VIDE);
  const [logo, setLogo] = useState<string | null>(null);
  const [apercu, setApercu] = useState<Apercu | null>(null);
  const [parIA, setParIA] = useState(false);
  const [enCours, setEnCours] = useState(false);
  const [consigne, setConsigne] = useState("");
  const [mobile, setMobile] = useState(false);
  const [contact, setContact] = useState({ nom: "", telephone: "", email: "", creneau: CRENEAUX[0] });
  const [envoi, setEnvoi] = useState<"non" | "en-cours" | "fait">("non");
  const haut = useRef<HTMLDivElement>(null);
  /** Réponses utilisées pour l'aperçu affiché : évite de le régénérer sans raison */
  const base = useRef("");

  // Lien depuis une page service : /creer-mon-site?metier=restaurant
  useEffect(() => {
    const metier = new URLSearchParams(window.location.search).get("metier");
    const s = SECTEURS.find((x) => x.id === metier);
    if (s) setReponses((r) => ({ ...r, secteur: s.id }));
  }, []);

  const maj = (r: Partial<Reponses>) => setReponses((prev) => ({ ...prev, ...r }));

  const aller = (n: number) => {
    setEtape(n);
    trackEvent("apercu_etape", { etape: ETAPES[n] });
    haut.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const voirApercu = async () => {
    const cle = JSON.stringify(reponses);
    aller(3);
    if (apercu && base.current === cle) return;
    setEnCours(true);
    setApercu(null);
    const r = await genererApercu(reponses);
    // Sans IA (indisponible ou limite atteinte), l'aperçu utilise nos textes par métier.
    setApercu(r.ok ? r.data.apercu : apercuDeBase(reponses));
    setParIA(r.ok);
    base.current = cle;
    setEnCours(false);
    trackEvent("apercu_genere", { ia: r.ok, secteur: reponses.secteur });
  };

  const retoucher = async (texte: string) => {
    if (!apercu || !texte.trim() || enCours) return;
    setEnCours(true);
    const r = await genererApercu(reponses, { actuel: apercu, consigne: texte.trim() });
    setEnCours(false);
    trackEvent("apercu_retouche", { ok: r.ok });
    if (r.ok) {
      setApercu(r.data.apercu);
      setParIA(true);
      setConsigne("");
    } else if ("limite" in r && r.limite) {
      toast.error("Vous avez atteint le nombre de retouches du jour. On affine le reste ensemble pendant l'appel.");
    } else {
      toast.error("La retouche n'a pas abouti. Réessayez, ou parlons-en pendant l'appel.");
    }
  };

  const choisirLogo = async (fichier?: File) => {
    if (!fichier) return;
    try {
      setLogo(await preparerLogo(fichier));
    } catch {
      toast.error("Ce fichier n'a pas pu être lu. Essayez avec une image PNG ou JPG.");
    }
  };

  const reserver = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apercu) return;
    setEnvoi("en-cours");
    const offre = offreConseillee(reponses);
    const sauvegarde = await enregistrerApercu(reponses, apercu, logo);
    const lien = sauvegarde.ok ? `${SITE.url}/apercu/${sauvegarde.data.id}` : null;
    const description = [
      `Créneau souhaité : ${contact.creneau}`,
      `Aperçu : ${lien ?? "non enregistré, voir les textes ci-dessous"}`,
      `Offre conseillée : ${offre.nom} (${offre.prix})`,
      "",
      `Entreprise : ${reponses.nom}`,
      `Métier : ${SECTEURS.find((s) => s.id === reponses.secteur)!.label}`,
      `Activité : ${reponses.activite || "Non précisée"}`,
      `Ville : ${reponses.ville || "Non précisée"}`,
      `Ce qui la différencie : ${reponses.difference || "Non précisé"}`,
      `Objectif : ${OBJECTIFS.find((o) => o.id === reponses.objectif)!.label}`,
      `Style : ${AMBIANCES.find((a) => a.id === apercu.ambiance)!.label}, couleur ${apercu.couleur}`,
      `Accroche affichée : ${apercu.accroche}`,
      `Sous-titre affiché : ${apercu.sousTitre}`,
    ].join("\n");
    let ok = false;
    try {
      ok = await submitLead({
        name: contact.nom,
        phone: contact.telephone,
        email: contact.email,
        projectType: offre.nom,
        description,
        source: "creer-mon-site",
        subjectPrefix: "✨ Aperçu + appel de 15 min",
      });
    } catch {
      /* réseau indisponible : message ci-dessous */
    }
    if (ok) {
      setEnvoi("fait");
      haut.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setEnvoi("non");
      toast.error("L'envoi a échoué. Réessayez, ou écrivez-nous sur WhatsApp.");
    }
  };

  const offre = offreConseillee(reponses);

  return (
    <Layout>
      <Seo
        title="Créer mon site : voyez un aperçu en 2 minutes | Meltech France"
        description="Répondez à quelques questions et découvrez un premier aperçu de votre site, avec votre nom, votre métier et vos couleurs. Gratuit et sans inscription."
        path="/creer-mon-site"
      />
      <section className="container mx-auto px-4 pt-32 pb-12">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Voyez votre futur <span className="text-gradient">site</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Trois étapes rapides, puis un premier aperçu à votre nom. Gratuit et sans inscription.
          </p>
        </div>

        <div ref={haut} className={`mx-auto scroll-mt-28 ${etape === 3 ? "max-w-6xl" : "max-w-3xl"}`}>
          <ol className="flex justify-center gap-2 md:gap-6 mb-8 text-sm">
            {ETAPES.map((nom, i) => (
              <li
                key={nom}
                aria-current={i === etape ? "step" : undefined}
                className={`flex items-center gap-2 ${i === etape ? "font-semibold" : "text-muted-foreground"}`}
              >
                <span
                  className={`grid place-items-center w-7 h-7 rounded-full border ${
                    i <= etape ? "bg-primary/30 border-primary" : "border-white/20"
                  }`}
                >
                  {i < etape ? <Check className="w-4 h-4" aria-hidden="true" /> : i + 1}
                </span>
                <span className={i === etape ? "" : "hidden md:inline"}>{nom}</span>
              </li>
            ))}
          </ol>

          {etape === 0 && (
            <form
              className="glass-card rounded-2xl p-6 md:p-8 space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                aller(1);
              }}
            >
              <div>
                <label htmlFor="apx-nom" className="block text-sm font-medium mb-2">Nom de votre entreprise</label>
                <Input
                  id="apx-nom" required maxLength={LIMITES.nom} autoComplete="organization" className={champ}
                  placeholder="Ex. : Chez Awa" value={reponses.nom} onChange={(e) => maj({ nom: e.target.value })}
                />
              </div>
              <fieldset>
                <legend className="block text-sm font-medium mb-2">Votre métier</legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {SECTEURS.map((s) => (
                    <button key={s.id} type="button" aria-pressed={reponses.secteur === s.id} className={choix(reponses.secteur === s.id)} onClick={() => maj({ secteur: s.id })}>
                      {s.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="apx-activite" className="block text-sm font-medium mb-2">Ce que vous faites</label>
                  <Input
                    id="apx-activite" maxLength={LIMITES.activite} className={champ}
                    placeholder="Ex. : cuisine sénégalaise, sur place et à emporter"
                    value={reponses.activite} onChange={(e) => maj({ activite: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="apx-ville" className="block text-sm font-medium mb-2">Ville</label>
                  <Input
                    id="apx-ville" maxLength={LIMITES.ville} className={champ} placeholder="Ex. : Nantes"
                    value={reponses.ville} onChange={(e) => maj({ ville: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="apx-diff" className="block text-sm font-medium mb-2">
                  Pourquoi vos clients vous choisissent (facultatif)
                </label>
                <Textarea
                  id="apx-diff" maxLength={LIMITES.difference} className={`${champ} min-h-[90px] resize-none`}
                  placeholder="Ex. : recettes de famille, ouvert le dimanche, produits du marché"
                  value={reponses.difference} onChange={(e) => maj({ difference: e.target.value })}
                />
              </div>
              <Suite />
            </form>
          )}

          {etape === 1 && (
            <form
              className="glass-card rounded-2xl p-6 md:p-8 space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                aller(2);
              }}
            >
              <fieldset>
                <legend className="text-2xl font-bold mb-4">À quoi doit servir votre site ?</legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {OBJECTIFS.map((o) => (
                    <button key={o.id} type="button" aria-pressed={reponses.objectif === o.id} className={choix(reponses.objectif === o.id)} onClick={() => maj({ objectif: o.id })}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <Suite retour={() => aller(0)} />
            </form>
          )}

          {etape === 2 && (
            <form
              className="glass-card rounded-2xl p-6 md:p-8 space-y-8"
              onSubmit={(e) => {
                e.preventDefault();
                voirApercu();
              }}
            >
              <fieldset>
                <legend className="text-2xl font-bold mb-4">Quel style vous ressemble ?</legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {AMBIANCES.map((a) => (
                    <button key={a.id} type="button" aria-pressed={reponses.ambiance === a.id} className={choix(reponses.ambiance === a.id)} onClick={() => maj({ ambiance: a.id })}>
                      <span className="block font-semibold">{a.label}</span>
                      <span className="block text-sm text-muted-foreground">{a.description}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="block text-sm font-medium mb-3">Votre couleur</legend>
                <div className="flex flex-wrap items-center gap-3">
                  {COULEURS.map((c) => (
                    <button
                      key={c} type="button" aria-label={`Couleur ${c}`} aria-pressed={reponses.couleur === c}
                      onClick={() => maj({ couleur: c })} style={{ background: c }}
                      className={`w-11 h-11 rounded-full border-2 ${reponses.couleur === c ? "border-white ring-2 ring-primary" : "border-white/30"}`}
                    />
                  ))}
                  <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <input
                      type="color" value={reponses.couleur} onChange={(e) => maj({ couleur: e.target.value })}
                      className="w-11 h-11 rounded-lg bg-transparent cursor-pointer"
                    />
                    Une autre
                  </label>
                </div>
              </fieldset>
              <div>
                <label htmlFor="apx-logo" className="block text-sm font-medium mb-2">Votre logo (facultatif)</label>
                <div className="flex items-center gap-4">
                  <Input
                    id="apx-logo" type="file" accept="image/png,image/jpeg,image/webp"
                    className={`${champ} file:text-foreground`} onChange={(e) => choisirLogo(e.target.files?.[0])}
                  />
                  {logo && (
                    <span className="flex items-center gap-2">
                      <img src={logo} alt="Votre logo" className="h-10 max-w-24 object-contain bg-white rounded p-1" />
                      <button type="button" aria-label="Retirer le logo" onClick={() => setLogo(null)}>
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  )}
                </div>
              </div>
              <Suite retour={() => aller(1)} label="Voir mon aperçu" />
            </form>
          )}

          {etape === 3 && (
            <div className="space-y-6">
              <div aria-live="polite" className="sr-only">
                {enCours ? "Aperçu en préparation" : apercu ? "Votre aperçu est prêt" : ""}
              </div>
              {!apercu ? (
                <div className="glass-card rounded-2xl p-16 text-center">
                  <Loader2 className="w-10 h-10 mx-auto mb-4 animate-spin text-primary" aria-hidden="true" />
                  <p className="text-xl font-semibold mb-1">Nous préparons la page de {reponses.nom}</p>
                  <p className="text-muted-foreground">Quelques secondes de patience.</p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-muted-foreground">
                      {parIA
                        ? "Textes rédigés par une IA à partir de vos réponses. À relire ensemble."
                        : "Premier aperçu à partir de nos modèles. Les textes seront écrits pour vous."}
                    </p>
                    <div className="hidden md:flex glass rounded-lg p-1" role="group" aria-label="Taille de l'aperçu">
                      <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)} className={`px-3 py-1.5 rounded-md text-sm inline-flex items-center gap-2 ${!mobile ? "bg-white/20" : ""}`}>
                        <Monitor className="w-4 h-4" aria-hidden="true" /> Ordinateur
                      </button>
                      <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)} className={`px-3 py-1.5 rounded-md text-sm inline-flex items-center gap-2 ${mobile ? "bg-white/20" : ""}`}>
                        <Smartphone className="w-4 h-4" aria-hidden="true" /> Téléphone
                      </button>
                    </div>
                  </div>

                  <div className={`relative mx-auto rounded-2xl overflow-hidden border border-white/20 shadow-2xl ${mobile ? "max-w-[390px]" : "max-w-full"}`}>
                    <div className={enCours ? "opacity-40 transition-opacity" : "transition-opacity"}>
                      <SitePreview nom={reponses.nom} secteur={reponses.secteur} logo={logo} apercu={apercu} />
                    </div>
                    {enCours && (
                      <Loader2 className="absolute top-40 left-1/2 -ml-5 w-10 h-10 animate-spin text-primary" aria-hidden="true" />
                    )}
                  </div>

                  <div className="glass-card rounded-2xl p-6 grid lg:grid-cols-2 gap-8">
                    {parIA ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          retoucher(consigne);
                        }}
                      >
                        <label htmlFor="apx-retouche" className="block font-semibold mb-3">Que voulez-vous changer ?</label>
                        <div className="flex gap-2 mb-3">
                          <Input
                            id="apx-retouche" maxLength={LIMITES.consigne} className={champ}
                            placeholder="Ex. : ajoute que nous sommes ouverts le dimanche"
                            value={consigne} onChange={(e) => setConsigne(e.target.value)}
                          />
                          <Button type="submit" variant="outline" disabled={enCours || !consigne.trim()}>
                            <Wand2 className="w-4 h-4 mr-2" aria-hidden="true" /> Modifier
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {RETOUCHES.map((t) => (
                            <button key={t} type="button" disabled={enCours} onClick={() => retoucher(t)} className="glass border border-white/20 rounded-full px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-50">
                              {t}
                            </button>
                          ))}
                        </div>
                      </form>
                    ) : (
                      <div>
                        <p className="font-semibold mb-2">Envie de le voir autrement ?</p>
                        <p className="text-muted-foreground">
                          Changez l'ambiance, la couleur ou le logo : l'aperçu s'adapte. Les textes et les photos, on les prépare avec vous.
                        </p>
                      </div>
                    )}
                    <div className="flex flex-col justify-center gap-3">
                      <Button type="button" variant="secondary" size="lg" disabled={enCours} onClick={() => aller(4)}>
                        <PhoneCall className="mr-2 w-4 h-4" aria-hidden="true" /> {CTA_LABEL}
                      </Button>
                      <Button type="button" variant="ghost" disabled={enCours} onClick={() => aller(2)}>
                        <ArrowLeft className="mr-2 w-4 h-4" aria-hidden="true" /> Changer le style
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {etape === 4 && envoi === "fait" && (
            <div className="glass-card rounded-2xl p-10 text-center">
              <Check className="w-12 h-12 mx-auto mb-4 text-primary" aria-hidden="true" />
              <h2 className="text-3xl font-bold mb-3">C'est noté, {contact.nom}</h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Nous avons reçu votre demande et votre aperçu. Nous vous appelons au {contact.telephone}, créneau : {contact.creneau.toLowerCase()}.
                Votre maquette suit sous 48 h après l'appel.
              </p>
            </div>
          )}

          {etape === 4 && envoi !== "fait" && (
            <form onSubmit={reserver} className="glass-card rounded-2xl p-6 md:p-8 space-y-6">
              <div className="glass rounded-xl p-5">
                <p className="text-sm text-muted-foreground mb-1">Notre conseil pour {reponses.nom}</p>
                <p className="text-2xl font-bold">
                  {offre.nom} <span className="text-gradient">{offre.prix}</span>
                </p>
                <p className="text-sm text-muted-foreground mb-3">{offre.detail}</p>
                <p>{offre.pourquoi}</p>
                <p className="text-sm text-muted-foreground mt-3">
                  Vous préférez étaler le coût ? Le site existe aussi en abonnement, dès 59 €/mois.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="apx-c-nom" className="block text-sm font-medium mb-2">Votre nom</label>
                  <Input id="apx-c-nom" required autoComplete="name" className={champ} value={contact.nom} onChange={(e) => setContact({ ...contact, nom: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="apx-c-tel" className="block text-sm font-medium mb-2">Téléphone</label>
                  <Input id="apx-c-tel" required type="tel" autoComplete="tel" className={champ} placeholder="06 00 00 00 00" value={contact.telephone} onChange={(e) => setContact({ ...contact, telephone: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="apx-c-mail" className="block text-sm font-medium mb-2">Email (pour recevoir la maquette)</label>
                  <Input id="apx-c-mail" type="email" autoComplete="email" className={champ} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="apx-c-creneau" className="block text-sm font-medium mb-2">Quand vous appeler ?</label>
                  <select
                    id="apx-c-creneau" className="w-full h-10 rounded-md border border-white/20 bg-input px-3 text-sm"
                    value={contact.creneau} onChange={(e) => setContact({ ...contact, creneau: e.target.value })}
                  >
                    {CRENEAUX.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-between">
                <Button type="button" variant="ghost" onClick={() => aller(3)}>
                  <ArrowLeft className="mr-2 w-4 h-4" aria-hidden="true" /> Revoir l'aperçu
                </Button>
                <Button type="submit" variant="secondary" size="lg" disabled={envoi === "en-cours"}>
                  <PhoneCall className="mr-2 w-4 h-4" aria-hidden="true" />
                  {envoi === "en-cours" ? "Envoi en cours…" : CTA_LABEL}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Gratuit et sans engagement. Votre aperçu est conservé 90 jours pour préparer l'appel.{" "}
                <Link to="/politique-de-confidentialite" className="underline underline-offset-2">Vos données</Link>
              </p>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};

const Suite = ({ retour, label = "Continuer" }: { retour?: () => void; label?: string }) => (
  <div className="flex justify-between gap-3">
    {retour ? (
      <Button type="button" variant="ghost" onClick={retour}>
        <ArrowLeft className="mr-2 w-4 h-4" aria-hidden="true" /> Retour
      </Button>
    ) : (
      <span />
    )}
    <Button type="submit" variant="secondary" size="lg">
      {label} <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
    </Button>
  </div>
);

export default CreerMonSitePage;
