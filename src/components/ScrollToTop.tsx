import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Remonte en haut de page à chaque changement de route, ou défile jusqu'à l'ancre (#…). */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // laisse le temps à la page de s'afficher
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return () => window.clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export default ScrollToTop;
