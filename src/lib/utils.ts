/**
 * Utilitaires éditoriaux de formatage et de validation pour Roseraie Das.
 */

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatFcfa(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
}

export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-().]/g, "");
  return /^\+?[0-9]{8,15}$/.test(cleaned);
}

export function isValidEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Placeholder flouté ton ivoire / rose botanique pour Next/Image.
 */
export const IVORY_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjRUZFOERDIi8+PGNpcmNsZSBjeD0iMjAiIGN5PSIyNSIgcj0iMTIiIGZpbGw9IiNEOWE4QjAiIGZpbGwtb3BhY2l0eT0iMC4zNSIvPjwvc3ZnPg==";

export interface OrderFormPayload {
  fullName: string;
  phone: string;
  email: string;
  requestType: string;
  occasion: string;
  deliveryDate: string;
  budget: string;
  description: string;
}

export function buildWhatsAppOrderMessage(data: OrderFormPayload): string {
  const lines = [
    "Bonjour Maison Roseraie Das,",
    "",
    "Je souhaite vous soumettre une demande florale :",
    `Nom & Prénom : ${data.fullName.trim()}`,
    `Téléphone / WhatsApp : ${data.phone.trim()}`,
    data.email.trim() ? `Adresse e-mail : ${data.email.trim()}` : null,
    `Type de demande : ${data.requestType}`,
    data.occasion ? `Occasion : ${data.occasion}` : null,
    `Date souhaitée : ${data.deliveryDate}`,
    data.budget.trim() ? `Budget indicatif : ${data.budget.trim()} FCFA` : null,
    "",
    "Description du projet :",
    data.description.trim(),
  ];

  return lines.filter((line): line is string => line !== null).join("\n");
}
