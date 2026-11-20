import { WEB3FORMS_KEY } from "./site";
import { trackEvent } from "./analytics";

export interface Lead {
  name: string;
  email: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  description: string;
  /** Formulaire d'origine, pour savoir lequel convertit. */
  source: string;
}

/** Envoie une demande vers contact@meltech.fr via Web3Forms. */
export async function submitLead(lead: Lead): Promise<boolean> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `Nouveau contact (${lead.source}) : ${lead.projectType || "projet"}`,
      from_name: lead.name,
      email: lead.email,
      replyto: lead.email,
      message: [
        `Nom : ${lead.name}`,
        `Email : ${lead.email}`,
        `Téléphone : ${lead.phone || "Non fourni"}`,
        `Type de projet : ${lead.projectType || "Non précisé"}`,
        `Budget : ${lead.budget || "Non spécifié"}`,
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
