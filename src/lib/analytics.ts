import { track } from "@vercel/analytics";

type EventName =
  | "cta_click"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "lead_submit"
  | "pack_select"
  | "realisation_click"
  | "apercu_etape"
  | "apercu_genere"
  | "apercu_retouche";

/** Événement personnalisé Vercel Analytics (n'interrompt jamais l'UI). */
export function trackEvent(
  name: EventName,
  props?: Record<string, string | number | boolean | null>,
) {
  try {
    track(name, props);
  } catch {
    /* analytics indisponible : on ignore */
  }
}
