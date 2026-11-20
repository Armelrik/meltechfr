import { Mail, Phone, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { LOCAL_PAGES } from "@/data/locations";
import { trackEvent } from "@/lib/analytics";

const linkClass = "text-muted-foreground hover:text-foreground transition-colors";

const Footer = () => (
  <footer className="glass-strong border-t border-white/10 mt-20 relative z-10">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="text-gradient font-bold text-2xl mb-4">Meltech France</div>
          <p className="text-muted-foreground text-sm mb-4">
            Agence web : sites, applications et solutions digitales sur mesure
            pour les entrepreneurs et les TPE.
          </p>
          <a
            href={SITE.googleBusiness}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors"
          >
            <Star className="w-4 h-4 fill-primary text-primary" />
            Notre fiche Google
          </a>
        </div>

        <div>
          <h2 className="font-semibold mb-4 text-base">Nos services</h2>
          <ul className="space-y-2 text-sm columns-1">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold mb-4 text-base">Liens utiles</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className={linkClass}>Accueil</Link></li>
            <li><Link to="/#realisations" className={linkClass}>Réalisations</Link></li>
            <li><Link to="/#tarifs" className={linkClass}>Tarifs</Link></li>
            <li><Link to="/contact" className={linkClass}>Contact</Link></li>
            {LOCAL_PAGES.map((p) => (
              <li key={p.slug}>
                <Link to={`/${p.slug}`} className={linkClass}>
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold mb-4 text-base">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 text-muted-foreground">
              <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <a
                href={`mailto:${SITE.email}`}
                onClick={() => trackEvent("email_click", { source: "footer" })}
                className="hover:text-foreground transition-colors"
              >
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-2 text-muted-foreground">
              <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <a
                href={SITE.phoneHref}
                onClick={() => trackEvent("phone_click", { source: "footer" })}
                className="hover:text-foreground transition-colors"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>
                {SITE.streetAddress}
                <br />
                {SITE.postalCode} {SITE.city}, France
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Meltech France. Tous droits réservés.</div>
        <div className="flex flex-wrap justify-center gap-6">
          <Link to="/mentions-legales" className="hover:text-foreground transition-colors">
            Mentions légales
          </Link>
          <Link to="/politique-de-confidentialite" className="hover:text-foreground transition-colors">
            Politique de confidentialité
          </Link>
          <Link to="/cgv" className="hover:text-foreground transition-colors">
            CGV
          </Link>
          <a href="https://mail.meltech.fr" className="hover:text-foreground transition-colors">
            Webmail
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
