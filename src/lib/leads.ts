import { WEB3FORMS_KEY } from "./site";
import { trackEvent } from "./analytics";

export interface Lead {
  name: string;
  email?: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  description: string;
  /** Formulaire d'origine, pour savoir lequel convertit. */
  source: string;
  /** Début de l'objet de l'email */
  subjectPrefix?: string;
}

/** Envoie une demande vers contact@meltech.fr via Web3Forms. */
export async function submitLead(lead: Lead): Promise<boolean> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `${lead.subjectPrefix || "Nouveau contact"} (${lead.source}) : ${lead.projectType || "projet"}`,
      from_name: lead.name,
      ...(lead.email ? { email: lead.email, replyto: lead.email } : {}),
      message: [
        `Nom : ${lead.name}`,
        `Email : ${lead.email || "Non fourni"}`,
        `Téléphone : ${lead.phone || "Non fourni"}`,
        `Type de projet : ${lead.projectType || "Non précisé"}`,
        ...(lead.budget ? [`Budget : ${lead.budget}`] : []),
        `Formulaire : ${lead.source}`,
        "",
        "Description :",
        lead.description,
      ].join("\n"),
    }),
  });
  const data = await response.json().catch(() => ({ success: false }));
  if (data.success) {
    trackEvent("lead_submit", {
      source: lead.source,
      projectType: lead.projectType || null,
      budget: lead.budget || null,
    });
  }
  return Boolean(data.success);
}
