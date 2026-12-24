import {
  Briefcase, Check, Flower2, Hammer, ShoppingBag, Sparkles, UtensilsCrossed, type LucideIcon,
} from "lucide-react";
import {
  couleurLisible, texteSur, type Ambiance, type ApercuEnregistre, type Secteur,
} from "@/lib/apercu";
import "./apercu.css";

const ICONES: Record<Secteur, LucideIcon> = {
  restaurant: UtensilsCrossed,
  artisan: Hammer,
  beaute: Flower2,
  commerce: ShoppingBag,
  services: Briefcase,
  autre: Sparkles,
};

const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';

const THEMES: Record<Ambiance, {
  fond: string; surface: string; texte: string; trait: string;
  titre: string; graisse: number; interlettre: string; rayon: string; rayonBouton: string;
}> = {
  chaleureux: { fond: "#FBF6EC", surface: "#F3EADA", texte: "#33261C", trait: "#E3D5BF", titre: SERIF, graisse: 700, interlettre: "-0.01em", rayon: "22px", rayonBouton: "999px" },
  epure: { fond: "#FFFFFF", surface: "#F5F6F7", texte: "#1C2126", trait: "#D9DDE1", titre: SANS, graisse: 500, interlettre: "-0.03em", rayon: "6px", rayonBouton: "6px" },
  premium: { fond: "#14130F", surface: "#1F1D18", texte: "#F2EDE2", trait: "#3D392F", titre: SERIF, graisse: 400, interlettre: "0", rayon: "2px", rayonBouton: "2px" },
  dynamique: { fond: "#FFFFFF", surface: "#F1F2F6", texte: "#15161C", trait: "#D8DAE3", titre: SANS, graisse: 800, interlettre: "-0.035em", rayon: "20px", rayonBouton: "12px" },
};

/** Page d'accueil fictive du prospect. Les boutons sont décoratifs. */
const SitePreview = ({ nom, secteur, logo, apercu: a }: Omit<ApercuEnregistre, "ville">) => {
  const t = THEMES[a.ambiance];
  const sur = texteSur(a.couleur);
  const Icone = ICONES[secteur];
  const style = {
    "--apx-fond": t.fond,
    "--apx-surface": t.surface,
    "--apx-texte": t.texte,
    "--apx-trait": t.trait,
    "--apx-titre": t.titre,
    "--apx-corps": SANS,
    "--apx-graisse": t.graisse,
    "--apx-interlettre": t.interlettre,
    "--apx-rayon": t.rayon,
    "--apx-rayon-bouton": t.rayonBouton,
    "--apx-couleur": a.couleur,
    "--apx-sur-couleur": sur,
    "--apx-couleur-sur-contraste": couleurLisible(a.couleur, sur),
    "--apx-accent-surface": couleurLisible(a.couleur, t.surface),
    "--apx-colonnes": a.services.length % 2 === 0 ? 2 : 3,
  } as React.CSSProperties;

  return (
    <div className="apx" data-ambiance={a.ambiance} style={style}>
      <div className="apx-inner apx-barre">
        <div className="apx-marque">
          {logo && <img src={logo} alt="" />}
          <span>{nom}</span>
        </div>
        <div className="apx-nav" aria-hidden="true">
          <span>{a.servicesTitre}</span>
          <span>À propos</span>
          <span>Contact</span>
        </div>
        <span className="apx-bouton">{a.bouton}</span>
      </div>

      <div className="apx-hero">
        <div className="apx-inner">
          <div>
            <h2>{a.accroche}</h2>
            <p>{a.sousTitre}</p>
            <span className="apx-bouton">{a.bouton}</span>
          </div>
          <div className="apx-visuel">
            <Icone size={92} strokeWidth={1.2} aria-hidden="true" />
            <span>Vos photos ici</span>
          </div>
        </div>
      </div>

      <div className="apx-section">
        <div className="apx-inner">
          <h2>{a.servicesTitre}</h2>
          <ul className="apx-services">
            {a.services.map((s, i) => (
              <li key={i}>
                <h3>{s.titre}</h3>
                <p>{s.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="apx-section apx-apropos">
        <div className="apx-inner">
          <div>
            <h2>{a.aProposTitre}</h2>
            <p>{a.aProposTexte}</p>
          </div>
          <ul className="apx-atouts">
            {a.atouts.map((x, i) => (
              <li key={i}>
                <Check size={18} aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="apx-section apx-fin">
        <div className="apx-inner">
          <h2>{a.conclusionTitre}</h2>
          <p>{a.conclusionTexte}</p>
          <span className="apx-bouton">{a.bouton}</span>
        </div>
      </div>

      <div className="apx-pied">
        <div className="apx-inner">
          <strong>{nom}</strong>
          {a.infos.map((x, i) => (
            <span key={i}>{x}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SitePreview;
