import { useLocation, useNavigate } from "react-router-dom";
import { PhoneCall } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export const CTA_LABEL = "Réserver un appel de 15 min";

interface BookCallButtonProps extends Omit<ButtonProps, "onClick"> {
  /** Où se trouve le bouton (pour les statistiques) */
  location: string;
  /** Pack ou service choisi, transmis au formulaire */
  context?: string;
  label?: string;
}

/**
 * Le seul bouton d'action du site : amène au formulaire de réservation d'appel
 * (sur la page en cours s'il existe, sinon sur /contact).
 */
const BookCallButton = ({
  location: where,
  context,
  label = CTA_LABEL,
  variant = "secondary",
  size = "lg",
  className,
  ...props
}: BookCallButtonProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleClick = () => {
    trackEvent("cta_click", { location: where, path: pathname, context: context ?? null });
    if (context) {
      window.dispatchEvent(new CustomEvent("meltech:book-context", { detail: context }));
    }
    const target = document.getElementById("reserver");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    else navigate(`/contact${context ? `?sujet=${encodeURIComponent(context)}` : ""}#reserver`);
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={`group ${className ?? ""}`}
      onClick={handleClick}
      {...props}
    >
      <PhoneCall className="mr-2 w-4 h-4 group-hover:rotate-12 transition-transform" />
      {label}
    </Button>
  );
};

export default BookCallButton;
